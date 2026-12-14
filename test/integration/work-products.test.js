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

function skill(name, { inputs = [], outputs = [], dir = name, level = 'process', products } = {}) {
  const text = ['# Work products', '', '## Inputs', '', ...table('Source', inputs), '', '## Outputs', '', ...table('Receiver', outputs), ''].join('\n');
  const files = { [`${dir}/SKILL.md`]: `---\nname: ${name}\ndescription: A skill.\nmetadata:\n  sdlc-level: ${level}\n---\n` };
  if (products !== null) files[`${dir}/references/work-products.md`] = products ?? text;
  return files;
}

test('reports nothing where each work product passed between processes stands on both sides', () => {
  assert.deepStrictEqual(
    checkCatalog({
      ...skill('supply', { outputs: [['the proposal: as submitted', 'the acquirer; the acquisition process']] }),
      ...skill('acquisition', { inputs: [['the proposal, with its annexes', 'the supply process']] }),
    }),
    [],
  );
});

test('reports a work product received from a process whose skill does not pass it', () => {
  assert.deepStrictEqual(
    checkCatalog({ ...skill('supply'), ...skill('acquisition', { inputs: [['the proposal', 'the supply process']] }) }),
    ['acquisition: receives "the proposal" from supply, whose outputs do not pass it to acquisition'],
  );
});

test('reports a work product passed to a process whose skill does not receive it', () => {
  assert.deepStrictEqual(
    checkCatalog({ ...skill('supply', { outputs: [['the proposal', 'the acquisition process']] }), ...skill('acquisition') }),
    ['supply: passes "the proposal" to acquisition, whose inputs do not receive it from supply'],
  );
});

test('reports a work product the other side names differently', () => {
  assert.deepStrictEqual(
    checkCatalog({
      ...skill('supply', { outputs: [['the proposal', 'the acquisition process']] }),
      ...skill('acquisition', { inputs: [['the supplier proposal', 'the supply process']] }),
    }),
    [
      'acquisition: receives "the supplier proposal" from supply, whose outputs do not pass it to acquisition',
      'supply: passes "the proposal" to acquisition, whose inputs do not receive it from supply',
    ],
  );
});

test('reads a process named by a longer title ending in the name of its skill', () => {
  assert.deepStrictEqual(
    checkCatalog({
      ...skill('requirements-definition', { outputs: [['the system requirements', 'the architecture definition process']] }),
      ...skill('architecture-definition', { inputs: [['the system requirements', 'the system/software requirements definition process']] }),
    }),
    [],
  );
});

test('reads a process whose title carries capital letters', () => {
  assert.deepStrictEqual(
    checkCatalog({
      ...skill('ai-data-engineering', { outputs: [['the test data', 'the verification process']] }),
      ...skill('verification', { inputs: [['the test data', 'the AI data engineering process']] }),
      ...skill('knowledge-acquisition', { inputs: [['the data set', 'the AI data engineering process']] }),
    }),
    ['knowledge-acquisition: receives "the data set" from ai-data-engineering, whose outputs do not pass it to knowledge-acquisition'],
  );
});

test('reads the skills stored inside the folder of the skill they refine', () => {
  assert.deepStrictEqual(
    checkCatalog({ ...skill('supply', { dir: 'software-life-cycle/supply', outputs: [['the proposal', 'the acquisition process']] }), ...skill('acquisition') }),
    ['supply: passes "the proposal" to acquisition, whose inputs do not receive it from supply'],
  );
});

test('ignores a party that is no process of the catalog, though its title ends in the name of a skill', () => {
  assert.deepStrictEqual(
    checkCatalog({ ...skill('supply', { inputs: [['the request for proposal', 'the acquirer; the knowledge acquisition process']] }), ...skill('acquisition') }),
    [],
  );
});

test('reads each work product a cell lists, apart from what a colon qualifies', () => {
  assert.deepStrictEqual(
    checkCatalog({
      ...skill('supply', { outputs: [['the proposal; the price, the payment terms', 'the acquisition process'], ['the configuration item: the baseline, the integration strategy', 'the acquisition process']] }),
      ...skill('acquisition', { inputs: [['the proposal', 'the supply process'], ['the price', 'the supply process'], ['the integration strategy', 'the supply process']] }),
    }),
    [
      'acquisition: receives "the integration strategy" from supply, whose outputs do not pass it to acquisition',
      'supply: passes "the payment terms" to acquisition, whose inputs do not receive it from supply',
      'supply: passes "the configuration item" to acquisition, whose inputs do not receive it from supply',
    ],
  );
});

test('reads a comma before a word beginning with "the" as part of the name', () => {
  assert.deepStrictEqual(
    checkCatalog({
      ...skill('supply', { outputs: [['the plan, their approval', 'the acquisition process']] }),
      ...skill('acquisition', { inputs: [['the plan', 'the supply process']] }),
    }),
    [],
  );
});

test('reports nothing where a table names its own process', () => {
  assert.deepStrictEqual(checkCatalog(skill('supply', { outputs: [['the plan', 'the supply process']] })), []);
});

test('reports a work product missing on the other side once, however many rows name it', () => {
  assert.deepStrictEqual(
    checkCatalog({
      ...skill('supply', { outputs: [['the plan', 'the acquisition process'], ['the plan: revised', 'the acquisition process']] }),
      ...skill('acquisition'),
    }),
    ['supply: passes "the plan" to acquisition, whose inputs do not receive it from supply'],
  );
});

test('reports a process skill carrying no table of its work products, and the work products passed to it', () => {
  assert.deepStrictEqual(
    checkCatalog({ ...skill('supply', { outputs: [['the proposal', 'the acquisition process']] }), ...skill('acquisition', { products: null }) }),
    [
      'acquisition: carries no references/work-products.md',
      'supply: passes "the proposal" to acquisition, whose inputs do not receive it from supply',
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
    const products = ['# Work products', '', '## Inputs', '', ...table('Source', []), '', ...outputs, ''].join('\n');
    assert.deepStrictEqual(
      checkCatalog(skill('acquisition', { products })),
      ['acquisition: references/work-products.md has no table under "## Outputs" whose columns run from "Work product" to "Receiver"'],
    );
  });
}

test('reports a table of inputs whose last column is not the source', () => {
  const products = ['# Work products', '', '## Inputs', '', ...table('Receiver', []), '', '## Outputs', '', ...table('Receiver', []), ''].join('\n');
  assert.deepStrictEqual(
    checkCatalog(skill('acquisition', { products })),
    ['acquisition: references/work-products.md has no table under "## Inputs" whose columns run from "Work product" to "Source"'],
  );
});

test('requires no table of work products from a skill at another level', () => {
  assert.deepStrictEqual(checkCatalog(skill('software-life-cycle', { level: 'life-cycle', products: null })), []);
});
