# Typical module

The example below is a module of a small tool that reads the port from its configuration file, and is a command too.
Follow its form: what others need exported, the rest left inside; the value checked for its type and its range where it enters; the failures told apart, with their cause kept; the exit status set and the message on `stderr`; the work of the command done only where the file is started itself.
Replace the content with that of the code at hand.

`src/read-port.js`:

```js
'use strict';
const fs = require('node:fs/promises');

const highestPort = 65535;

async function readPort(file) {
  const port = (await readConfig(file))?.port;
  if (!Number.isInteger(port) || port < 1 || port > highestPort) {
    throw new RangeError(`port in ${file} is ${JSON.stringify(port)}, not a whole number from 1 to ${highestPort}`);
  }
  return port;
}

async function readConfig(file) {
  const text = await fs.readFile(file, 'utf8');
  try {
    return JSON.parse(text.replace(/^\uFEFF/, ''));
  } catch (error) {
    throw new Error(`${file} holds no valid JSON: ${error.message}`, { cause: error });
  }
}

async function main([file]) {
  if (!file) throw new Error('usage: read-port <file>');
  console.log(await readPort(file));
}

if (require.main === module) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(`read-port: ${error.message}`);
    process.exitCode = 2;
  });
}

module.exports = { readPort };
```
