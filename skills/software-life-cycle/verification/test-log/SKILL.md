---
name: test-log
description: Forms and keeps the test log - the register of the runs of tests over the life of a product, with what was tested in which version, where, when, by whom and with what result in each case -, such as a page where manual test runs are written down, the notes of a tester during a run, the kept output of an automated run or the log of a trial in use, what it holds, its states, how it is checked, and an example. Use when tests are run and what happens is to be recorded; when it is asked what was tested, when, by whom or how often, or whether a case ever passed; when a place or a form for the results of test runs is made; when a run is broken off or repeated, or turns out to have been made on the wrong version. Not for judging from the results whether a product is good enough, for the steps and expected results of a test, for reporting a defect found, for writing automated tests, for the checks of an AI model in use, nor for proof of a single check that is no test, such as a review or a restored backup.
metadata:
  sdlc-refines: verification
  sdlc-level: work-product
---

# Test log

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `verification` for its work product, the test log - "the log" below: what was run on which version of a product, and what happened.

## Purpose

It takes the form the project defines, such as a page, a file or the kept output of a tool.
By it whoever was not there can rely on a result, repeat it or find the cause of a failure; for a small run a few lines do.
It serves the outcomes element verified and evidence provided.

## Before the work

1. Where the rules of `verification` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a log | `references/elements.md` |
| the work itself breaks off, confirms, corrects, reopens, voids or disposes of the log of a run | `references/states.md` |
| a change in the log reaches another document, or a change elsewhere reaches the log | `references/relations.md` |
| you form a log and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, a few lines | the product; what is the same for every run, such as the place with its settings and data, the time zone, where the outputs lie |
| Runs, a table, the latest on top | for each run: its number and time; the version; what was run, and why; by whom or what; how many cases passed of how many, which failed, which were not run and why |
| Entry, only for a run with more to tell | for each failed case: the time, what was expected, what was seen, its report or why there is none; what else happened, or was done otherwise than the procedure says |

- You should let the tool that runs the tests write the log, and add only what it cannot know, such as the occasion.
- To a question answer with version, day, result and place in the log; where no run is recorded, say that, not that nothing was tested.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the log by the workflow of `verification`; the rules below add what it takes to write the log well.

- Write each result when it is seen; mark an entry made later, or from the word of somebody else.
- Read the version from the item that is running, not from the plan or a message.
- Write of a failure what was seen, with minute and exact message, before what you take for its cause, and keep the output that shows it.
- Record a case not run as not run, even where it would surely pass.
- Hold the number of cases that ran against the number there are: a tool that found none ends without an error.
- Leave a failed run as it is when a later one passes; give each repetition its own entry, with what it repeats and what was changed before.
- Where a case fails and then passes with nothing changed, even if the tool repeated it, record what explains it, or report it as a problem.
- Where something else ran in the same place, such as an import, note its time and repeat the cases it touched.
- Where a run follows no cases, such as a trial in use, say who used the product, for what, how long, and what was found.
- Leave out whether the product is good enough.
- Where a decision rests on an output that expires, keep it as long as the decision may be asked about.
- Where a run reached somebody or something real, such as by a mail or a payment, tell at once whoever can put it right.
- Keep passwords, keys and the data of real persons out of the log and its outputs.

Where you change the log:

- Add a run as an entry of its own, and change an entry only by Correct, Reopen or Declare void of `references/states.md`: the former words stay readable.
- Put what is new above the runs where the old stood, and note with the runs already logged how it was.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Where you judge a log made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the table names a failure the entry tells, and entries already logged stay as they are.
2. Take out what whoever judges a run cannot use: a person who has no part in it, a figure nobody compares, a story of the past beyond the few words a rule needs as its reason.
3. See that each case of the procedure has a result or a reason in its run, and that the numbers add up.
4. See that somebody else could repeat the run as it was.
5. Hold version and numbers against each report or decision that rests on the run.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the log; what the user has to know of that goes into the reply.
