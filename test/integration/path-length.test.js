'use strict';
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { check } = require('../../scripts/tools/path-length');

const PATH_OF_150 = `skills/${'a'.repeat(134)}/SKILL.md`;
const PATH_OF_151 = `skills/${'b'.repeat(135)}/SKILL.md`;

function checkRepository({ tracked = [], untracked = [] }) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'path-length-'));
  try {
    assert.strictEqual(spawnSync('git', ['init', '--quiet'], { cwd: root }).status, 0);
    for (const file of [...tracked, ...untracked]) {
      fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
      fs.writeFileSync(path.join(root, file), 'A file.\n');
    }
    if (tracked.length > 0) assert.strictEqual(spawnSync('git', ['-c', 'core.longpaths=true', 'add', '--', ...tracked], { cwd: root }).status, 0);
    return check(root);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

test('reports a tracked path of 151 characters, and none of 150', () => {
  assert.strictEqual(PATH_OF_150.length, 150);
  assert.strictEqual(PATH_OF_151.length, 151);
  assert.deepStrictEqual(checkRepository({ tracked: [PATH_OF_150, PATH_OF_151, 'README.md'] }), [
    `${PATH_OF_151}: 151 characters long, longer than 150`,
  ]);
});

test('reports none of the untracked paths, however long', () => {
  assert.deepStrictEqual(checkRepository({ tracked: ['README.md'], untracked: [PATH_OF_151] }), []);
});

test('counts the characters of a path, not its bytes', () => {
  const pathOf150 = `skills/${'\u00e9'.repeat(67)}/${'\u00e9'.repeat(66)}/SKILL.md`;
  assert.strictEqual(pathOf150.length, 150);
  assert.deepStrictEqual(checkRepository({ tracked: [pathOf150] }), []);
});

test('reports a folder whose tracked paths git cannot list', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'path-length-'));
  const ceiling = process.env.GIT_CEILING_DIRECTORIES;
  process.env.GIT_CEILING_DIRECTORIES = path.dirname(root);
  try {
    const reports = check(root);
    assert.strictEqual(reports.length, 1);
    assert.match(reports[0], /^path-length: cannot list the tracked paths: \S/);
  } finally {
    if (ceiling === undefined) delete process.env.GIT_CEILING_DIRECTORIES;
    else process.env.GIT_CEILING_DIRECTORIES = ceiling;
    fs.rmSync(root, { recursive: true, force: true });
  }
});
