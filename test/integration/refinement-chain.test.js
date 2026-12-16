'use strict';
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { check } = require('../../scripts/tools/refinement-chain');

function checkCatalog(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'refinement-chain-'));
  try {
    for (const [file, text] of Object.entries(files)) {
      fs.mkdirSync(path.dirname(path.join(root, 'skills', file)), { recursive: true });
      fs.writeFileSync(path.join(root, 'skills', file), text);
    }
    return check(root);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

function skill(name, { refines, level, body = '' } = {}) {
  const metadata = [refines && `  sdlc-refines: ${refines}`, level && `  sdlc-level: ${level}`].filter(Boolean);
  const frontmatter = [`name: ${name}`, 'description: A skill.', ...(metadata.length > 0 ? ['metadata:', ...metadata] : [])];
  return { [`${name}/SKILL.md`]: `---\n${frontmatter.join('\n')}\n---\n\n${body}\n` };
}

const root = skill('stem', { level: 'life-cycle' });

test('reports nothing where every chain reaches the root at the levels it places', () => {
  assert.deepStrictEqual(
    checkCatalog({
      ...root,
      ...skill('vega', { refines: 'stem', level: 'process', body: 'Refines `stem`.' }),
      ...skill('tau', { refines: 'vega', level: 'work-product', body: 'Refines `vega` of `stem`.' }),
    }),
    [],
  );
});

test('reports a skill refining a skill the catalog does not hold', () => {
  assert.deepStrictEqual(checkCatalog({ ...root, ...skill('vega', { refines: 'vgea' }) }), [
    'vega: sdlc-refines names "vgea", which is no skill of the catalog',
  ]);
});

test('reports a chain of refinement that returns to a skill it has passed', () => {
  assert.deepStrictEqual(
    checkCatalog({ ...skill('rho', { refines: 'tau', body: 'Refines `tau`.' }), ...skill('tau', { refines: 'rho', body: 'Refines `rho`.' }) }),
    [
      'rho: the chain of sdlc-refines rho -> tau -> rho reaches no root',
      'tau: the chain of sdlc-refines tau -> rho -> tau reaches no root',
    ],
  );
});

test('reports a reference in backticks to a skill outside the chain of refinement', () => {
  assert.deepStrictEqual(
    checkCatalog({
      ...root,
      ...skill('vega', { refines: 'stem', level: 'process', body: 'Refines `stem`.' }),
      ...skill('delta', { refines: 'stem', level: 'process', body: 'Refines `stem`.' }),
      ...skill('tau', {
        refines: 'vega',
        level: 'work-product',
        body: '`tau` refines `vega` of `stem`; units come from `delta`.',
      }),
    }),
    ['tau: refers to `delta`, a skill outside its chain of sdlc-refines'],
  );
});

test('reports a skill whose text does not refer to the skill it refines', () => {
  assert.deepStrictEqual(checkCatalog({ ...root, ...skill('vega', { refines: 'stem', level: 'process', body: 'No name.' }) }), [
    'vega: does not refer to `stem`, the skill it refines',
  ]);
});

test('reports a skill that carries no sdlc-level', () => {
  assert.deepStrictEqual(checkCatalog({ ...root, ...skill('vega', { refines: 'stem', body: 'Refines `stem`.' }) }), [
    'vega: carries no metadata key sdlc-level',
  ]);
});

test('reports an sdlc-level its chain of refinement contradicts', () => {
  assert.deepStrictEqual(
    checkCatalog({
      ...root,
      ...skill('vega', { refines: 'stem', level: 'process', body: 'Refines `stem`.' }),
      ...skill('tau', { refines: 'vega', level: 'process', body: 'Refines `vega`.' }),
    }),
    ['tau: sdlc-level is "process", but its chain of sdlc-refines places it at "work-product"'],
  );
});

test('reads sdlc-refines and sdlc-level from the frontmatter alone, with either line ending, and no directory without SKILL.md', () => {
  assert.deepStrictEqual(
    checkCatalog({
      'stem/SKILL.md':
        '---\nname: stem\nmetadata:\n  sdlc-level: life-cycle\n---\n\nA child writes:\n\n    metadata:\n      sdlc-refines: vega\n      sdlc-level: process\n',
      'vega/SKILL.md':
        '---\r\nname: vega\r\nmetadata:\r\n  sdlc-refines: stem\r\n  sdlc-level: process\r\n---\r\n\r\nRefines `stem`.\r\n',
      'assets/notes.txt': 'Not a skill.\n',
    }),
    [],
  );
});

test('reads the skills stored inside the folder of the skill they refine', () => {
  assert.deepStrictEqual(
    checkCatalog({
      ...root,
      'stem/vega/SKILL.md':
        '---\nname: vega\ndescription: A skill.\nmetadata:\n  sdlc-refines: stem\n  sdlc-level: work-product\n---\n\nRefines `stem`.\n',
    }),
    ['vega: sdlc-level is "work-product", but its chain of sdlc-refines places it at "process"'],
  );
});
