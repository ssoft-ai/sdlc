'use strict';
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { readSkills } = require('../../scripts/lib/skills');

function readTree(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'skills-'));
  try {
    for (const [file, text] of Object.entries(files)) {
      fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
      fs.writeFileSync(path.join(root, file), text);
    }
    return readSkills(root).map((skill) => ({ ...skill, dir: path.relative(root, skill.dir) }));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

const skillMd = (name) => `---\nname: ${name}\ndescription: A skill.\n---\n`;

test('reads the skills at any depth, each parent before its children, the siblings by name', () => {
  const skills = readTree({
    'zeta/SKILL.md': skillMd('zeta'),
    'stem/vega/tau/SKILL.md': skillMd('tau'),
    'stem/vega/SKILL.md': skillMd('vega'),
    'stem/beta/SKILL.md': skillMd('beta'),
    'stem/SKILL.md': skillMd('stem'),
  });
  assert.deepStrictEqual(
    skills.map((skill) => [skill.name, skill.path, skill.dir]),
    [
      ['stem', 'stem', 'stem'],
      ['beta', 'stem/beta', path.join('stem', 'beta')],
      ['vega', 'stem/vega', path.join('stem', 'vega')],
      ['tau', 'stem/vega/tau', path.join('stem', 'vega', 'tau')],
      ['zeta', 'zeta', 'zeta'],
    ],
  );
});

test('reads no folder without SKILL.md as a skill, and still finds a skill inside it', () => {
  const skills = readTree({
    'notes/readme.txt': 'Not a skill.\n',
    'extra/vega/SKILL.md': skillMd('vega'),
    'stem/SKILL.md': skillMd('stem'),
    'stem/references/stages.md': 'Stages.\n',
    'INDEX.md': 'An index.\n',
  });
  assert.deepStrictEqual(skills.map((skill) => skill.path), ['extra/vega', 'stem']);
});

for (const [label, text] of [
  ['with LF line endings', '---\nname: tau\ndescription: Tests code.\nmetadata:\n  sdlc-refines: vega\n  sdlc-level: level-c\n---\n\nThe body.\n'],
  ['with CRLF line endings', '---\r\nname: tau\r\ndescription: Tests code.\r\nmetadata:\r\n  sdlc-refines: vega\r\n  sdlc-level: level-c\r\n---\r\n\r\nThe body.\r\n'],
  ['after a byte order mark', String.fromCharCode(0xfeff) + '---\nname: tau\ndescription: Tests code.\nmetadata:\n  sdlc-refines: vega\n  sdlc-level: level-c\n---\n\nThe body.\n'],
]) {
  test(`reads the name, description, sdlc-refines and sdlc-level of the frontmatter ${label}`, () => {
    const [skill] = readTree({ 'tau/SKILL.md': text });
    assert.deepStrictEqual(skill.frontmatter, { name: 'tau', description: 'Tests code.', refines: 'vega', level: 'level-c' });
    assert.match(skill.body, /^\r?\nThe body\.\r?\n$/);
  });
}

for (const indicator of ['>', '>-', '|', '>2', '> # folded']) {
  test(`reads a description written as a block scalar ${indicator} as its lines joined by a space`, () => {
    const [skill] = readTree({ 'tau/SKILL.md': `---\nname: tau\ndescription: ${indicator}\n  Tests code.\n  Use when code changes.\nmetadata:\n  sdlc-level: level-c\n---\n` });
    assert.strictEqual(skill.frontmatter.description, 'Tests code. Use when code changes.');
    assert.strictEqual(skill.frontmatter.level, 'level-c');
  });
}

test('reads a folded description across a blank line between its paragraphs', () => {
  const [skill] = readTree({ 'tau/SKILL.md': '---\nname: tau\ndescription: >\n  Tests code.\n\n  Use when code changes.\nmetadata:\n  sdlc-level: level-c\n---\n' });
  assert.strictEqual(skill.frontmatter.description, 'Tests code. Use when code changes.');
});

for (const [quoted, value] of [['"Tests: code \\"well\\"."', 'Tests: code "well".'], ["'Tests: code ''well''.'", "Tests: code 'well'."]]) {
  test(`reads a quoted description ${quoted} without its quotes`, () => {
    const [skill] = readTree({ 'tau/SKILL.md': `---\nname: tau\ndescription: ${quoted}\n---\n` });
    assert.strictEqual(skill.frontmatter.description, value);
  });
}

test('reads the keys of the frontmatter alone, never those the body shows', () => {
  const [skill] = readTree({
    'stem/SKILL.md': '---\nname: stem\n---\n\nA child writes:\n\n    name: vega\n    description: Checks.\n    metadata:\n      sdlc-refines: stem\n      sdlc-level: level-b\n',
  });
  assert.deepStrictEqual(skill.frontmatter, { name: 'stem', description: null, refines: null, level: null });
});

test('reads a SKILL.md that ends at its closing frontmatter line as an empty body', () => {
  const [skill] = readTree({ 'vega/SKILL.md': '---\nname: vega\ndescription: Checks.\n---' });
  assert.strictEqual(skill.body, '');
});
