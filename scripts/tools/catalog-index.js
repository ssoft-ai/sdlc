'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { readSkills } = require('../lib/skills');

const INDEX_FILE = path.join('skills', 'INDEX.md');
const REGENERATE = 'node scripts/tools/catalog-index.js --write';
const ADVICE = `regenerate it with ${REGENERATE}`;

function cell(value) {
  return (value ?? '').replace(/\|/g, '\\|');
}

function rowOf(skill) {
  const { name, description, level } = skill.frontmatter;
  return `| [${skill.path}](${skill.path}/SKILL.md) | ${cell(name)} | ${cell(description)} | ${cell(level)} |`;
}

function generate(root) {
  return render(readSkills(path.join(root, 'skills')));
}

function render(skills) {
  const rows = skills.map(rowOf);
  return [
    '# Index of the skills',
    '',
    `Generated from the skills' own files by \`${REGENERATE}\`.`,
    '',
    '| Path | Name | Description | Level |',
    '|---|---|---|---|',
    ...rows,
    '',
  ].join('\n');
}

function indexedPaths(index) {
  return new Set([...index.matchAll(/^\| \[([^\]]+)\]\(/gm)].map(([, indexed]) => indexed));
}

function check(root) {
  const indexFile = path.join(root, INDEX_FILE);
  if (!fs.existsSync(indexFile)) return [`skills/INDEX.md does not exist; ${ADVICE}`];
  const skills = readSkills(path.join(root, 'skills'));
  const index = fs.readFileSync(indexFile, 'utf8').replace(/\r\n/g, '\n');
  const indexed = indexedPaths(index);
  const missing = skills.filter((skill) => !indexed.has(skill.path));
  if (missing.length > 0) return missing.map((skill) => `${skill.path}: missing from skills/INDEX.md; ${ADVICE}`);
  if (index !== render(skills)) return [`skills/INDEX.md differs from what the skills generate; ${ADVICE}`];
  return [];
}

function write(root) {
  fs.writeFileSync(path.join(root, INDEX_FILE), generate(root));
  return [];
}

if (require.main === module) require('../lib/run-as-script').runAsScript(process.argv.includes('--write') ? write : check);

module.exports = { generate, check };
