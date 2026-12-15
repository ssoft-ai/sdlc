'use strict';
const fs = require('node:fs');
const path = require('node:path');

const SKILL_FILE = 'SKILL.md';
const BYTE_ORDER_MARK = 0xfeff;
const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/;

function topLevelKey(frontmatter, key) {
  return new RegExp(`^${key}:[ \\t]*(.*?)[ \\t]*$`, 'm').exec(frontmatter)?.[1] ?? null;
}

function unquoted(value) {
  if (/^"[\s\S]*"$/.test(value)) return value.slice(1, -1).replace(/\\(["\\])/g, '$1');
  if (/^'[\s\S]*'$/.test(value)) return value.slice(1, -1).replace(/''/g, "'");
  return value;
}

function topLevelValue(frontmatter, key) {
  const value = topLevelKey(frontmatter, key);
  if (value === null) return null;
  if (!/^[>|][-+]?\d?[ \t]*(#.*)?$/.test(value)) return unquoted(value);
  const block = new RegExp(`^${key}:.*\\r?\\n((?:(?:[ \\t]+.*|[ \\t]*)(?:\\r?\\n|$))+)`, 'm').exec(frontmatter);
  return block ? block[1].split(/\r?\n/).map((line) => line.trim()).filter(Boolean).join(' ') : '';
}

function metadataKey(frontmatter, key) {
  return new RegExp(`^[ \\t]+${key}:[ \\t]*(\\S+)`, 'm').exec(frontmatter)?.[1] ?? null;
}

function readSkill(dir, relativePath) {
  const raw = fs.readFileSync(path.join(dir, SKILL_FILE), 'utf8');
  const text = raw.charCodeAt(0) === BYTE_ORDER_MARK ? raw.slice(1) : raw;
  const match = FRONTMATTER.exec(text);
  const frontmatter = match?.[1] ?? '';
  return {
    name: path.basename(dir),
    path: relativePath,
    dir,
    text,
    body: match ? text.slice(match[0].length) : text,
    frontmatter: {
      name: topLevelKey(frontmatter, 'name'),
      description: topLevelValue(frontmatter, 'description'),
      refines: metadataKey(frontmatter, 'sdlc-refines'),
      level: metadataKey(frontmatter, 'sdlc-level'),
    },
  };
}

function readSkills(skillsDir, relativeDir = '', found = []) {
  const folders = fs
    .readdirSync(path.join(skillsDir, relativeDir), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  for (const folder of folders) {
    const relativePath = relativeDir ? `${relativeDir}/${folder}` : folder;
    const dir = path.join(skillsDir, relativePath);
    if (fs.existsSync(path.join(dir, SKILL_FILE))) found.push(readSkill(dir, relativePath));
    readSkills(skillsDir, relativePath, found);
  }
  return found;
}

function foldersWithoutSkill(skillsDir) {
  return fs
    .readdirSync(skillsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !fs.existsSync(path.join(skillsDir, entry.name, SKILL_FILE)))
    .map((entry) => entry.name)
    .sort();
}

module.exports = { foldersWithoutSkill, readSkills };
