---
name: corrective-action-register
description: Forms and keeps the corrective action register - the list of what is done so that problems are solved and do not come back, and so that problems one sees coming do not happen, each action with its cause, its owner, its dates, its state and the look whether it helped -, such as a CAPA log, the action items of a post-mortem or an audit, or a list of preventive actions, what it holds, its states, how it is checked, and an example. Use when the actions against a problem, such as those that follow from an incident, an audit or a review, are written down, assigned, chased or closed; when someone asks which actions are open or overdue, who has them, or whether a measure taken has worked; when the same problem keeps coming back. Not for reporting the problem itself, for the tasks of building a product, for the risks a project watches, nor for changes of the way of working, such as those a retrospective agrees on.
metadata:
  sdlc-refines: quality-assurance
  sdlc-level: work-product
---

# Corrective action register

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `quality-assurance` for its work product, the corrective action register - "the register" below: the actions against problems that have happened or may happen, until one knows that they have helped.

## Purpose

It takes the form the project keeps such lists in, such as a page, a label in the tracker or the actions held in the problem reports, with a view of them all; preventive actions stand in it too.
An owner sees in it what to do by when, whoever decides what is stuck, whoever sorts new problems a known cause, an auditor what became of a finding.
It serves the outcomes evaluations performed and results provided.

## Before the work

1. Where the rules of `quality-assurance` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a register | `references/elements.md` |
| the work itself enters an action, or changes the state or the day of one | `references/states.md` |
| a change in the register reaches another document, or a change elsewhere reaches the register | `references/relations.md` |
| you form a register and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form; in a tracker, each table is a view.

| Part | Holds |
|---|---|
| Title | what the register covers, and the day it was last gone through |
| Not finished, a table | for each action: its number; the problem by its reference, with its cause; what will exist once it is done; who, by when; by what one sees that it helps; its state, with what shows it and what has to be decided, by whom |
| Finished, a table | for each action seen to help or dropped: its number, the problem, the action, what the look found or why it was dropped, on which day |

- Put first the actions that need a decision, and name them to the user in the reply; give them no list of their own.
- Give the state in a sentence: what shows it, and nothing the other columns tell.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the register by the tasks of `quality-assurance`; the rules below add what it takes to write the register well.

- Enter what keeps a problem from coming back; a repair followed in its problem report needs no entry.
- Before you enter an action, look for one against the same cause, finished or not; reopen a closed one that has not helped.
- Where the cause given is somebody's slip, ask what let it through; where the cause is not known, say so, and what the action achieves all the same.
- You should prefer an action that makes the mistake impossible or shows it at once to one that asks people to be careful.
- Word an action by what exists once it is done, not as "improve" or "pay attention".
- Name a single person as the owner, marked as proposed until they have agreed.
- Set the day by how soon the harm can come again; where it is likely to come before that, enter what keeps it off until then as an action of its own.
- Settle with the action a look that could also show that it does not help: where the problem came seldom, provoke it where that harms nobody, as a quiet month shows nothing.
- When you settle a look, you should have somebody other than the owner take it.
- Close an action when the look settled for it has shown that it helps, not when it was carried out; ask for no further proof.
- Name each action past its day to whoever decides on the work, and move no day in silence.
- You should ask where else the same cause may lie, and enter an action there.
- You should enter no action nobody will carry out; tell whoever decides that its cause stays.

Where you change the register:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Keep the former day of an action moved and what a look has found.
Change a state or a day only by the transitions of `references/states.md`.

Where you judge a register made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; what is to be settled may name a day.
2. Take out what its readers cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. See for each action that, once it is done, its cause is gone or noticed in time, the problem repaired, or the harm kept off until another is done.
4. Look through the latest incident reports, audits, reviews and risks for an action missing, and for a problem with the cause of a closed one.
5. Hold each state against what shows it, such as the change, and each day against today.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the register; what the user has to know of that goes into the reply.
