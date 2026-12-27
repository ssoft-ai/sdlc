---
name: software-test-procedure
description: Forms and keeps the software test procedure - the instructions for setting up, running and evaluating the tests of software against its requirements, such as a test procedure, test design or test case specification or a test script -, what it holds, its states from draft through check and baseline to retirement, how it is checked, and a typical form of it. Use when tests of software - unit, integration, system or qualification tests, run by hand or as a test script - or their test cases, test data and steps are written, ordered, reviewed, baselined, revised, disabled or retired; when a test case or an expected result of it would be added, changed or removed; when a test depends on the clock, the order or another test, uses a mock, a stub or a fake, or passes without proving anything; when what it must hold or its state is in question. Not for running the tests, recording or reporting their results, planning the testing, the tests of a system with its devices, or the tests of an installation.
metadata:
  sdlc-refines: verification
  sdlc-level: work-product
---

# Software test procedure

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `verification` for its work product, the software test procedure - "the procedure" below: the tests of software against its requirements, run and evaluated alike each time.

## Purpose

The test item is the software tested; a test double, such as a mock, a stub or a fake, takes the place of something it works with.
A run gives evidence whether the test item meets its requirements.
It serves the outcomes approach defined, element verified and evidence provided.

## Before the work

1. Where the rules of `verification` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| a person carries the tests out, or a document of them is asked for | `references/by-hand.md` |
| you use or consider a test double or a fixed clock | `references/doubles.md` |
| a test cannot run everywhere, passes only sometimes, or is disabled or removed | `references/skipping.md` |
| you add tests for behaviour the work does not change | `references/failing-new-tests.md` |
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a procedure | `references/elements.md` |
| the work itself baselines, replaces or retires a procedure, or changes one baselined apart from the code | `references/states.md` |
| a document, such as the requirements or a test plan, changes with the tests | `references/relations.md` |
| you form tests for a tool and the project has none to follow | `references/example.md` |

## Form

Mostly a tool runs the tests, and their code is the procedure, in the framework, the folder and the style of the project.
Give it no headings, and no fields or comments for a person, a version, a schedule or its identifier.

| Part | Where it stands |
|---|---|
| Identification | names of file and suite: what is tested |
| Test cases | a function or its like for each; you should name it by the condition and the outcome expected |
| Preconditions | the start of the test case, or a fixture where several share them |
| Evaluation | the end of the test case |
| Wrap-up | the means of the framework that run after a failure too |

- You should keep preconditions, action and evaluation apart, in this order.
- You should write test cases that differ only in values as the same steps over a table.
- Leave visible in the test case each value its expected result depends on.
- For a person the procedure is a document: `references/by-hand.md`.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the procedure by the tasks of `verification`, or of the process that forms it; the rules below add how tests are written well.

- A rule of the project on tests stands above the rules of this skill.
- Reuse the suites, fixtures, helpers and test doubles there are; report, rather than copy, a pattern that breaks a rule of this skill.
- Take each expected result from the requirement, the design or the interface, never from the test item, unless the test is named as keeping its current behaviour.
- Write expected values out where the requirement gives them; a condition in a test, or the calculation of the test item repeated, hides a defect.
- Give each behaviour a test case of its own, with as many evaluations as it needs.
- Evaluate the whole result expected, not a sign of it, such as that a value is there or has changed.
- Evaluate nothing the requirement, the language or the platform leaves open, such as the order of an unordered collection or the wording of a library's message.
- Reach the test item through the interface its requirement describes, and through its internals only where that shows no result, reporting it.
- Use a test double only where the real thing keeps the test from being run, repeated or evaluated, or has an effect the test must not have, such as one that is slow, not deterministic or sends a message.
- Give each input that varies between runs and affects the result, such as the clock, the random seed or the locale, a known value, or evaluate what holds for every value.
- Have each test case set up the state it needs, and give the same result alone, in any order and in parallel.
- Have each restore what it changes, even where it fails.
- Let none change a resource another may use at the same time, such as a fixed port or a shared file.
- Wait for a result by its condition, with a time limit that holds in the slowest environment supported, never for a fixed time.
- Where a test shows that something does not happen, you should replace the clock rather than wait.
- Add to the test item no logic only its tests need, except a parameter or an interface that supplies an input or shows an output.
- See each new test case, and each with a change that can alter its result, fail in its evaluation for the defect it is to detect, and then pass on the test item restored.
- Get that failure on the test item before the change or with a small part changed, such as a condition, a value or a call; with the whole function gone a weak evaluation fails too.
- Tell the user how each new or changed test case was seen failing, or that it was not run.
- You may write tests before the test item can be run; where the project has chosen test-driven development, write each and see it fail before the code that makes it pass.

Where you change the procedure:

- Put what is new where the old stood, and take the old out.
- Correct names, values and helpers that no longer hold.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Where a test fails after a code change, settle by the requirement which is wrong; change an expected result only where the requirement changed or the test misread it, and tell the user.

Change tests kept with the code as the project changes its code, and any other baselined procedure by the transition Revise of `references/states.md`.

Where you judge a procedure made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a test may repeat a value it needs.
2. Take out what whoever runs or reads the tests cannot use: a person who has no part in it, a value no result depends on, how a test came about.
3. See that each requirement, design property and interface tested has a test case that would fail were it not met.
4. See that no expected result rests on what the test item does, unless the test is named as keeping it.
5. Hold each test case written or changed against Form, Work and the files read, the failure seen included.
6. See that the tests need nothing they do not name, such as a service started by hand.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the procedure; what the user has to know of that goes into the reply.
