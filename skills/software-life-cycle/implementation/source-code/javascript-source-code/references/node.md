# JavaScript code in Node.js

| Step | What the agent does |
|---|---|
| Names of modules | You should name a module of Node.js with its prefix, such as `node:fs` |
| Folder of the file | Find a file that belongs to the code from `import.meta.dirname` or `__dirname`, not from the current folder |
| Address and path | Turn the address of a file into a path by `fileURLToPath` and back by `pathToFileURL`, as `new URL(...).pathname` is no path on Windows and keeps `%20` |
| Import by path | Where the path of a module is absolute, give `import()` its address and not the path, which fails on Windows |
| Paths | Build and take apart paths by `node:path` |
| Written paths | Write with `/` a path that goes into a file or into an output that is compared |
| Lines | Split a text into lines by `/\r?\n/`, as files on Windows can end them by `\r\n` |
| Text in parts | Read text from a stream after `setEncoding('utf8')`, as a character can be split between two parts |
| Byte order mark | Remove `\uFEFF` at the start of a file others write before `JSON.parse`, which fails on it |
| Replacing a file | You should write a file whose loss would matter to a new name in the same folder and then rename it, so that a break leaves the old one |
| Starting a program | Start a program by `spawn` or `execFile` with a list of arguments and without `shell`, as a shell takes the arguments apart and runs what stands in them |
| Commands of npm on Windows | Start a tool of the project by `process.execPath` with the path of its script, as `npm` and other `.cmd` files do not start on Windows without a shell |
| Result of a program | Take a program as passed only where its exit status is 0, and name in the message the error or the signal where there is no status |
| Much output | Where the captured output of a program can exceed 1 MiB, set `maxBuffer` or read the output as a stream, as `spawnSync` and `execFile` end the program there |
| Exit status | Set `process.exitCode` and let the process end by itself, as `process.exit()` can cut off what is still to be written |
| Script and module | Run the work of a file that is also imported only where it was started itself, by `require.main === module` in CommonJS and by `import.meta.main` in an ES module |
| Older versions | Where the version has no `import.meta.main`, compare `import.meta.filename` with `realpathSync(process.argv[1])` |
| Messages | Write messages to `stderr` where the output is read by another program |
| Waiting in vain | Where a script waits for what may never come, set `process.exitCode` to a failure at its start and to 0 once the work is done, as a process ends without an error when nothing is left to run |
