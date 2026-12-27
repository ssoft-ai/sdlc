---
name: system-requirements-specification
description: Forms and keeps the system requirements specification, the record of the requirements of a system of which software is only a part, such as a device, a terminal or software from several suppliers with the equipment and the people that make it work - what it holds, its states, how it is checked and changed, and an example. Use when the requirements of such a system are written down, structured, reviewed, baselined, revised or retired, as a SyRS, a system specification, product requirements, interface requirements or a technical specification; when it is in question what belongs to the whole system and what to its software. Not for the requirements of software that is the whole product or of a software part, nor for how the system is divided into parts.
metadata:
  sdlc-refines: requirements-definition
  sdlc-level: work-product
---

# System requirements specification

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `requirements-definition` for its work product, the system requirements specification - "the specification" below: what a system of equipment, software and people has to do as a whole, and how well.
Where the software product is the system, form its software requirements specification instead.

## Purpose

It takes the form the project keeps its requirements in, such as a document or records in the tracker; interface requirements kept apart are this work product for their scope.
By it those who design, build, buy and check the parts work to the same picture of the whole, and those who agree to it know what they will get.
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
| Title, with a line below it | the system; version and state; where the links to needs, parts and tests are kept |
| Opening, a few lines | what it does for whom; which requirements decide whether it is good enough; what it will not do |
| What belongs to it | its equipment, programs and people; in a table each neighbour outside it: what passes between them, who sets how |
| Requirements, tables by what people do with it and where it stands | for each: its identifier; what the whole does or withstands, when, how well; its priority, where settled; where it comes from; how it is shown met. People, surroundings, failures, safety, protection and upkeep are rows too |
| What it rests on | each assumption, and what changes where it does not hold |

- Give a reason only where somebody would otherwise change the requirement wrongly.
- Where only some requirements are asked for, give their rows alone.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the specification by the workflow of `requirements-definition`; the rules below add what it takes to write the specification well.

- Say what the whole does, whatever part does it; leave what follows only from the division into parts to the architecture.
- Give a time for the whole way, from what somebody does to what they get, and how many of the cases keep it, not split among the parts.
- Put a single demand into a row, with its unit, its limits and the conditions under which it holds, such as the load, the cold or a wet housing.
- Where a part is prescribed, ask what binds it, such as a contract; if nothing does, write what it has to achieve.
- Say what people have to do for the system, beside which other work and with what training.
- Go through its life, such as transport, setting up, filling, cleaning, repair and disposal, and write a row for what matters.
- Ask of each part and each neighbour what still works when it fails, who notices, and how it comes back.
- For a harm, say what must not happen and what the system does instead, misuse and an open housing included.
- Name with each requirement how, where and in which conditions it is shown; a certificate shows only what it was issued for.
- Where a value is not settled, leave it open in the row with who settles it, and offer a proposal apart; baseline no such row.
- Where requirements pull against each other, such as size against reach, tell the user before anybody builds.
- Do not make everything a must: ask what would be left out first.

Where you change a specification:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

One evaluated or agreed changes by the transition Rework of `references/states.md`, and one baselined by Revise.
Keep the identifier of a requirement that changes, and never give that of one taken out to another.
Name to the user the parts, the interfaces and the tests linked to what has changed.

Where you judge a specification made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name an identifier.
2. Take out what whoever designs, buys, checks or agrees to the system cannot use: a person who has no part in it, the way a part is built where nothing binds it, a story of the past beyond the few words a rule needs as its reason.
3. Play the main use through, once with a failure: each step is done by the system, a person or a neighbour named, and has its requirement.
4. See that two people would agree whether each requirement is met, and that none repeats or contradicts another.
5. See that no figure, priority or source stands there that nobody has given.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the specification; what the user has to know of that goes into the reply.
