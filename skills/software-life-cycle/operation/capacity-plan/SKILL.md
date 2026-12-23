---
name: capacity-plan
description: Forms and keeps the capacity plan - what load a service has to carry now and later, what it can carry, where it reaches a limit, and what is added when and at what cost -, such as a scaling plan, a forecast of storage, a capacity management procedure or the preparation for a season or a campaign, what it holds, its states, how it is checked, and an example. Use when it is asked whether a service will hold more users, data or requests; when servers, storage or limits of a cloud account are sized; when a growth, a peak or a cost of running is planned for; when a limit is near. Not for making the code faster, a load experiment itself, handling an overload now, nor for the capacity of a team.
metadata:
  sdlc-refines: operation
  sdlc-level: work-product
---

# Capacity plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `operation` for its work product, the capacity plan - "the plan" below: how a service keeps enough capacity for the load to come without paying for much more.

## Purpose

It takes the form the project plans in, such as a page or a section of the service management plan; a capacity management procedure is a part of it, and an answer to a question becomes no output of the project.
Whoever pays sees in it what to decide by when, whoever runs the service at which sign to add what.
It serves the outcomes constraints identified, enabling systems available and services delivered.

## Before the work

1. Where the rules of `operation` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a plan | `references/elements.md` |
| the work itself puts a plan in force, drops or ends one, or changes one in force | `references/states.md` |
| a change in the plan reaches another document, or a change elsewhere reaches the plan | `references/relations.md` |
| you form a plan and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title | the service, the period; version and state |
| Opening, a few lines | until when the capacity holds; what is to be decided, and where known by when and at what cost |
| Load, a table | what is asked at the peak and what is stored, now and in the period, lower and upper figure; below it, what that rests on |
| What the parts carry, a table | each part that can be short, a limit set by others included: up to which load the promise holds; measured or estimated; when it is short |
| Steps, a table | at which sign or day; what is added or given back; where known, how long that takes, who, and the cost |
| If it comes otherwise | what is done above the plan; who holds it against the load that came, when |

- For a question or a small service a few lines are enough: until when it holds, how one knows, what to do.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the plan by the tasks of `operation`; the rules below add what it takes to write the plan well.

- Take load and capacity from measurements where there are any, and mark what is estimated.
- Take the peak from short stretches, such as a minute: an average over an hour hides it.
- Count as carried only the load at which the promise still holds, such as the time of answer, not a part at its full use: waiting grows long before; where no promise is set, ask for one.
- Where the service has to go on when a part fails or is updated, count only what remains.
- Ask after each step what is short next: another instance helps nothing where the database is the limit.
- You should tie the load to something the project can foresee, such as customers, and add what comes at once, such as a large customer or a campaign, apart from the trend.
- Count on a disk also the copies, the logs and the room a repair or an upgrade takes.
- You should look first whether the load can be made smaller, such as by keeping data for a shorter time.
- Set the sign for a step so early that it takes effect before the limit is reached at the upper growth, the time for approval or order included, and say what watches it and whom it tells.
- Where the growth is not sure, take early what is cheap and can be given back, and tie what is dear or lasting to a sign.
- Where the platform adds capacity by itself, set the most it may add, and say what bears a sudden rise until it has.
- You should say what reserve is kept, and why.

Where you change a plan not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a plan in force by the transition Revise of `references/states.md`.
Where a decision was taken on an earlier version, tell whoever took it what departs from it, with the former value and the reason.

Where you judge a plan made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name the first step.
2. Take out what those who run the service or pay for it cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Work the figures out again: after each step the parts carry the upper load until the next one, one of them failed where that is counted on.
4. See that each figure has its source or is marked as an estimate.
5. Take a growth twice as fast: a sign is seen in time, and somebody knows what to do.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the plan; what the user has to know of that goes into the reply.
