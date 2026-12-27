---
name: javascript-source-code
description: Writes and changes JavaScript source code - modules, functions, classes, asynchronous code and scripts for Node.js - with the constructs that keep it correct where the language converts, shares or drops values without a message. Use when a .js, .mjs or .cjs file is created, changed or reviewed; when promises, async functions, comparisons, dates, numbers, sorting, JSON or regular expressions of JavaScript code are in question; when a Node.js script starts processes, reads files, handles paths or sets its exit status, or works on one operating system and not on another; when the same is in question in TypeScript code. Not for the types of TypeScript, JavaScript inside QML, the tests or the build files.
metadata:
  sdlc-refines: source-code
  sdlc-level: language-or-tool
---

# JavaScript source code

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

## Purpose

This skill refines `source-code` for code in JavaScript: it holds what the language changes in the content, the work and the checks of the code.

## Before the work

1. Where the rules of `source-code` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

| Situation | File | Enters at |
|---|---|---|
| the code calls or declares what gives its result later, such as a promise, an `async` function, an event or a timer | `references/asynchronous.md` | Work |
| the code runs in Node.js | `references/node.md` | Work |

## Content

| Element | Carried by |
|---|---|
| Software units | a module: a file with what it exports, and what only it uses left without export |
| Functional interfaces | the exported functions and classes |
| Data structures | an object with named fields; a class with private fields `#name` where they must agree with each other |
| Organization | modules of the kind the package uses, `import` or `require`, as its `package.json` and its files show |

## Work

| Step | What the agent does |
|---|---|
| Versions | Use only what the oldest engine the project supports provides, such as a version of Node.js or of a browser |
| Strict mode | Start a CommonJS file with `'use strict'`, as an assignment to a misspelled name otherwise makes a global variable |
| Comparison | Compare by `===` and `!==`, and by `== null` only to find both `null` and `undefined` |
| Missing values | Where `0`, `false` or an empty text is a valid value, give a default by `??` and not by `||`, which replaces them too |
| Numbers from text | Check the text before `Number()` or `parseInt()`, as `Number('')` gives `0` and `parseInt('12abc')` gives `12` |
| Large whole numbers | Keep a whole number that can exceed `Number.MAX_SAFE_INTEGER`, such as an identifier of a database, as text or `BigInt`, as its last digits otherwise change without a message |
| Large whole numbers in JSON | Have a whole number that can exceed that limit arrive in JSON as text, as `JSON.parse` changes its last digits too; where others write the JSON, read the text of the number, such as by `context.source` in the function given to `JSON.parse` from Node.js 22 on |
| Keys from outside | Keep values under keys the program does not set itself in a `Map`, as an object already has names such as `constructor` and `__proto__` |
| Order | Give `sort()` a comparison, such as `(a, b) => a - b` for numbers or `localeCompare` for texts shown to people, as it otherwise puts `10` before `9` and `Z` before `a` |
| Changed in place | Copy an array the caller goes on using before `sort()`, `reverse()` or `splice()`, or use `toSorted()` and its family, as they change it |
| Filled arrays | Where the elements of a new array are objects, make them by `Array.from({ length }, () => ...)`, as `fill([])` puts the same object into every place |
| Replacing by a value | Give `replace()` and `replaceAll()` a function where the new text is a value, as `$&` and its like in a text are replaced |
| Patterns kept | Where a pattern is kept between calls, give it no flag `g` or `y` for `test()`, as it goes on from its last place in the next text |
| Dates without a time | Handle a date without a time, such as a day of arrival, as text or in UTC, as `new Date('2026-12-24')` is midnight in UTC and can be the day before in local time |
| JSON | Give what `JSON.stringify` cannot carry a form of its own, such as a `BigInt`, on which it throws, or `undefined`, `NaN`, a `Map` and an `Error`, which it drops or changes without a message |
| Errors | Throw an `Error` or a class derived from it, never a text or an object |
| Kept cause | Pass the caught error on as `new Error(message, { cause })` |
| Kinds of errors | Except where a failure can pass no further, tell the errors a `catch` handles by `code`, `name` or class and throw the others again, as it takes every error, a mistake in the code included |

## Checks

| Criterion | What the agent does |
|---|---|
| Lint | Where the project sets up a linter, run it on the changed files; passed with no new finding |
| Types | Where the project checks the types, such as by `tsc` with `checkJs`, run this check; passed with no new error |
| Run | Run each changed path of the code, by a test or by hand, as a misspelled name shows itself only when its line runs; passed where each gave the result expected |

## Example

Where you create a module and the project has none to follow, read `references/example.md` and follow its form.
