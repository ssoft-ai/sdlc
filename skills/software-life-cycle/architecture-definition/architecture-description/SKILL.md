---
name: architecture-description
description: Forms and keeps the architecture description, the record of the architecture of a system or of its software - its parts and what each answers for, how they work together, what lies outside, the principles and decisions behind it and the views that show it -, what it holds, its states, how it is checked and changed, and an example. Use when an architecture document, a high-level design or a system design is written, reviewed, updated, split or retired; when a diagram of the parts of the software is drawn or found out of date; when someone new has to understand how a system is built. Not for working out or comparing the solutions, nor for the design inside a part.
metadata:
  sdlc-refines: architecture-definition
  sdlc-level: work-product
---

# Architecture description

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `architecture-definition` for its work product, the architecture description - "the description" below: how a system is put together, how its parts hang on each other, and why.
A part of the system is a program, a module, a device, a service or people who carry out steps of its work.

## Purpose

A newcomer finds with it where a change belongs, whoever builds a part what the others expect of it, and whoever runs the system what a failure means.
It takes the form the project describes its architecture in, such as a document or pages beside the code.

## Before the work

1. Where the rules of `architecture-definition` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, read the file before going on.

| Condition | File |
|---|---|
| you form a description and the project sets no form of its own | `references/form.md` |
| an agreement, a standard or the user asks for particular elements, such as the mapping of the requirements to the parts | `references/elements.md` |
| the work approves, issues, replaces or ends a description, or changes one already baselined | `references/states.md` |
| a change in the description reaches another document, or a change elsewhere reaches the description | `references/relations.md` |

## Work

Find the division by the workflow of `architecture-definition`; the rules below tell how it is written down.

- Begin with the whole and what lies around it, and go into a part only after that.
- Give for each part what it alone answers for, what it offers, whom it calls, and the requirements it carries by their identifiers.
- Show in a picture how things hang together, and say in words what in it matters.
- Take a use that touches most parts through them, step by step, the step included at which it is refused or fails.
- Give the reason of what somebody would otherwise change wrongly; where a decision record holds it, point there.
- Leave to the design of a part what no other part relies on.
- Where the system exists, take it from what shows it as it runs, such as its configuration and its code, not from an older page.
- Where the system departs from a rule or a decision, name both, and ask who decides which of them changes.
- Mark what does not exist yet, and what nobody knows; make nothing up.
- Explain nothing the reader knows from their trade, and write no principle that would hold for any system.
- Write no key and no password into it.

Where you change a description not yet baselined:

- Go through the whole text for what no longer holds because of it, every promise and every limit included; correct it, and name to the user each promise the system no longer keeps.

Change a baselined description by the transition Revise of `references/states.md`.

## Checks

1. Take a likely change: the description tells which parts it touches and which it does not.
2. Take a rule that must never be broken: the description tells which part sees to it.
3. Where the system exists, hold the parts and their connections against its code and its configuration.
4. See that a part, a connection and a name are the same wherever they stand.
