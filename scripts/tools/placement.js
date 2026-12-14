'use strict';
const path = require('node:path');
const { foldersWithoutSkill, readSkills } = require('../lib/skills');

function checkPlacement(skills) {
  const pathsByName = new Map();
  for (const skill of skills) pathsByName.set(skill.name, [...(pathsByName.get(skill.name) ?? []), skill.path]);
  const problems = [...pathsByName]
    .filter(([, paths]) => paths.length > 1)
    .map(([name, paths]) => `${name}: names the skills at skills/${paths.join(' and at skills/')}`);
  const unique = skills.filter((skill) => pathsByName.get(skill.name).length === 1);
  const byName = new Map(unique.map((skill) => [skill.name, skill]));
  for (const skill of unique) {
    if (!skill.frontmatter.refines) {
      if (skill.path !== skill.name) problems.push(`${skill.name}: stands at skills/${skill.path}, but a root stands at skills/${skill.name}`);
      continue;
    }
    const refined = byName.get(skill.frontmatter.refines);
    if (!refined) continue;
    const expected = `${refined.path}/${skill.name}`;
    if (skill.path !== expected) {
      problems.push(`${skill.name}: stands at skills/${skill.path}, but its sdlc-refines places it at skills/${expected}`);
    }
  }
  return problems;
}

function check(root) {
  const skillsDir = path.join(root, 'skills');
  return [
    ...foldersWithoutSkill(skillsDir).map((folder) => `${folder}: stands in skills/ but holds no SKILL.md`),
    ...checkPlacement(readSkills(skillsDir)),
  ];
}

if (require.main === module) require('../lib/run-as-script').runAsScript(check);

module.exports = { check };
