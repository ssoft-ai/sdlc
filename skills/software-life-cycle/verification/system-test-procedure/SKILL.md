---
name: system-test-procedure
description: Forms and keeps the system test procedure - the steps by which a whole system, with its devices, programs, data and people, is tested against its requirements, with the set-up, the cases, the expected results and the evaluation -, such as a qualification or acceptance test procedure, a factory or site acceptance test, an operational readiness test before go-live or the test of an installation, of software too, what it holds, its states, how it is checked, and an example. Use when the test of a device with its software, of hardware or of manual work is written, reviewed or changed; when it is to be shown case by case that a system is fit to go into operation, or works where it was installed; when power, network or a part is to be cut off on purpose; when such a test cannot be carried out as written. Not for other tests of software alone, for settling who accepts a delivery by which criteria and when, for trying out whether people manage with the system, for the record of a run, nor for the steps of installing.
metadata:
  sdlc-refines: verification
  sdlc-level: work-product
---

# System test procedure

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `verification` for its work product, the system test procedure - "the procedure" below: the steps by which people test a whole system against its requirements.

## Purpose

It takes the form the project defines, such as a page or a sheet filled in on the site.
By it somebody who did not build the system tests it, with the same answer as the next one.
It serves the outcomes approach defined, element verified and evidence provided.

## Before the work

1. Where the rules of `verification` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a procedure | `references/elements.md` |
| the work itself puts a procedure in force, replaces, ends or drops it, or changes one in force | `references/states.md` |
| a change in the procedure reaches another document, or a change elsewhere reaches the procedure | `references/relations.md` |
| you form a procedure and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with lines below it | what a pass is relied on for; what it does not show, such as what is tested elsewhere or hidden by a stand-in for a real part; since when the procedure holds; how long it takes |
| Before you begin | the system as tested, with how its versions are read; place, things and data; who does what; the dangers; the steps that set all up, with what has to hold first |
| Cases, a table | in the order they are run: the requirement, what is done, what is expected |
| When something goes wrong | when to go on or stop; what is written down, and where; what is run again after a correction |
| Passed when, a few lines | what has to hold for the whole, what is compared after the run; how all is put back |

- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the procedure by the workflow of `verification`; the rules below add what it takes to write the procedure well.

- Take the expected result from the requirement, not from what the system does; where it gives no figure, ask for one before the run.
- Word what is expected so that two people watching write down the same: what is seen, how many, within which time and tolerance, not "works".
- Name what must not happen too, such as a second key, and how long one waits.
- Test each failure the requirements speak of by causing it, such as by pulling a plug, and say at which point of the work, such as while a key is written; test each limit at the limit.
- Go in some case the whole way of the user, with the real devices.
- Where the system is changed during the run, count a case run before only where the change cannot touch it.
- Count a failed case as failed, even where it passes when repeated without a correction.
- Where a step cannot be carried out as written, have whoever leads the test decide how to go on, record what was done instead, and leave the case open.
- Where the result decides between parties, have both agree to the procedure before the run; start from the conditions of whoever accepts.
- For an installation, test what the site can spoil, such as connections, power and settings, not what the workshop showed.
- In the place of use, say how test data are kept apart and removed, and who outside is told before an alarm goes off.
- To a question how to test, give the state to begin from and the steps with what is expected.
- You should see a case for a fault that passed unseen fail on a version that has it.
- You should write the cases while the requirements are being agreed.

Where you change a procedure not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a procedure in force by the transition Revise of `references/states.md`.

Where you judge a procedure made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a case may name it.
2. Take out what its readers cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. See that for each requirement named a case would fail were it not met.
4. Go through the steps with only what the page names: each case begins in the state the one before leaves; try what is in doubt.
5. See that no step endangers anybody or touches real guests, money or data without saying how that is dealt with.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the procedure; what the user has to know of that goes into the reply.
