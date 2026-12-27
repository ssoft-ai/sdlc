---
name: interface-description
description: Forms and keeps the interface description, the record each side of an interface builds and works by - what passes between programs, devices, teams or people, in which form and order, what happens on an error, and how the interface may change -, what it holds, its states, how it is checked and changed, and an example. Use when an API, a protocol, an event, a file exchanged or a connection between parts is specified, documented, reviewed, versioned, changed or ended; when an OpenAPI or a similar definition is written; when the sides disagree about what was agreed. Not for how a side is built inside, nor for a guide that teaches the use of an API.
metadata:
  sdlc-refines: design-definition
  sdlc-level: work-product
---

# Interface description

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `design-definition` for its work product, the interface description - "the description" below: what the sides of an interface may rely on.

## Purpose

It takes the form the interface calls for, such as a definition a tool can read, comments at declarations, a page, a drawing or a list of the steps between two teams.
Where the sides are built and changed together, such as two modules of a program, the design of their part describes the interface instead.
Whoever builds, tries or changes a side sees by it what comes, what to send, what to do when it fails, and what may change.
It serves the outcome interfaces defined.

## Before the work

1. Where the rules of `design-definition` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a description | `references/elements.md` |
| the work itself evaluates, reviews, baselines, replaces or retires a description, or changes one already baselined | `references/states.md` |
| a change in the description reaches another document, or a change elsewhere reaches the description | `references/relations.md` |
| you form a description and the project sets no form of its own | `references/example.md` |

## Form

Use only these parts, unless the project or a tool sets another form.

| Part | Holds |
|---|---|
| Title and opening | the interface, its version and state; what it is for, and what not; who provides and who uses it, with whom to ask; who agreed, once they have; where the definition for tools lies |
| What passes, a table | each call, message, file or thing: its direction, what brings it about, what it holds; how much and how often, where limited |
| What to know about it | what a name or a type does not show, such as a unit, an order, the sense of a missing value |
| When something goes wrong, a table | how each error shows; what the other side does |
| Who may use it, where not everybody may | how a side shows who it is; what must not be recorded |
| How it changes | what may change without notice; where settled, how the rest is told and how long a former version stays; what is new, who has to act |

- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the description by the tasks of `design-definition`; the rules below add what it takes to write the description well.

- Settle the description with each side that can be asked before one builds on it; where a side cannot be asked, such as the users of a public interface, count all it promises as relied on.
- Take the description of an interface in use from what passes in fact; name to the user where that differs from what was agreed, and change the text to match only on a decision.
- Describe what the other side sees, not how it comes about.
- Where a definition for tools exists, write beside it only what it cannot say, and say which of them holds where they differ.
- Say for a time its zone, for an amount its unit, and tell a missing value from an empty one and from zero.
- Say for a call that changes something whether it may be sent again when no answer came, and how a repetition is told from a new one.
- Say with an error whether trying again helps, and after how long.
- For a list, say in which order it comes, how one gets the rest, and what happens to what changes meanwhile.
- You should give an example for each thing that passes, an error included, with made-up data.
- Say that a side has to pass over what it does not know, where fields or values may be added.
- Before a change, find who relies on what changes; you should add beside the old rather than alter it.
- Say at the end how a side can try its work without the other, where they are built apart.
- Keep it in a single place each side refers to.
- You should keep it to what the interface needs, such as the declaration with its comments for a call within a repository; for a part, write only the parts of the form it touches.

Where you change a description not yet baselined:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a baselined description by the transition Revise of `references/states.md`.

Where you judge a description made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name the version.
2. Take out what either side cannot use: a person who has no part in it, the inside of the other side, a story of the past beyond the few words a rule needs as its reason.
3. Build a side in thought, or a small one in fact, by the text alone, a failure and a repetition included: nothing has to be asked.
4. Try each example against the definition, and against the running interface where there is one.
5. For a change, see whether a side built to the former version still works, and that the text says so.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the description; what the user has to know of that goes into the reply.
