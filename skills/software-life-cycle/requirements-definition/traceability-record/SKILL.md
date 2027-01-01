---
name: traceability-record
description: Forms and keeps the traceability record - which requirement comes from which need and is met by which design, code and test, and back -, such as a traceability matrix, the links between issues, changes and tests, or a report made from them, what it holds, its states, how it is checked, and an example. Use when requirements are linked to code or tests; when a traceability or coverage matrix is asked for, updated or audited; when it is asked what a changed requirement affects, which requirement has no test, or why a piece of code exists. Not for writing the requirements themselves, for tracing a fault through a running program, nor for how much code the tests run through.
metadata:
  sdlc-refines: requirements-definition
  sdlc-level: work-product
---

# Traceability record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `requirements-definition` for its work product, the traceability record - "the record" below: which requirement comes from where, what meets it and what shows that, and back; also called a traceability matrix.

## Purpose

It takes the form the project keeps its traces in, such as links in a tracker, a report made from references, or a table; a trace another work product holds stands there alone.
By it one sees that each need is met, that each thing made serves a need, and what a change touches.
It serves the outcome traceability established, of this process and of each process whose work products it links.

## Before the work

1. Where the rules of `requirements-definition` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, such as who keeps which part, or you review a record | `references/elements.md` |
| the work itself brings a record into use, changes an item that has traces, or keeps the record with a release or for good | `references/states.md` |
| a change in the record reaches another document, or a change elsewhere reaches the record | `references/relations.md` |
| you form a record and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a few lines | the product and the version the traces hold for; from what the record was made, when, and where a trace is changed; which requirements and kinds of items are traced, and which not |
| Gaps | each requirement, need or item that lacks a trace, or whose trace is in doubt since an end of it changed: what is missing; the reason or who decides on it, where that is known |
| Traces, a table | for each requirement: where it comes from, what meets it, what shows it met, with the result; where an item meets or shows only a part, which part |

- In a small project, references from changes and tests to the requirements can be the whole record.
- Where the items traced are no requirements, such as design elements to the architecture, give each a row too.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the record by the workflow of `requirements-definition`; the rules below add what it takes to write the record well.

- You should make the record from the references the project keeps, not by hand.
- Where the items hold none, enter the traces in the record, and propose where to write references; change the items only where asked.
- Enter a trace only once you have read both ends and seen that the lower serves the upper: matching names are not enough.
- Enter a test as showing a requirement only where it fails when the requirement is not met.
- Where a requirement holds several things, such as a limit and an exception, name the one no test shows.
- Trace to what can be found and judged by itself, such as a test case, not to a folder or a line number.
- Trace a requirement met by the whole, such as one on speed, to the decision and the measurement, not to each unit of code.
- Enter a result with the version it was got on, and mark one from before the last change of the test or of what it tests.
- Where code or a test serves no requirement, name it as a gap; write no requirement and no trace to fit it.
- You should enter a trace in the change that adds its item, and look at the traces of an item in the change that alters it.
- Before a requirement or what meets it is changed, follow its traces in each direction, search the items for what no trace names, name what has to be looked at, and say which of it the traces lack and which items hold none.
- Where a requirement is dropped, propose to remove what serves it alone, and give its number to no other.
- Answer a question, such as why a piece of code exists, from the traces, down to the change and its issue; say where none is found, and form no record.

Where you change the record:

- Change a trace where it is kept, and make the record anew from there.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Go by the transitions of `references/states.md` where an item with traces changes; leave the one kept with a release.

Where you judge a record made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a row may point to its gap.
2. Take out what its readers cannot use: a person who has no part in it, a count of the traces nobody asked for, a story of the past beyond the few words a rule needs as its reason.
3. Go down from each need and up from each item of the kinds traced: each arrives, or stands among the gaps.
4. See that each identifier leads to an item, in the version named.
5. Read both ends of some traces, the most critical requirements first.
6. See that no trace is in doubt in the record of a release, or that whoever approves it knows.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the record; what the user has to know of that goes into the reply.
