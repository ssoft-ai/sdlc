'use strict';
const { spawnSync } = require('node:child_process');

const LONGEST_PATH = 150;

function listTracked(root) {
  const result = spawnSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8' });
  if (result.error) return { failure: `cannot run git (${result.error.code})` };
  if (result.status !== 0) return { failure: `cannot list the tracked paths: ${result.stderr.trim().split('\n')[0]}` };
  return { paths: result.stdout.split('\0').filter(Boolean) };
}

function check(root) {
  const { paths, failure } = listTracked(root);
  if (failure) return [`path-length: ${failure}`];
  return paths
    .filter((file) => file.length > LONGEST_PATH)
    .map((file) => `${file}: ${file.length} characters long, longer than ${LONGEST_PATH}`);
}

if (require.main === module) require('../lib/run-as-script').runAsScript(check);

module.exports = { check };
