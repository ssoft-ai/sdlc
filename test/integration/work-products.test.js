'use strict';
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { check } = require('../../scripts/tools/work-products');

function checkCatalog(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'work-products-'));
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

function table(peer, rows) {
  return [`| Work product | Outcomes it serves | ${peer} |`, '|---|---|---|', ...rows.map(([product, cell]) => `| ${product} | an outcome | ${cell} |`)];
}

function tables({ inputs = [], outputs = [] } = {}) {
  return ['## Inputs', '', ...table('Source', inputs), '', '## Outputs', '', ...table('Receiver', outputs), ''].join('\n');
}

function skill(name, { inputs, outputs, dir = name, level = 'process', body = tables({ inputs, outputs }), reference } = {}) {
  const files = { [`${dir}/SKILL.md`]: `---\nname: ${name}\ndescription: A skill.\nmetadata:\n  sdlc-level: ${level}\n---\n${body}` };
  if (reference) files[`${dir}/references/work-products.md`] = reference;
  return files;
}

test('reports nothing where each work product passed between processes stands on both sides', () => {
  assert.deepStrictEqual(
    checkCatalog({
      ...skill('sun', { outputs: [['the proposal: as submitted', 'the acquirer; the beta process']] }),
      ...skill('beta', { inputs: [['the proposal, with its annexes', 'the sun process']] }),
    }),
    [],
  );
});

test('reports a work product received from a process whose skill does not pass it', () => {
  assert.deepStrictEqual(
    checkCatalog({ ...skill('sun'), ...skill('beta', { inputs: [['the proposal', 'the sun process']] }) }),
    ['beta: receives "the proposal" from sun, whose outputs do not pass it to beta'],
  );
});

test('reports a work product passed to a process whose skill does not receive it', () => {
  assert.deepStrictEqual(
    checkCatalog({ ...skill('sun', { outputs: [['the proposal', 'the beta process']] }), ...skill('beta') }),
    ['sun: passes "the proposal" to beta, whose inputs do not receive it from sun'],
  );
});

test('reports a work product the other side names differently', () => {
  assert.deepStrictEqual(
    checkCatalog({
      ...skill('sun', { outputs: [['the proposal', 'the beta process']] }),
      ...skill('beta', { inputs: [['the supplier proposal', 'the sun process']] }),
    }),
    [
      'beta: receives "the supplier proposal" from sun, whose outputs do not pass it to beta',
      'sun: passes "the proposal" to beta, whose inputs do not receive it from sun',
    ],
  );
});

test('reads a process named by a longer title ending in the name of its skill', () => {
  assert.deepStrictEqual(
    checkCatalog({
      ...skill('needs-shaping', { outputs: [['the system requirements', 'the carbon shaping process']] }),
      ...skill('carbon-shaping', { inputs: [['the system requirements', 'the system/software needs shaping process']] }),
    }),
    [],
  );
});

test('reads a process whose title carries capital letters', () => {
  assert.deepStrictEqual(
    checkCatalog({
      ...skill('bx-data-shaping', { outputs: [['the test data', 'the vega process']] }),
      ...skill('vega', { inputs: [['the test data', 'the BX data shaping process']] }),
      ...skill('knowledge-beta', { inputs: [['the data set', 'the BX data shaping process']] }),
    }),
    ['knowledge-beta: receives "the data set" from bx-data-shaping, whose outputs do not pass it to knowledge-beta'],
  );
});

test('reads the skills stored inside the folder of the skill they refine', () => {
  assert.deepStrictEqual(
    checkCatalog({ ...skill('sun', { dir: 'stem/sun', outputs: [['the proposal', 'the beta process']] }), ...skill('beta') }),
    ['sun: passes "the proposal" to beta, whose inputs do not receive it from sun'],
  );
});

test('ignores a party that is no process of the catalog, though its title ends in the name of a skill', () => {
  assert.deepStrictEqual(
    checkCatalog({ ...skill('sun', { inputs: [['the request for proposal', 'the acquirer; the knowledge beta process']] }), ...skill('beta') }),
    [],
  );
});

test('reads each work product a cell lists, apart from what a colon qualifies', () => {
  assert.deepStrictEqual(
    checkCatalog({
      ...skill('sun', { outputs: [['the proposal; the price, the payment terms', 'the beta process'], ['the configuration item: the baseline, the merge strategy', 'the beta process']] }),
      ...skill('beta', { inputs: [['the proposal', 'the sun process'], ['the price', 'the sun process'], ['the merge strategy', 'the sun process']] }),
    }),
    [
      'beta: receives "the merge strategy" from sun, whose outputs do not pass it to beta',
      'sun: passes "the payment terms" to beta, whose inputs do not receive it from sun',
      'sun: passes "the configuration item" to beta, whose inputs do not receive it from sun',
    ],
  );
});

test('reads a comma before a word beginning with "the" as part of the name', () => {
  assert.deepStrictEqual(
    checkCatalog({
      ...skill('sun', { outputs: [['the plan, their approval', 'the beta process']] }),
      ...skill('beta', { inputs: [['the plan', 'the sun process']] }),
    }),
    [],
  );
});

test('reports nothing where a table names its own process', () => {
  assert.deepStrictEqual(checkCatalog(skill('sun', { outputs: [['the plan', 'the sun process']] })), []);
});

test('reports nothing where a work product other processes produce names this process as its receiver', () => {
  assert.deepStrictEqual(
    checkCatalog({
      ...skill('sun', { inputs: [['the request', 'the beta process']], outputs: [['the request', 'this process']] }),
      ...skill('beta', { outputs: [['the request', 'the sun process']] }),
    }),
    [],
  );
});

test('reports a work product missing on the other side once, however many rows name it', () => {
  assert.deepStrictEqual(
    checkCatalog({
      ...skill('sun', { outputs: [['the plan', 'the beta process'], ['the plan: revised', 'the beta process']] }),
      ...skill('beta'),
    }),
    ['sun: passes "the plan" to beta, whose inputs do not receive it from sun'],
  );
});

test('reads the tables from the reference file where SKILL.md holds neither', () => {
  assert.deepStrictEqual(
    checkCatalog({
      ...skill('sun', { outputs: [['the proposal', 'the beta process'], ['the plan', 'the beta process']] }),
      ...skill('beta', { body: '# Beta\n', reference: tables({ inputs: [['the proposal', 'the sun process']] }) }),
    }),
    ['sun: passes "the plan" to beta, whose inputs do not receive it from sun'],
  );
});

test('reports tables standing in SKILL.md and in the reference file', () => {
  assert.deepStrictEqual(
    checkCatalog(skill('beta', { reference: tables() })),
    ['beta: holds tables of its work products both in SKILL.md and in references/work-products.md'],
  );
});

test('reports a table SKILL.md lacks, though the reference file holds it', () => {
  const body = ['## Inputs', '', ...table('Source', []), ''].join('\n');
  const reference = ['## Outputs', '', ...table('Receiver', []), ''].join('\n');
  assert.deepStrictEqual(
    checkCatalog(skill('beta', { body, reference })),
    [
      'beta: holds tables of its work products both in SKILL.md and in references/work-products.md',
      'beta: SKILL.md has no table under "## Outputs" whose columns run from "Work product" to "Receiver"',
    ],
  );
});

test('reports a process skill carrying no table of its work products, and the work products passed to it', () => {
  assert.deepStrictEqual(
    checkCatalog({ ...skill('sun', { outputs: [['the proposal', 'the beta process']] }), ...skill('beta', { body: '# Beta\n' }) }),
    [
      'beta: SKILL.md holds neither "## Inputs" nor "## Outputs"',
      'sun: passes "the proposal" to beta, whose inputs do not receive it from sun',
    ],
  );
});

for (const [layout, outputs] of [
  ['without its section', []],
  ['under a heading of another level', ['### Outputs', '', ...table('Receiver', [])]],
  ['with a column after the receiver', ['## Outputs', '', '| Work product | Receiver | Note |', '|---|---|---|']],
  ['with its first column under another heading', ['## Outputs', '', '| Product | Outcomes it serves | Receiver |', '|---|---|---|']],
]) {
  test(`reports a table of outputs ${layout}`, () => {
    const body = ['## Inputs', '', ...table('Source', []), '', ...outputs, ''].join('\n');
    assert.deepStrictEqual(
      checkCatalog(skill('beta', { body })),
      ['beta: SKILL.md has no table under "## Outputs" whose columns run from "Work product" to "Receiver"'],
    );
  });
}

test('reports a table of inputs whose last column is not the source', () => {
  const body = ['## Inputs', '', ...table('Receiver', []), '', '## Outputs', '', ...table('Receiver', []), ''].join('\n');
  assert.deepStrictEqual(
    checkCatalog(skill('beta', { body })),
    ['beta: SKILL.md has no table under "## Inputs" whose columns run from "Work product" to "Source"'],
  );
});

test('names the reference file where the table it lacks is to stand there', () => {
  const reference = ['## Inputs', '', ...table('Source', []), ''].join('\n');
  assert.deepStrictEqual(
    checkCatalog(skill('beta', { body: '# Beta\n', reference })),
    ['beta: references/work-products.md has no table under "## Outputs" whose columns run from "Work product" to "Receiver"'],
  );
});

test('requires no table of work products from a skill at another level', () => {
  assert.deepStrictEqual(checkCatalog(skill('stem', { level: 'level-a', body: '# Stem\n' })), []);
});
