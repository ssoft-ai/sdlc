'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { readSkills } = require('../lib/skills');

const MAIN = 'SKILL.md';
const REFERENCE = 'references/work-products.md';
const PROCESS = /\bthe ([A-Za-z/ -]+?) process\b/g;
const QUALIFIER = /^[a-z]+\/[a-z]+$/;

function cellsOf(line) {
  return line.trim().replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim());
}

function sectionStart(lines, heading) {
  return lines.findIndex((line) => line.trim() === `## ${heading}`);
}

function sectionRows(lines, heading, peerColumn) {
  const start = sectionStart(lines, heading);
  if (start < 0) return null;
  const table = [];
  for (const line of lines.slice(start + 1)) {
    if (line.startsWith('## ')) break;
    if (line.startsWith('|')) table.push(cellsOf(line));
  }
  const header = table[0];
  if (!header || header[0] !== 'Work product' || header[header.length - 1] !== peerColumn) return null;
  const rows = [];
  for (const cells of table.slice(1)) {
    if (/^:?-+:?$/.test(cells[0])) continue;
    const listed = cells[0].split(/;\s*/).flatMap((part) => part.split(':')[0].split(/,\s+(?=the\b)/));
    for (const product of listed) rows.push({ product: product.split(',')[0].trim(), peer: cells[cells.length - 1] });
  }
  return rows;
}

function processesIn(cell, names) {
  const found = new Set();
  for (const match of cell.matchAll(PROCESS)) {
    const phrase = match[1].trim().toLowerCase();
    const name = names.find((candidate) => {
      const title = candidate.replace(/-/g, ' ');
      return phrase === title || (phrase.endsWith(` ${title}`) && QUALIFIER.test(phrase.slice(0, -title.length - 1)));
    });
    if (name) found.add(name);
  }
  return [...found];
}

const SIDES = [['Inputs', 'Source', 'receives'], ['Outputs', 'Receiver', 'passes']];

function holdsSides(lines) {
  return SIDES.some(([heading]) => sectionStart(lines, heading) >= 0);
}

function filesWithSides(skill) {
  const reference = path.join(skill.dir, REFERENCE);
  const texts = [[MAIN, skill.body], [REFERENCE, fs.existsSync(reference) ? fs.readFileSync(reference, 'utf8') : '']];
  return texts.map(([file, text]) => ({ file, lines: text.split(/\r?\n/) })).filter(({ lines }) => holdsSides(lines));
}

function readCatalog(skillsDir) {
  const skills = readSkills(skillsDir).filter((skill) => skill.frontmatter.level === 'process');
  const names = skills.map((skill) => skill.name);
  const flows = new Map(skills.map((skill) => [skill.name, { receives: [], passes: [], layout: [] }]));
  for (const skill of skills) {
    const flow = flows.get(skill.name);
    const [found, repeated] = filesWithSides(skill);
    if (!found) {
      flow.layout.push(`${skill.name}: ${MAIN} holds neither "## Inputs" nor "## Outputs"`);
      continue;
    }
    if (repeated) flow.layout.push(`${skill.name}: holds tables of its work products both in ${MAIN} and in ${REFERENCE}`);
    for (const [heading, peerColumn, side] of SIDES) {
      const rows = sectionRows(found.lines, heading, peerColumn);
      if (!rows) {
        flow.layout.push(`${skill.name}: ${found.file} has no table under "## ${heading}" whose columns run from "Work product" to "${peerColumn}"`);
        continue;
      }
      for (const row of rows) {
        for (const peer of processesIn(row.peer, names)) flow[side].push({ product: row.product, peer });
      }
    }
  }
  return flows;
}

function has(list, product, peer) {
  return list.some((flow) => flow.product === product && flow.peer === peer);
}

function checkCatalog(flows) {
  const problems = [];
  for (const [name, { receives, passes, layout }] of [...flows].sort(([a], [b]) => a.localeCompare(b))) {
    problems.push(...layout);
    for (const { product, peer } of receives) {
      if (peer !== name && !has(flows.get(peer).passes, product, name)) {
        problems.push(`${name}: receives "${product}" from ${peer}, whose outputs do not pass it to ${name}`);
      }
    }
    for (const { product, peer } of passes) {
      if (peer !== name && !has(flows.get(peer).receives, product, name)) {
        problems.push(`${name}: passes "${product}" to ${peer}, whose inputs do not receive it from ${name}`);
      }
    }
  }
  return [...new Set(problems)];
}

function check(root) {
  return checkCatalog(readCatalog(path.join(root, 'skills')));
}

if (require.main === module) require('../lib/run-as-script').runAsScript(check);

module.exports = { check };
