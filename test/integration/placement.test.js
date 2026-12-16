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
      stem: null,
      'stem/vega': 'stem',
      'stem/vega/tau': 'vega',
    }),
    [],
  );
});

for (const [place, misplacedDir] of [
  ['beside the skill it refines', 'stem/tau'],
  ['directly in skills/', 'tau'],
  ['inside a folder that holds no skill', 'stem/vega/references/tau'],
  ['inside a skill below the one it refines', 'stem/vega/rho/tau'],
]) {
  test(`reports a skill standing ${place}`, () => {
    assert.deepStrictEqual(
      checkCatalog({
        stem: null,
        'stem/vega': 'stem',
        'stem/vega/rho': 'vega',
        [misplacedDir]: 'vega',
      }),
      [`tau: stands at skills/${misplacedDir}, but its sdlc-refines places it at skills/stem/vega/tau`],
    );
  });
}

test('reports a name carried by skills in different folders, and places neither of them nor their children', () => {
  assert.deepStrictEqual(
    checkCatalog({
      stem: null,
      'stem/vega': 'stem',
      'stem/upsilon': 'stem',
      'stem/vega/tau': 'vega',
      'stem/upsilon/tau': 'upsilon',
      'stem/upsilon/tau/node-tau': 'tau',
    }),
    ['tau: names the skills at skills/stem/upsilon/tau and at skills/stem/vega/tau'],
  );
});

test('reports the root standing inside another skill, not directly in skills/', () => {
  assert.deepStrictEqual(checkCatalog({ vega: 'stem', 'vega/stem': null }), [
    'vega: stands at skills/vega, but its sdlc-refines places it at skills/vega/stem/vega',
    'stem: stands at skills/vega/stem, but a root stands at skills/stem',
  ]);
});

test('reports a folder of skills/ that holds no skill, and the root standing inside it', () => {
  assert.deepStrictEqual(checkCatalog({ 'roots/stem': null }), [
    'roots: stands in skills/ but holds no SKILL.md',
    'stem: stands at skills/roots/stem, but a root stands at skills/stem',
  ]);
});

test('reports a misplaced skill alone, placing the skills inside it by where it stands', () => {
  assert.deepStrictEqual(
    checkCatalog({ stem: null, vega: 'stem', 'vega/tau': 'vega' }),
    ['vega: stands at skills/vega, but its sdlc-refines places it at skills/stem/vega'],
  );
});

test('leaves a skill refining no skill of the catalog to the check of the refinement chain', () => {
  assert.deepStrictEqual(checkCatalog({ stem: null, vega: 'vgea' }), []);
});
