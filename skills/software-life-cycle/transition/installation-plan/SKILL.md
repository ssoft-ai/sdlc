---
name: installation-plan
description: Forms and keeps the installation plan - how a system is brought into a particular environment and into use, when, by whom, in which steps, with what is moved from the system in place, how it is shown to work and how one goes back -, what it holds, its states, how it is checked, and an example. Use when a system is to go live for the first time, to replace another, or to be installed at a customer's or in the environment it moves to; when data has to be taken over at a cutover, or users have to be told of an interruption; when such a plan or a transition strategy is written, reviewed, approved, revised or dropped. Not for the instructions of installing a product anywhere, planning what a release holds, nor for the record of an installation done.
metadata:
  sdlc-refines: transition
  sdlc-level: work-product
---

# Installation plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `transition` for its work product, the installation plan - "the plan" below: how a system comes into use in a particular environment, and, where something is in its place, takes over from it.

## Purpose

It takes the form the project keeps its plans in, such as an issue or a page; the plan of a move to another environment is such a plan too, and the approach of the transition may stand in it.
Whoever installs works by it on the day, whoever decides sees whether to go on or back, the users learn what stops when.
It serves the outcome installed and capable.

## Before the work

1. Where the rules of `transition` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a plan | `references/elements.md` |
| the work itself approves, completes or drops a plan, or changes one already approved | `references/states.md` |
| a change in the plan reaches another document, or a change elsewhere reaches the plan | `references/relations.md` |
| you form a plan and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | what is installed, where, in place of what; version and state; once approved, by whom |
| Opening, a few lines | what does not work, when, and what people do instead; whom to call; known faults |
| What is installed, a few lines | each thing with its version; where guide and settings stand |
| Steps, a single table | from the first preparation to the end of the old system: when, what, who, by what one sees that it is done |
| Data, a few lines | what is taken over; what is left, and where it can be read |
| Way back | the signs, and who decides; until when and how one goes back, how long it takes where tried, what becomes of the entries made since; what is done after that |

- Messages, training, checks, the go or no-go and the acceptance are rows of the steps.
- For a small installation a few lines are enough.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the plan by the tasks of `transition`; the rules below add what it takes to write the plan well.

- Establish first what runs there now, who uses it, and what depends on it, such as a program fetching a file each night.
- You should install beside the system in place, so that the day holds only takeover and switch.
- You should rehearse the day, the way back included, in an environment like the one in use, with all the data, and time it; at least try the long steps.
- Before the plan counts on a backup, have one made the same way restored elsewhere and checked.
- From the last takeover to the switch, let nobody write into the old system, programs that send to it included, and say who enters what comes in meanwhile.
- Show data taken over to be right by the numbers and the sums, and by cases compared by hand, odd ones among them: a count hides wrong contents.
- Set beforehand what has to hold at the go or no-go, and set it early enough for the way back to end within the interruption agreed.
- You should place the step that is hard to undo as late as the order allows; where there is no way back, say so, and what is done instead.
- Where both systems run side by side, say which of them holds the truth and what ends it.
- Name a person or a role for each step and decision, and what is done when that person is missing.
- Say how personal data and secrets are protected on the way, and when copies and accesses opened for it are removed.
- On the day you may move a time or the order of independent steps without a revision; tell those concerned.

Where you change a plan not yet approved:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change an approved plan by the transition Revise of `references/states.md`.

Where you judge a plan made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name the interruption.
2. Take out what whoever installs, decides or uses the system cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. See that no step needs what a later one brings, and that one can go back from each before the last moment named.
4. See that each kind of data in the old system is taken over, archived or left.
5. See that everybody the interruption or the change touches is told before.
6. Hold the plan against the agreement, its criteria of acceptance included, the release plan and the project plan.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the plan; what the user has to know of that goes into the reply.
