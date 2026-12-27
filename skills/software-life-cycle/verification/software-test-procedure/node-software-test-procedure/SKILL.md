---
name: node-software-test-procedure
description: Writes, changes and runs tests of JavaScript and TypeScript code with the test runner of Node.js - node:test, node:assert, its mocks and timers, `node --test` - so that each test checks what it names. Use when a test file that imports node:test is created, changed or reviewed; when a test of asynchronous code, a script, a command line or files is written for Node.js without another framework; when `node --test` finds no test, passes or fails unexpectedly. Not for Jest, Vitest, Mocha or tests in a browser.
metadata:
  sdlc-refines: software-test-procedure
  sdlc-level: language-or-tool
---

# Software test procedure in node:test

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

## Purpose

This skill refines `software-test-procedure` for tests written with the test runner of Node.js: it holds what the tool changes in the content, the work and the checks of the procedure.

## Before the work

1. Where the rules of `software-test-procedure` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Content

| Element | Carried by |
|---|---|
| Identification | the test file, under a name the runner finds, such as `parse-port.test.js`; a helper stands outside every folder named `test`, under a name without `test`, as the runner takes each script of such a folder for a test and counts a file with no test as passed |
| Test cases | the calls of `test`, or of `it` inside `describe` where test cases share preconditions; the description is the name |
| Preconditions | the start of the test, or `beforeEach` where test cases share them |
| Evaluation | the functions of `node:assert/strict` |
| Wrap-up | `t.after`, or `afterEach` for shared preconditions, which run after a failure too |

## Work

| Step | What the agent does |
|---|---|
| Strict comparison | Compare strictly, such as by `node:assert/strict`, as `equal` and `deepEqual` of `node:assert` take `1` and `'1'` for equal |
| Awaited assertions | Await each promise a test starts, `assert.rejects` and `assert.doesNotReject` included, as a test ends without it and passes |
| Awaited subtests | Await each `t.test`, as the runner cancels a subtest that outlives its parent |
| Failures | Give `assert.throws` and `assert.rejects` the error expected, by its class, its code or its properties, as any error passes without it |
| Table of values | Where the same steps run over a table of values, write a loop that calls `test` with a description of its own for each value |
| Replaced functions | Where the test item takes no double as a parameter and the work is not to change that, replace a method by `t.mock.method`, which the runner restores after the test |
| Timers and the clock | Where a test replaces timers or the clock, replace them by `t.mock.timers`, and move them by `tick()` |
| Modules that keep a timer | Where a module keeps `setTimeout` in a variable of its own, load it anew in each test after the timers are replaced: an ES module by `await import('<file>?<n>')` with another `<n>` each time, a CommonJS module by `require` after `delete require.cache[require.resolve('<file>')]`, as `import` gives the same CommonJS module again |
| Files | Create the files of a test in a directory of its own made by `mkdtemp` under `os.tmpdir()` |
| Removal of files | Remove that directory in `t.after`, or in `after` where the tests of the file share it |
| Direct calls | You should test the logic by a call of the function the module exports |
| Tests by a process | You should start a process only for what a process shows, such as its exit status and its streams |
| Processes | Start Node.js by `process.execPath` with a list of arguments, not through a shell |
| Results of a process | Evaluate the exit status of a process, and an output stream where the requirement names its content |
| Skipped tests | Skip a test by the option `skip` or by `return t.skip()`, as the test goes on after `t.skip()`, with the reason |
| Test script | Where the runner finds the tests by their names, give `node --test` in the test script of the project no path and no glob |
| Glob | Where the runner does not find the tests by their names, give `node --test` in the test script a glob in double quotes, so that Node.js and not the shell expands it |
| TypeScript | Where tests are in `.ts` files, check that the runner finds them, as it does only where Node.js strips the types |
| Unfinished tests | Mark as `todo` only an unfinished test, or one whose failure is a defect reported, naming the report, as its failure does not fail the run |

## Checks

| Criterion | What the agent does |
|---|---|
| Run | Run the tests by the script of the project, or by `node --test`; passed where the exit status is 0, the summary counts the tests expected and names none failed or cancelled, as a run that finds no test ends with 0 too |
| Late activity | Read the output for activity after the end of a test; passed where it reports none, as the test that assertion belongs to is shown as passed |
| Independence | Run each new or changed test alone by `--test-name-pattern`, a regular expression whose special characters are escaped; passed where the output names it as passed |

## Example

Where you create a test file and the project has none to follow, read `references/example.md` and follow its form.
