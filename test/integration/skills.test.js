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
    'software-life-cycle/verification/testing/SKILL.md': skillMd('testing'),
    'software-life-cycle/verification/SKILL.md': skillMd('verification'),
    'software-life-cycle/acquisition/SKILL.md': skillMd('acquisition'),
    'software-life-cycle/SKILL.md': skillMd('software-life-cycle'),
  });
  assert.deepStrictEqual(
    skills.map((skill) => [skill.name, skill.path, skill.dir]),
    [
      ['software-life-cycle', 'software-life-cycle', 'software-life-cycle'],
      ['acquisition', 'software-life-cycle/acquisition', path.join('software-life-cycle', 'acquisition')],
      ['verification', 'software-life-cycle/verification', path.join('software-life-cycle', 'verification')],
      ['testing', 'software-life-cycle/verification/testing', path.join('software-life-cycle', 'verification', 'testing')],
      ['zeta', 'zeta', 'zeta'],
    ],
  );
});

test('reads no folder without SKILL.md as a skill, and still finds a skill inside it', () => {
  const skills = readTree({
    'notes/readme.txt': 'Not a skill.\n',
    'extra/verification/SKILL.md': skillMd('verification'),
    'software-life-cycle/SKILL.md': skillMd('software-life-cycle'),
    'software-life-cycle/references/stages.md': 'Stages.\n',
    'INDEX.md': 'An index.\n',
  });
  assert.deepStrictEqual(skills.map((skill) => skill.path), ['extra/verification', 'software-life-cycle']);
});

for (const [label, text] of [
  ['with LF line endings', '---\nname: testing\ndescription: Tests code.\nmetadata:\n  sdlc-refines: verification\n  sdlc-level: practice\n---\n\nThe body.\n'],
  ['with CRLF line endings', '---\r\nname: testing\r\ndescription: Tests code.\r\nmetadata:\r\n  sdlc-refines: verification\r\n  sdlc-level: practice\r\n---\r\n\r\nThe body.\r\n'],
  ['after a byte order mark', String.fromCharCode(0xfeff) + '---\nname: testing\ndescription: Tests code.\nmetadata:\n  sdlc-refines: verification\n  sdlc-level: practice\n---\n\nThe body.\n'],
]) {
  test(`reads the name, description, sdlc-refines and sdlc-level of the frontmatter ${label}`, () => {
    const [skill] = readTree({ 'testing/SKILL.md': text });
    assert.deepStrictEqual(skill.frontmatter, { name: 'testing', description: 'Tests code.', refines: 'verification', level: 'practice' });
    assert.match(skill.body, /^\r?\nThe body\.\r?\n$/);
  });
}

for (const indicator of ['>', '>-', '|', '>2', '> # folded']) {
  test(`reads a description written as a block scalar ${indicator} as its lines joined by a space`, () => {
    const [skill] = readTree({ 'testing/SKILL.md': `---\nname: testing\ndescription: ${indicator}\n  Tests code.\n  Use when code changes.\nmetadata:\n  sdlc-level: practice\n---\n` });
    assert.strictEqual(skill.frontmatter.description, 'Tests code. Use when code changes.');
    assert.strictEqual(skill.frontmatter.level, 'practice');
  });
}

test('reads a folded description across a blank line between its paragraphs', () => {
  const [skill] = readTree({ 'testing/SKILL.md': '---\nname: testing\ndescription: >\n  Tests code.\n\n  Use when code changes.\nmetadata:\n  sdlc-level: practice\n---\n' });
  assert.strictEqual(skill.frontmatter.description, 'Tests code. Use when code changes.');
});

for (const [quoted, value] of [['"Tests: code \\"well\\"."', 'Tests: code "well".'], ["'Tests: code ''well''.'", "Tests: code 'well'."]]) {
  test(`reads a quoted description ${quoted} without its quotes`, () => {
    const [skill] = readTree({ 'testing/SKILL.md': `---\nname: testing\ndescription: ${quoted}\n---\n` });
    assert.strictEqual(skill.frontmatter.description, value);
  });
}

test('reads the keys of the frontmatter alone, never those the body shows', () => {
  const [skill] = readTree({
    'software-life-cycle/SKILL.md': '---\nname: software-life-cycle\n---\n\nA child writes:\n\n    name: verification\n    description: Checks.\n    metadata:\n      sdlc-refines: software-life-cycle\n      sdlc-level: process\n',
  });
  assert.deepStrictEqual(skill.frontmatter, { name: 'software-life-cycle', description: null, refines: null, level: null });
});

test('reads a SKILL.md that ends at its closing frontmatter line as an empty body', () => {
  const [skill] = readTree({ 'verification/SKILL.md': '---\nname: verification\ndescription: Checks.\n---' });
  assert.strictEqual(skill.body, '');
});
