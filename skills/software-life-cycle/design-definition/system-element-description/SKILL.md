---
name: system-element-description
description: Forms and keeps the system element description, the record of what a part of a larger system is and has to do, detailed enough to design, buy, build and check that part on its own - for a part that is not software of the project, such as a device, a computer, a cable, a bought service or work done by people -, what it holds, its states, how it is checked and changed, and an example. Use when such a part is specified for a purchase or a supplier, designed, reviewed, changed, replaced by another or retired; when it is in question what the rest of the system may rely on. Not for the design of software or a database, for how the whole system is divided, nor for ordering the part.
metadata:
  sdlc-refines: design-definition
  sdlc-level: work-product
---

# System element description

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `design-definition` for its work product, the system element description - "the description" below: what a part of the system that is not software of the project, such as a device, a bought service or the work of people, has to do, and what the rest may count on.

## Purpose

It takes the form the project keeps its design in, such as a page, a drawing with notes or the data sheet of the maker with what the project adds.
Whoever makes or buys the element finds in it what is needed, whoever builds a neighbour what holds at the connection, whoever checks or replaces it what it is held against.
It serves the outcomes characteristics defined, requirements allocated and interfaces defined.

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

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a few lines | the element with its identifier, and the system; version and state; what it does, and does not do though one might expect it; how it is obtained, the exact product where chosen |
| What it has to meet, a table | for each requirement: the value with its limits; what it comes from; how it is shown met, where possible before installation |
| What the others rely on, a table | for each connection, to a neighbour, people or the place: what passes, in which form and limits |
| When it fails, a table | how one sees it; what the element does; what the rest does |
| Upkeep | what wears or runs out: what is done, how often, by whom |
| Why this one | where somebody has weighed another: the reason, and what would lead to the other |

- For a part one can buy anywhere, a few lines with the data sheet are enough; do not copy it.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the description by the tasks of `design-definition`; the rules below add what it takes to write it well.
Where the element is software the project designs or a database, form the design of that instead; describe a library with the software that uses it.

- You should keep what the system needs apart from what the chosen product reaches, and let the others rely only on the need: the next product may just meet it.
- Give a limit instead of a bare figure, such as "at most 180 mm", with the condition it holds under, such as the load or the cold.
- Take a value of a bought element from a measurement or from what its maker guarantees, not from what the data sheet calls typical, and name the source with its day or edition.
- Say of a connection what belongs to which side, down to the plug, the cable and the screws.
- Record a connection in a single place both sides refer to; where the other side is still being designed, settle it with whoever designs it.
- Where the rest depends on it, say what the element does when it is switched on, when the power or the connection goes, and when the same order comes twice.
- Where people are the element, say what they do, when, with what and what they have to know, and what happens when nobody is there.
- Where it is a service, say what its provider may change or switch off, and how the project learns of it.
- Mark a value still assumed where it stands, with who settles it by when, where that is known.

Where you change a description not yet evaluated:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change one evaluated or reviewed by the transition Rework of `references/states.md`, and one baselined by Revise.
Name to the user the neighbours the change reaches.

Where you judge a description made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a failure may name the requirement it touches.
2. Take out what whoever makes, buys, checks or connects the element cannot use: a person who has no part in it, a value of the data sheet nobody holds to, a story of the past beyond the few words a rule needs as its reason.
3. Read it as somebody who does not know the system: from it alone they can make the element or choose another product for it, and show that it fits.
4. Hold each connection against the description of the other side, the longest answer against its wait included.
5. See that the element meets each requirement allocated to it, and contradicts neither the architecture nor an element described before.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the description; what the user has to know of that goes into the reply.
