---
name: software-requirements-specification
description: Forms and keeps the software requirements specification, the record of the requirements the software meets - what it holds, its states from draft through baseline to retirement, how it is checked and changed, and a typical form of it. Use when an SRS, the product requirements or the interface requirements of software, or a software requirements document is written, structured, reviewed, baselined, revised or retired; when what it must contain or its state is in question. Not for working out a requirement itself, nor for the requirements of a larger system.
metadata:
  sdlc-refines: requirements-definition
  sdlc-level: work-product
---

# Software requirements specification

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `requirements-definition` for its work product, the software requirements specification - "the specification" below: what a piece of software has to do and how well, whether it is a system of its own or a part of a larger one.

## Purpose

By it whoever builds knows what is wanted, whoever tests knows when it is met, and those who agree to it know what they will get and what not.
It takes the form the project keeps its requirements in, such as a document, a file or records in the tracker.

## Before the work

1. Where the rules of `requirements-definition` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, read the file before going on.

| Condition | File |
|---|---|
| you form a specification and the project sets no form of its own | `references/form.md` |
| an agreement, a standard or the user asks for particular elements | `references/elements.md` |
| the work evaluates, agrees, baselines, revises or retires a specification, or changes one already evaluated | `references/states.md` |
| a change in the specification reaches another document, or a change elsewhere reaches the specification | `references/relations.md` |

## Work

Find what is required by the workflow of `requirements-definition`; the rules below tell how it is written down.

Where you form a specification:

1. List the requirements, each in a line, before you write any in full.
2. Join those that say the same of different things, and strike those `requirements-definition` has you delete.
3. Order the rest by what people do with the software, and write them.
4. Hold the text against the checks.

Rules for a requirement:

- Put a single demand into it: where half of it could be met, split it.
- Give a limit with its unit and what happens at and beyond it; for a time or a share, the load, the period and where it is measured.
- Replace words such as "fast", "support", "if possible" or "etc." by what they stand for.
- Where it has several conditions, give a table of the cases.
- Mark what is assumed, and say once who asked for the rest; name the source of a single requirement only where several people asked or the project traces it.
- Give its reason only where somebody would otherwise change it wrongly.
- Where a value is not settled, write a proposal in its place, marked as assumed, with who settles it; baseline no such requirement.
- Say how it is shown met where a plain test of the statement does not show it, such as by a trial with users or under a load.

Rules for the whole:

- State a rule, a limit and an assumption once, and point to its identifier from elsewhere.
- Put an assumption where its requirement stands, or into a list of assumptions, and not into both.
- Use a single word for a thing throughout, that of the users.
- Refer to the description of an interface by its version, and do not copy it.
- Do not make everything a must: ask what would be left out first.
- Do not take what existing software does for what is required: ask whether it is wanted.
- Keep the identifier of a requirement that changes, and never give that of a deleted requirement to another.

Change a specification evaluated or agreed by the transition Rework of `references/states.md`, and one baselined by Revise.

## Checks

1. See that no figure, priority or source stands there that nobody has given and that is not marked as assumed.
