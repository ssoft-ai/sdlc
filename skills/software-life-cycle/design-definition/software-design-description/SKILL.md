---
name: software-design-description
description: Forms and keeps the software design description, the record of the design a software item is coded from - its structure down to the units, its interfaces, data, flow of execution and design decisions -, what it holds, its states from draft through baseline to retirement, how it is checked and changed, and a typical form of it. Use when an SDD, or a detailed or low-level design document of a software item or a component, is written, structured, reviewed, baselined, revised or retired; when what it must contain or its state is in question. Not for working out the design decisions themselves.
metadata:
  sdlc-refines: design-definition
  sdlc-level: work-product
---

# Software design description

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `design-definition` for its work product, the software design description - "the description" below: the design a software item is coded from, from the decisions that hold for the whole of it down to its units.

## Purpose

It takes the form the project keeps its designs in, such as a document, a set of models and diagrams or files beside the code.
Whoever writes a unit finds in it what the others count on, whoever reviews it what was chosen at what cost, whoever changes or reuses the software what must not be undone.
It serves the outcomes characteristics defined, requirements allocated, interfaces defined, artifacts developed and traceability established.

## Before the work

1. Where the rules of `design-definition` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, such as a list of what is reused, or you review a description | `references/elements.md` |
| the work itself evaluates, reviews, baselines, revises or retires a description, or changes one already evaluated | `references/states.md` |
| a change in the description reaches another document, or a change elsewhere reaches the description | `references/relations.md` |
| you form a description and the project sets no form of its own | `references/example.md` |

## Form

Use these parts, unless the project sets another form; leave out one the software has nothing for.
Where a change is designed alone, give only what it touches.

| Part | Holds |
|---|---|
| Title, with a few lines | the software item; version and state; what it is built to, by reference; what it does for whom; the load, where set |
| Decisions | each choice somebody could undo without knowing better: why, what it costs, and what was rejected where somebody weighed it |
| Units, a table | for each: what it alone answers for, whom it calls, the requirements it meets; below it the main runs, in steps or a picture |
| Calls, a table | for each from outside, to a neighbour, or between units that could misunderstand each other: what it takes and gives |
| Data | for each structure kept or passed on: the fields with format, limits and meaning |
| When something fails, a table | for each failure: what the caller gets, what state is left, who tries again |

- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the description by the tasks of `design-definition`; the rules below add what it takes to write the description well.

- Go into a unit until two programmers would make it behave alike at its edges and fit the others; leave the rest to the code.
- Where the code, a schema or an interface description already holds a detail, refer to it and give only what it does not show, such as why or in which order.
- Settle for everything two can change at once where the clash is decided; a check before the write does so only under a lock.
- Where a step changes two places, such as a table and a queue, say what holds when it stops between them.
- Give each call to a neighbour a time limit that fits into that of its caller, and say what a second identical call does.
- Say of a field what could be read in two ways, such as the time zone, the unit, a bound, an empty value.
- Say which unit checks input from outside, and which the right to do what is asked; write no key or password into the text.
- Where stored data or a call in use changes, say how what is stored is carried over, and how old and new run side by side until then.
- Where only the code exists, take the design from it, and ask for a reason nobody has recorded.
- Where the code departs from the description, name that to the user.
- Where a requirement or the architecture cannot be met, name it to the user before you design around it.
- You may show a unit by a prototype, a diagram or pseudocode where words would be longer.

Where you change a description not yet evaluated:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change one evaluated or reviewed by the transition Rework of `references/states.md`, and one baselined by Revise.
Name to the user the code, the tests and the neighbours the change reaches.

Where you judge a description made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a decision may name the limit it rests on.
2. Take out what whoever builds or changes the software cannot use: a person who has no part in it, a signature or a list the code already holds, a story of the past beyond the few words a rule needs as its reason.
3. Take each unit in turn: it can be coded, compiled and tested from the description and what it refers to, without a question.
4. Play the main run through with two callers at once, and with a stop after each step: the description says what comes of it.
5. See that each requirement of the item has a unit that meets it, and each unit a requirement or a decision it is there for.
6. See that a unit, a call and a field are called the same wherever they stand.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the description; what the user has to know of that goes into the reply.
