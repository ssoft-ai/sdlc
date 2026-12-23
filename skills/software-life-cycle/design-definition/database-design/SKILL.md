---
name: database-design
description: Forms and keeps the database design, the record of how the data of a software product is stored - what is kept and how it hangs together, tables or collections, keys, rules, indexes, access, growth, retention, errors and the way from a version of the schema to the next -, what it holds, its states, how it is checked and changed, and an example. Use when a database, a schema, a data model or its documentation is designed, written, reviewed, changed or retired; when a table, a column, an index or a migration is planned. Not for writing the statements of a migration or a query, nor for the structure of the code.
metadata:
  sdlc-refines: design-definition
  sdlc-level: work-product
---

# Database design

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `design-definition` for its work product, the database design - "the description" below: what the data of a product mean, how they are stored, and what a change of that touches.

## Purpose

It takes the form the project keeps its designs in, such as a page beside the migrations or comments in the schema; what the schema shows is not written again.
Whoever writes a query finds in it what a row means and what the database rejects, whoever runs it how much comes and what may be lost, whoever changes it what must not be undone.
It serves the outcomes characteristics defined and artifacts developed.

## Before the work

1. Where the rules of `design-definition` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a description | `references/elements.md` |
| the work itself evaluates, reviews, baselines, revises or retires a description, or changes one already evaluated | `references/states.md` |
| a change in the description reaches another document, or a change elsewhere reaches the description | `references/relations.md` |
| you form a description and the project sets no form of its own | `references/example.md` |

## Form

Use these parts, unless the project sets another form.
For a change, give only what it touches; for a small database, a diagram and a few sentences.

| Part | Holds |
|---|---|
| Title, with a line | database, version and state; the database system; where the schema stands |
| What is kept, a table | for each table or collection: what a row stands for and hangs on, who writes it; fields only whose names mislead |
| Rules, a table | for each: what keeps it; what the caller gets when it is broken |
| Access and load, a table | for each program: its rights; its main queries, with what serves them; below it amount and growth, where known |
| Keeping and failures | what is deleted when; how much may be lost, where settled; what restores it; what a program does when the database fails |
| Changing it | who decides, where several use it; how it is created, and data brought to a new schema |
| Decisions | each choice somebody could undo without knowing better, and why; those costly to change marked |

- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the description by the tasks of `design-definition`; the rules below add what it takes to write the description well.

- Say in a sentence what a row stands for before you name its fields; where it takes an "or", look whether it is two tables.
- You should have the database keep a rule whose breach would damage the data; a check in the program fails when two store at once.
- Before you add a rule to data that are there, count the rows that break it, and say what becomes of them.
- Take no key from what the world can change, such as a mail address; have that kept unique beside it.
- Keep a fact in one place; where a copy is wanted, say who keeps it in step, or that it is the value of that day.
- Say of a time whether it is a moment or a local date, of an amount its currency, and what an empty field means.
- Name for each index the query it serves, and look for the query that grows slower with the data.
- Where the database has accounts, give each program one with no more rights than it needs, and none the right to change the schema.
- Change a schema in use in steps the running release survives: add the new; have every program write both; then fill and check it for every row; switch the readers; stop writing the old; remove that a release later.
- Before a field goes or changes, look for readers outside the program too, such as reports and exports.
- Take the design of a database in use from its schema, not an older document.
- Name to the user, before it is accepted, each choice costly to change once data are stored, such as a key, a type or how the data are split.
- You should name a thing as the product and the code name it.

Where you change a description not yet evaluated:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change one evaluated or reviewed by the transition Rework of `references/states.md`, and one baselined by Revise.

Where you judge a description made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a decision may name the rule it explains.
2. Take out what whoever builds, runs or changes the software cannot use: a person who has no part in it, a type the schema shows, a story of the past beyond the few words a rule needs as its reason.
3. Hold the description against the schema of the same version: nothing contradicts it.
4. See that each query and change the requirements call for can be answered from what is kept.
5. Play each change of the schema through with the data that are there: no row is left without a place.
6. You should try the rules and the change on a copy of the database, where there is one.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the description; what the user has to know of that goes into the reply.
