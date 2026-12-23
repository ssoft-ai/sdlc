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
A part of the system is a program, a device, a service or people who carry out steps of its work.

## Purpose

It takes the form the project describes its architecture in, such as a document or pages beside the code.
A newcomer finds with it where a change belongs, whoever builds a part what the others expect of it, and whoever runs the system what a failure means.
It serves the outcomes concerns addressed, viewpoints developed, context defined, views developed, concepts allocated, elements defined, aligned with the requirements, traceability developed and baseline achieved.

## Before the work

1. Where the rules of `architecture-definition` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, such as the mapping of the requirements to the parts, or you review a description | `references/elements.md` |
| the work itself approves, issues, replaces or ends a description, or changes one already baselined | `references/states.md` |
| a change in the description reaches another document, or a change elsewhere reaches the description | `references/relations.md` |
| you form a description and the project sets no form of its own | `references/example.md` |

## Form

Use these parts, unless the project sets another form; leave out one its readers have no question for.
Where only a part is asked for, such as a diagram, form that part alone.

| Part | Holds |
|---|---|
| Title | the system, and the version of the description with its state |
| What it is for | who uses it for what, and the systems it works with, in a few sentences or a picture |
| The parts, a single table | for each part what it alone answers for, whom it calls, with where the call is described, where it runs |
| A use, step by step | the one or two uses that touch most parts |
| When something fails, a single table | for each part and neighbour that can fail: what the users notice, how long they can do without it, what is lost after that, how it comes back |
| Reasons | what the system must keep to, such as a requirement or a platform prescribed; each choice costly to change: why, what was rejected, and what would open it again |
| Not settled | what is known to be weak, open or other than promised |

- What a failure does stands in the table of failures alone, and why something is so under the reasons alone; elsewhere it is only named.
- Say in a picture how things hang together, and in words what in it matters.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the description by the tasks of `architecture-definition`; the rules below add what it takes to write the description well.

- You should begin with the whole and what lies around it, and go into a part only after that.
- You should give the description the extent the system needs: a small one takes a picture and a page.
- Leave to the design of a part what no other part relies on.
- Where the system exists, take it from what shows it as it runs, such as its configuration, its code or those who run it, not from an older page, however well it is written.
- Where the system departs from a rule or a decision, name both, and ask who decides which of them changes.
- Give what is proposed as proposed, and mark what does not exist yet: a remedy nobody has decided on is no part of the system.
- Where nobody knows how something behaves or why it is so, say so in a few words, and make nothing up.
- Explain nothing the reader knows from their trade, and write no principle that would hold for any system.
- Write no key and no password into it.

Where you change a description not yet baselined:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, every promise and every limit included; correct it, and name to the user each promise the system no longer keeps.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a baselined description by the transition Revise of `references/states.md`.

Where you judge a description made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name what matters most.
2. Take out what its readers cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Take a likely change, and see whether the description tells which parts it touches.
4. Where the system exists, hold the parts and their connections against its code and its configuration.
5. See that each question of a reader is answered, and that a part, a connection and a name are the same wherever they stand.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the description; what the user has to know of that goes into the reply.
