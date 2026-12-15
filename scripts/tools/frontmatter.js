'use strict';
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { readSkills } = require('../lib/skills');

function validateWithSkillsRef(dir) {
  const result = spawnSync('skills-ref', ['validate', dir], { encoding: 'utf8' });
  if (result.error) return { error: result.error.code };
  return { status: result.status, output: `${result.stdout ?? ''}${result.stderr ?? ''}` };
}

const INSTALL =
  'install the pinned tools into an active virtual environment of Python 3.11 or later with pip 25.3 or later, ' +
  'from the root of the repository: ' +
  'pip install --no-deps --build-constraint scripts/ci/build-constraints.txt -r scripts/ci/requirements.txt';

function check(root, validate = validateWithSkillsRef) {
  const problems = [];
  for (const skill of readSkills(path.join(root, 'skills'))) {
    const result = validate(skill.dir);
    if (result.error) return [`frontmatter: cannot run skills-ref (${result.error}); ${INSTALL}`];
    if (result.status !== 0) problems.push(`${skill.name}: ${result.output.split('\n').map((line) => line.trim()).filter(Boolean).join(' ')}`);
  }
  return problems;
}

if (require.main === module) require('../lib/run-as-script').runAsScript(check);

module.exports = { check };
