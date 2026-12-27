---
name: product-release-information
description: Forms and keeps the product release information - what a release changes for those who use, operate or build on the product, kept such as in a changelog, release notes or an upgrade guide -, what it holds, its states from draft through publication, how it is checked, and a typical form of it. Use when a changelog or release notes are written, extended, checked or corrected; when a change is to be entered for the next release; when users are told what a release brings, breaks or asks of them, how to upgrade, or which problems it has. Not for deciding on the version number or the release, for the plan of a release, nor for the history of commits.
metadata:
  sdlc-refines: configuration-management
  sdlc-level: work-product
---

# Product release information

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `configuration-management` for its work product, the product release information - "the information" below: what a release changes for those who use, operate or build on the product.

## Purpose

It takes the form the project tells of its releases in, such as a changelog, the notes of a release on the hosting platform, an upgrade guide or a letter to the acquirer.
A reader looks for whether the release concerns them, what stops working, what they have to do before and after, and whether what troubled them is gone.
It serves the outcome status maintained.

## Before the work

1. Where the rules of `configuration-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review such information | `references/elements.md` |
| the work itself publishes, corrects, withdraws or drops the information of a release, or changes some already published | `references/states.md` |
| a change in the information reaches another document, or a change elsewhere reaches the information | `references/relations.md` |
| you form such information and the project sets no form of its own | `references/example.md` |

## Form

Fill in the form the project sets, such as its changelog. Elsewhere use these parts and no others, the newest release first.

| Part | Holds |
|---|---|
| Not released yet, in a changelog | the parts below, for the next release |
| Heading | the product, the version, its date; its kind, such as a trial release, where the version does not show it |
| Breaking | for each change that stops something or makes a reader act: what stops, whom it concerns, what to do instead |
| Changes, a line each, by kind, such as security, added, changed, deprecated, corrected | what the reader can do now, meets no more or will lose, and when, where decided |
| Upgrade, where it takes more than usual | what has to be there first; what to save; the steps, with how one sees that it worked; whether and how one can go back |
| Known problems, where some are known | whom each strikes, and the way around |

- Give a kind without an entry no heading.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the information by the tasks of `configuration-management`; the rules below add what it takes to write the information well.

- You should write the entry together with the change.
- Describe a change against the last release the reader could have: where it alters something not released yet, correct that entry and add none, and leave out what came and went between two releases.
- Make an entry of what the reader meets, however many commits made it, and leave out what no reader meets, such as a change of the inner structure or the tests.
- Tell a correction by what the reader saw, such as "A slot is free again when its payment times out", not by its cause in the code.
- Name what is better by a figure or a case, not as "improved" or "various corrections".
- Take as breaking also what changes in silence, such as another default, order or unit.
- You should give the reason of a change where the reader decides by it whether to act.
- With a vulnerability, name its public identifier where it has one, its severity, where rated, the releases it affects and what to do for whoever cannot upgrade; where the readers cannot protect themselves yet, present for a decision what is said and when.
- Where a release has a fault, say how one sees whether one has that release, and what holds for the others.
- For the first release, say what the product does.
- Before the release, hold the entries against all changes since the one before; add what is missing, and take out what does not hold.
- Where an entry does not fit the version, such as a breaking change in a corrective release, present it for a decision.
- Refer to a request or a report only where the readers can open it.

Where you change the information of a release not yet published:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change what is published by the transition Correct of `references/states.md`.

Where you judge such information made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; an entry may point to a step.
2. Take out what its readers cannot use: a person who has no part in it, how a fault came about, a story of the past beyond the few words a rule needs as its reason.
3. Hold each entry against the product as it is released; the request or the commit message proves nothing.
4. See that a reader who has not followed the work can tell from each entry whether it concerns them and what they have to do.
5. You should carry out the steps of the upgrade, and the way back, on a copy.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the information; what the user has to know of that goes into the reply.
