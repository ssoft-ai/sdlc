'use strict';
const path = require('node:path');
const { readSkills } = require('../lib/skills');

const LEVELS = ['life-cycle', 'process', 'work-product', 'language-or-tool'];

function readCatalog(skillsDir) {
  return readSkills(skillsDir).map((skill) => ({ name: skill.name, refines: skill.frontmatter.refines, level: skill.frontmatter.level, text: skill.text }));
}

function checkCatalog(skills) {
  const byName = new Map(skills.map((skill) => [skill.name, skill]));
  const problems = [];
  for (const skill of skills) {
    if (skill.refines && !byName.has(skill.refines)) {
      problems.push(`${skill.name}: sdlc-refines names "${skill.refines}", which is no skill of the catalog`);
      continue;
    }
    const { chain, cycle } = chainOf(skill, byName);
    if (cycle) {
      problems.push(`${skill.name}: the chain of sdlc-refines ${chain.join(' -> ')} reaches no root`);
      continue;
    }
    const expected = LEVELS[chain.length - 1] ?? 'no level of the catalog';
    if (!skill.level) {
      problems.push(`${skill.name}: carries no metadata key sdlc-level`);
    } else if (skill.level !== expected) {
      problems.push(`${skill.name}: sdlc-level is "${skill.level}", but its chain of sdlc-refines places it at "${expected}"`);
    }
    const referenced = referencedSkills(skill.text, byName);
    if (skill.refines && !referenced.has(skill.refines)) {
      problems.push(`${skill.name}: does not refer to \`${skill.refines}\`, the skill it refines`);
    }
    for (const name of referenced) {
      if (!chain.includes(name)) {
        problems.push(`${skill.name}: refers to \`${name}\`, a skill outside its chain of sdlc-refines`);
      }
    }
  }
  return problems;
}

function referencedSkills(text, byName) {
  const names = new Set();
  for (const [, span] of text.matchAll(/`([^`\n]+)`/g)) {
    if (byName.has(span)) names.add(span);
  }
  return names;
}

function chainOf(skill, byName) {
  const chain = [skill.name];
  let next = skill.refines;
  while (next && byName.has(next)) {
    const cycle = chain.includes(next);
    // The name met twice is kept, so the chain shows where it closes.
    chain.push(next);
    if (cycle) return { chain, cycle: true };
    next = byName.get(next).refines;
  }
  return { chain, cycle: false };
}

function check(root) {
  return checkCatalog(readCatalog(path.join(root, 'skills')));
}

if (require.main === module) require('../lib/run-as-script').runAsScript(check);

module.exports = { check };
