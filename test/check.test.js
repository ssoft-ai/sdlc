'use strict';
const { test } = require('node:test');
const assert = require('node:assert');
const { main } = require('../scripts/ci/check');

const PASSES = { status: 0 };
const FAILS = { status: 1 };
const CANNOT_START = { status: null, error: { code: 'ENOENT' } };
const KILLED = { status: null, signal: 'SIGTERM' };

function checkWith(outcomes) {
  const log = [];
  const checks = Object.keys(outcomes).map((name) => [name, [name]]);
  const status = main({ checks, run: ([name]) => outcomes[name], log: (line) => log.push(line) });
  return { status, report: log.join('\n') };
}

test('exits 0 and reports nothing where every check passes', () => {
  assert.deepStrictEqual(checkWith({ a: PASSES, b: PASSES, c: PASSES }), { status: 0, report: '' });
});

for (const [place, outcomes] of [
  ['first', { a: FAILS, b: PASSES, c: PASSES }],
  ['last', { a: PASSES, b: PASSES, c: FAILS }],
]) {
  test(`names a failing check and exits 1 where it runs ${place}`, () => {
    const failing = Object.keys(outcomes).find((name) => outcomes[name] === FAILS);
    const { status, report } = checkWith(outcomes);
    assert.strictEqual(status, 1);
    assert.strictEqual(report, `check: ${failing} failed`);
  });
}

test('names every failing check, the later ones after an earlier one failed', () => {
  const { status, report } = checkWith({ a: FAILS, b: PASSES, c: FAILS });
  assert.strictEqual(status, 1);
  assert.strictEqual(report, 'check: a failed\ncheck: c failed');
});

test('names a check that cannot start, with the reason, and still names a later failing check', () => {
  const { status, report } = checkWith({ a: PASSES, b: CANNOT_START, c: FAILS });
  assert.strictEqual(status, 1);
  assert.strictEqual(report, 'check: b did not run - ENOENT\ncheck: c failed');
});

test('names a check killed before it ended, and exits 1', () => {
  assert.deepStrictEqual(checkWith({ a: PASSES, b: KILLED, c: PASSES }), { status: 1, report: 'check: b failed' });
});
