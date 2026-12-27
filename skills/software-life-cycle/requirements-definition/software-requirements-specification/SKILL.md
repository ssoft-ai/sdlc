---
name: software-requirements-specification
description: Forms and keeps the software requirements specification, the record of the requirements the software meets - what it holds, its states from draft through baseline to retirement, how it is checked and changed, and a typical form of it. Use when an SRS, the product requirements or the interface requirements of software, or a software requirements document is written, structured, reviewed, baselined, revised or retired; when what it must contain or its state is in question. Not for working out a requirement itself, nor for the requirements of a larger system.
metadata:
  sdlc-refines: requirements-definition
  sdlc-level: work-product
---

# Software requirements specification

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `requirements-definition` for its work product, the software requirements specification - "the specification" below: what a piece of software has to do and how well, whether it is a system of its own or an element of a larger one.

## Purpose

It takes the form the project keeps its requirements in, such as a document, a file or records in the tracker; the product requirements of software that is the system are this work product, and so are its interface requirements where they are kept apart, for their scope.
By it whoever builds knows what is wanted, whoever tests when it is met, and those who agree to it what they will get and what not.
It serves the outcomes system described, requirements defined, requirements analysed and traceability established.

## Before the work

1. Where the rules of `requirements-definition` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a specification | `references/elements.md` |
| the work itself evaluates, agrees, baselines, revises or retires a specification, or changes one already evaluated | `references/states.md` |
| a change in the specification reaches another document, or a change elsewhere reaches the specification | `references/relations.md` |
| you form a specification and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title and line | the software covered, and the system it belongs to where that is larger; version and state; where the links to design and tests are kept |
| Opening, a few lines | who uses it for what; where settled, which requirements decide whether it is good enough, and what it will not do |
| Requirements, tables by what people do with it and what it runs on | for each: its identifier; what happens, when, how well; its priority, where settled; where it comes from; how it is shown met. Failures, data, security, speed, platform, delivery and upkeep are rows too |
| Other systems | for each: which side leads, what is exchanged, where that is described |
| What it rests on | each assumption, and what changes where it does not hold |

- Where somebody would otherwise change the requirement wrongly, give its reason in the row; keep any other apart.
- Where only some requirements are asked for, give their rows alone.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the specification by the tasks of `requirements-definition`; the rules below add what it takes to write the specification well.

- Say what somebody outside the software can see: who does what, or what happens when, and what comes of it.
- Put a single demand into a row: where half of it could be met, split it.
- Give a limit with its unit, what happens at and beyond it, and for a time or a share the load, the period and where it is measured.
- Replace words such as "fast", "support", "if possible" or "etc." by what they stand for.
- Ask for each function what happens when the input is wrong, two do it at once, a neighbour does not answer or it breaks off halfway; make a row of each answer that matters.
- Where a value is not settled, leave it open in the row with who settles it, if known, and offer a proposal apart; baseline no such row.
- Where a rule has several conditions, add an example or a table of the cases.
- Use a single word for a thing throughout, that of the users, and explain it where they differ on it.
- Where the software exists already, do not take what it does for what is required: ask whether it is wanted.
- You should look through a quality model, such as reliability, security, usability and maintainability, for what nobody has named, and write a row only for what matters here.
- Name the way to show a requirement met so that it would fail where the requirement is missed.
- Refer to the description of an interface by its version, and do not copy it.
- Do not make everything a must: ask what would be left out first.

Where you change a specification still in draft:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change one evaluated or agreed by the transition Rework of `references/states.md`, and one baselined by Revise.
Keep the identifier of a requirement that changes, and never give that of one taken out to another.
Name to the user the parts of the design, the tests and the documents linked to what has changed.

Where you judge a specification made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name an identifier.
2. Take out what whoever builds, tests or agrees to the software cannot use: a person who has no part in it, the way it is built where nothing binds it, a story of the past beyond the few words a rule needs as its reason.
3. See for each requirement that two people would agree on whether it is met.
4. See that no requirement repeats or contradicts another, and that each need it comes from is met.
5. Play the main use through, with a failure in the middle: each step has its requirement.
6. See that no figure, priority or source stands there that nobody has given.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the specification; what the user has to know of that goes into the reply.
