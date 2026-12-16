'use strict';
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { generate, check } = require('../../scripts/tools/catalog-index');

function withCatalog(files, act) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'catalog-index-'));
  try {
    for (const [file, text] of Object.entries(files)) {
      fs.mkdirSync(path.dirname(path.join(root, 'skills', file)), { recursive: true });
      fs.writeFileSync(path.join(root, 'skills', file), text);
    }
    return act(root);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

function skill(dir, { description = `What ${path.basename(dir)} does.`, refines, level }) {
  const metadata = ['metadata:', refines && `  sdlc-refines: ${refines}`, `  sdlc-level: ${level}`].filter(Boolean);
  return { [`${dir}/SKILL.md`]: ['---', `name: ${path.basename(dir)}`, `description: ${description}`, ...metadata, '---', '', 'The body.', ''].join('\n') };
}

const CATALOG = {
  ...skill('stem', { level: 'level-a' }),
  ...skill('stem/vega', { refines: 'stem', level: 'level-b' }),
  ...skill('stem/vega/tau', { refines: 'vega', level: 'level-c' }),
  ...skill('stem/beta', { refines: 'stem', level: 'level-b' }),
  'stem/references/stages.md': 'Stages.\n',
};

const INDEX = [
  '# Index of the skills',
  '',
  'Generated from the skills\' own files by `node scripts/tools/catalog-index.js --write`.',
  '',
  '| Path | Name | Description | Level |',
  '|---|---|---|---|',
  '| [stem](stem/SKILL.md) | stem | What stem does. | level-a |',
  '| [stem/beta](stem/beta/SKILL.md) | beta | What beta does. | level-b |',
  '| [stem/vega](stem/vega/SKILL.md) | vega | What vega does. | level-b |',
  '| [stem/vega/tau](stem/vega/tau/SKILL.md) | tau | What tau does. | level-c |',
  '',
].join('\n');

test('generates a row of each skill in the order of the tree, with its path, name, description and level', () => {
  assert.strictEqual(withCatalog(CATALOG, generate), INDEX);
});

test('escapes a vertical bar of a description, so the row keeps its cells', () => {
  const index = withCatalog(skill('stem', { description: 'Reads `a | b` as a pipe.', level: 'level-a' }), generate);
  assert.match(index, /^\| \[stem\]\(stem\/SKILL\.md\) \| stem \| Reads `a \\\| b` as a pipe\. \| level-a \|$/m);
});

test('leaves the cell of a key the frontmatter does not carry empty', () => {
  const index = withCatalog({ 'stem/SKILL.md': '---\nname: stem\n---\n' }, generate);
  assert.match(index, /^\| \[stem\]\(stem\/SKILL\.md\) \| stem \|  \|  \|$/m);
});

const REGENERATE = 'regenerate it with node scripts/tools/catalog-index.js --write';

test('reports nothing where skills/INDEX.md is what the skills generate', () => {
  assert.deepStrictEqual(withCatalog({ ...CATALOG, 'INDEX.md': INDEX }, check), []);
});

test('names each skill missing from skills/INDEX.md, and the command that regenerates it', () => {
  const withoutRows = INDEX.split('\n').filter((line) => !/\]\(stem\/(beta|vega\/tau)\//.test(line)).join('\n');
  assert.deepStrictEqual(withCatalog({ ...CATALOG, 'INDEX.md': withoutRows }, check), [
    `stem/beta: missing from skills/INDEX.md; ${REGENERATE}`,
    `stem/vega/tau: missing from skills/INDEX.md; ${REGENERATE}`,
  ]);
});

for (const [difference, edit] of [
  ['a description the skill no longer carries', (index) => index.replace('What beta does.', 'What beta did.')],
  ['its rows out of the order of the tree', (index) => {
    const lines = index.split('\n');
    [lines[7], lines[8]] = [lines[8], lines[7]];
    return lines.join('\n');
  }],
  ['a row of a skill the catalog no longer holds', (index) => `${index.trimEnd()}\n| [retired](retired/SKILL.md) | retired | Gone. | level-b |\n`],
]) {
  test(`reports skills/INDEX.md holding ${difference}, and the command that regenerates it`, () => {
    assert.deepStrictEqual(withCatalog({ ...CATALOG, 'INDEX.md': edit(INDEX) }, check), [
      `skills/INDEX.md differs from what the skills generate; ${REGENERATE}`,
    ]);
  });
}

test('reads skills/INDEX.md with CRLF line endings as the index the skills generate', () => {
  assert.deepStrictEqual(withCatalog({ ...CATALOG, 'INDEX.md': INDEX.replace(/\n/g, '\r\n') }, check), []);
});

test('reports a catalog without skills/INDEX.md, and the command that generates it', () => {
  assert.deepStrictEqual(withCatalog(CATALOG, check), [`skills/INDEX.md does not exist; ${REGENERATE}`]);
});

function runScript(root, args) {
  fs.cpSync(path.join(__dirname, '..', '..', 'scripts'), path.join(root, 'scripts'), { recursive: true });
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  return spawnSync(process.execPath, [path.join(root, 'scripts', 'tools', 'catalog-index.js'), ...args], { cwd: os.tmpdir(), env, encoding: 'utf8' });
}

test('writes with --write the index of the skills as they stand, and exits 0', () => {
  withCatalog({ ...CATALOG, 'INDEX.md': 'A stale index.\n' }, (root) => {
    const result = runScript(root, ['--write']);
    assert.strictEqual(result.status, 0, result.stderr);
    assert.strictEqual(fs.readFileSync(path.join(root, 'skills', 'INDEX.md'), 'utf8'), INDEX);
  });
});

test('checks without --write, naming a stale index and exiting 1, and leaves the index as it is', () => {
  withCatalog({ ...CATALOG, 'INDEX.md': INDEX.replace('What beta does.', 'What beta did.') }, (root) => {
    const result = runScript(root, []);
    assert.strictEqual(result.status, 1);
    assert.strictEqual(result.stderr, `skills/INDEX.md differs from what the skills generate; ${REGENERATE}\n`);
    assert.match(fs.readFileSync(path.join(root, 'skills', 'INDEX.md'), 'utf8'), /What beta did\./);
  });
});
