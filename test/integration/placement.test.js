'use strict';
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { check } = require('../../scripts/tools/placement');

function checkCatalog(skills) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'placement-'));
  try {
    for (const [dir, refines] of Object.entries(skills)) {
      const name = dir.split('/').at(-1);
      const metadata = refines ? `metadata:\n  sdlc-refines: ${refines}\n` : '';
      fs.mkdirSync(path.join(root, 'skills', dir), { recursive: true });
      fs.writeFileSync(path.join(root, 'skills', dir, 'SKILL.md'), `---\nname: ${name}\ndescription: A skill.\n${metadata}---\n`);
    }
    return check(root);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

test('reports nothing where the root stands in skills/ and each skill inside the folder of the skill it refines', () => {
  assert.deepStrictEqual(
    checkCatalog({
      'software-life-cycle': null,
      'software-life-cycle/verification': 'software-life-cycle',
      'software-life-cycle/verification/testing': 'verification',
    }),
    [],
  );
});

for (const [place, testingDir] of [
  ['beside the skill it refines', 'software-life-cycle/testing'],
  ['directly in skills/', 'testing'],
  ['inside a folder that holds no skill', 'software-life-cycle/verification/references/testing'],
  ['inside a skill below the one it refines', 'software-life-cycle/verification/review/testing'],
]) {
  test(`reports a skill standing ${place}`, () => {
    assert.deepStrictEqual(
      checkCatalog({
        'software-life-cycle': null,
        'software-life-cycle/verification': 'software-life-cycle',
        'software-life-cycle/verification/review': 'verification',
        [testingDir]: 'verification',
      }),
      [`testing: stands at skills/${testingDir}, but its sdlc-refines places it at skills/software-life-cycle/verification/testing`],
    );
  });
}

test('reports a name carried by skills in different folders, and places neither of them nor their children', () => {
  assert.deepStrictEqual(
    checkCatalog({
      'software-life-cycle': null,
      'software-life-cycle/verification': 'software-life-cycle',
      'software-life-cycle/validation': 'software-life-cycle',
      'software-life-cycle/verification/testing': 'verification',
      'software-life-cycle/validation/testing': 'validation',
      'software-life-cycle/validation/testing/node-testing': 'testing',
    }),
    ['testing: names the skills at skills/software-life-cycle/validation/testing and at skills/software-life-cycle/verification/testing'],
  );
});

test('reports the root standing inside another skill, not directly in skills/', () => {
  assert.deepStrictEqual(checkCatalog({ verification: 'software-life-cycle', 'verification/software-life-cycle': null }), [
    'verification: stands at skills/verification, but its sdlc-refines places it at skills/verification/software-life-cycle/verification',
    'software-life-cycle: stands at skills/verification/software-life-cycle, but a root stands at skills/software-life-cycle',
  ]);
});

test('reports a folder of skills/ that holds no skill, and the root standing inside it', () => {
  assert.deepStrictEqual(checkCatalog({ 'roots/software-life-cycle': null }), [
    'roots: stands in skills/ but holds no SKILL.md',
    'software-life-cycle: stands at skills/roots/software-life-cycle, but a root stands at skills/software-life-cycle',
  ]);
});

test('reports a misplaced skill alone, placing the skills inside it by where it stands', () => {
  assert.deepStrictEqual(
    checkCatalog({ 'software-life-cycle': null, verification: 'software-life-cycle', 'verification/testing': 'verification' }),
    ['verification: stands at skills/verification, but its sdlc-refines places it at skills/software-life-cycle/verification'],
  );
});

test('leaves a skill refining no skill of the catalog to the check of the refinement chain', () => {
  assert.deepStrictEqual(checkCatalog({ 'software-life-cycle': null, verification: 'verificaton' }), []);
});
