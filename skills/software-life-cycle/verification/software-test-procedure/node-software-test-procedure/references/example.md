# A typical test file

The example below holds the tests of a function that reads a port, a whole number from 1 to 65535, from a configuration file, and of the command line over it.
Follow its form: a helper that creates the file and registers its removal; the bounds and the values beyond them in tables, each with a description of its own; each promise awaited; the error named; a process started only for the exit status and the streams.
Replace the content with that of the test at hand.

```js
'use strict';
const { spawnSync } = require('node:child_process');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readPort } = require('../src/read-port');

const cli = path.join(__dirname, '..', 'src', 'read-port.js');

async function configFile(t, text) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'read-port-'));
  t.after(() => fs.rm(dir, { recursive: true, force: true }));
  const file = path.join(dir, 'config.json');
  await fs.writeFile(file, text);
  return file;
}

for (const port of [1, 65535]) {
  test(`reads the port ${port} at a bound of the range`, async (t) => {
    const file = await configFile(t, JSON.stringify({ port }));

    assert.equal(await readPort(file), port);
  });
}

for (const [name, port] of [['below the range', 0], ['above the range', 65536], ['not a number', '80']]) {
  test(`rejects a port ${name}`, async (t) => {
    const file = await configFile(t, JSON.stringify({ port }));

    await assert.rejects(readPort(file), { name: 'RangeError' });
  });
}

test('ends with status 2 and names the file that does not exist', () => {
  const run = spawnSync(process.execPath, [cli, 'missing.json'], { encoding: 'utf8' });

  assert.equal(run.status, 2);
  assert.match(run.stderr, /missing\.json/);
  assert.equal(run.stdout, '');
});
```
