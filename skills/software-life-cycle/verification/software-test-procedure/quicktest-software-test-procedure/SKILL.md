---
name: quicktest-software-test-procedure
description: Writes, changes and runs tests of QML components with Qt Quick Test - TestCase, SignalSpy, tryCompare, mouse and key events, tst_*.qml files, QUICK_TEST_MAIN, qmltestrunner - so that each test checks what it names. Use when a QML test file is created, changed or reviewed; when a QML component, its properties, signals or handling of input are to be tested; when such tests are filtered or run without a display, are not found, hang, or pass or fail unexpectedly. Not for tests of C++ classes with Qt Test or GoogleTest, nor for the build of the tests.
metadata:
  sdlc-refines: software-test-procedure
  sdlc-level: language-or-tool
---

# Software test procedure in Qt Quick Test

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

## Purpose

This skill refines `software-test-procedure` for tests of QML code written with Qt Quick Test of Qt 6, which a QML file imports as `QtTest`: it holds what the tool changes in the content, the work and the checks of the procedure.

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
| Identification | the file `tst_<name>.qml`, as the runner takes no file of another name from a folder, with the property `name` of its `TestCase`, which no other `TestCase` of the test program has |
| Test cases | the functions of the `TestCase` whose names start with `test_`; the rest of the name says the behaviour |
| Table of values | the function `<name of the test>_data`, which returns a list of objects, each with a `tag` of its own |
| Preconditions | the start of the test, or `init()` where test cases share them |
| Evaluation | `compare`, `verify`, `tryCompare`, `tryVerify` and `fuzzyCompare`, and `SignalSpy` for signals |
| Wrap-up | `cleanup()`, which runs after a failure too, and the removal of the objects made by `createTemporaryObject` |

## Work

| Step | What the agent does |
|---|---|
| New component | Create the component under test anew in each test by `createTemporaryObject`, not once for the file, as its state would pass from test to test |
| Parent | Give a visual component the root `Item` of the test file as its parent, not the `TestCase`, which is invisible, so that no event would reach the component |
| Size of the component | Give a component without a size of its own a width and a height, as no event of the mouse reaches an item of size 0 |
| Size of the root | Give the root `Item` a width and a height that hold the component, as a grabbed image is cut at the window |
| Component created | Check by `verify` that the object is not `null`, as a component that cannot be created gives `null` and only a warning |
| Initial properties | Check the spelling of the names given to `createTemporaryObject`, as it passes over a name the component does not have |
| Misspelled properties | Compare a property with the value expected, not with `undefined`, as a name the object does not have gives `undefined` too |
| Warnings | Where the project uses Qt 6.3 or later, call `failOnWarning(/\.(qml|m?js):\d+/)` in `init()`, as an error in a binding or a handler of the component is only a warning and the test passes; a pattern for every warning also fails on those of the platform, such as on fonts |
| Place of that call | Do not call `failOnWarning` in `initTestCase()`, as it holds only until the end of the function it is called for |
| Expected warnings | Announce each warning the test is to cause by `ignoreWarning` with a regular expression before the action that causes it, as a text has to equal the whole message, its file and line included |
| Input events | Set `when: windowShown` in a `TestCase` that sends events of the mouse, the keyboard or touch, or grabs an image |
| Condition of the start | Bind `when` only to what comes true in every run, as the program waits without an end for a `TestCase` whose `when` stays false |
| Keys | Give the component the focus by `forceActiveFocus()` before sending keys |
| Way of the input | Act on the component as its user does, such as by `mouseClick` or `keyClick`, not by calling its signal or handler |
| Later results | Evaluate what changes after an animation, a timer, a loading or a layout by `tryCompare` or `tryVerify`, not after `wait` |
| Timers | Where the component acts after a time, set that time through a property of the component, as the tool cannot move its timers |
| Signal spy | Check by `verify` that a `SignalSpy` is `valid` after it has its target, as a spy on a signal that does not exist counts 0 and the test of a signal not sent passes |
| Count of a spy | Call `clear()` of a `SignalSpy` the tests share before the action, as its count goes on from test to test |
| Arguments of a signal | Compare the elements of `signalArguments[<call>]` one by one, as the whole is no list and equals none |
| Types compared | Give `compare` an expected value of the type of the actual one, as it takes `5` and `"5"` for different |
| Colours | Compare a colour with its form `#rrggbb` in lowercase, `#aarrggbb` where it is translucent, or by `Qt.colorEqual`, as `compare` takes its name for a different text |
| Objects compared | You should compare the fields of an object one by one, as a failure over the whole prints `[object Object]` |
| Floating-point results | Compare by `fuzzyCompare` with the tolerance of the requirement, as `compare` takes close values such as `1.0000001` and `1` for equal |
| Inner items | Reach an item inside the component by `findChild` and its `objectName` where the test acts on it as the user does, such as on a button of a dialog, or where the component itself shows no result |
| Empty table | Return no empty list from a `_data` function, as the test does not run then and only a warning says so |
| Order | Rely on no order of the tests, though the tool runs them sorted by name |
| Skipped tests | Skip a test by `skip()` with the reason |
| Disabled tests | Where disabling a test is decided, begin it with `skip()` and the reason, not by renaming it, as the runs then no longer name it |
| Known failures | Mark by `expectFail` only a failure whose defect is reported, naming the report |
| Place of the tests | Tell the test program the folder of the tests, by `QUICK_TEST_SOURCE_DIR` in the build or by `-input` at the run, as it looks in the current folder otherwise |
| Program | Where the project has no test program of its own, run the tests by `qmltestrunner` of Qt |

## Checks

| Criterion | What the agent does |
|---|---|
| Run | Run the test program with `-platform offscreen` where no display is there, within a time limit; passed where it ends with 0 and its output names each new or changed test, with each of its tags, under `PASS`, as a function whose name does not start with `test_` is left out without a word |
| Alone | Run each new or changed test alone by `<name of the TestCase>::<test>`, with `:<tag>` for a value of its table; passed where it gives the same result |
| Warnings | Read the whole output for warnings: lines with `QWARN` or `WARNING`, and lines before the first test, which carry neither word and which `failOnWarning` does not see, such as of a component placed in the file; passed where there is none the test does not name |

## Example

Where you create a test file and the project has none to follow, read `references/example.md` and follow its form.
