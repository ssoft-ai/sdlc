---
name: infrastructure-servicing-record
description: Forms and keeps the infrastructure servicing record - what has to be looked after on the servers, tools, devices and rooms a project works with and when, what was done and by whom, what a look at their state found and what follows from it, and which spare parts and tools are at hand -, such as a servicing schedule, the logbook of a server or a device, a calendar of expiring certificates or an inspection report, what it holds, its states, how it is checked, and an example. Use when it is asked what is due, when something was last serviced or which spare parts there are; when a certificate, an image or a battery is renewed, or a device is cleaned, calibrated or repaired, and it is written down; when it is checked whether the environment still does what the work asks of it; when such work was missed. Not for the steps of the work, for an outage of the customers' service, for the upkeep of a product, for what a thing is, cost or belongs to, nor for a log of backups.
metadata:
  sdlc-refines: infrastructure-management
  sdlc-level: work-product
---

# Infrastructure servicing record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `infrastructure-management` for its work product, the infrastructure servicing record - "the record" below: what is due on the infrastructure, what was done to it, in which state it was found.
An element is what is looked after, such as a server, a certificate or a room.

## Purpose

It takes the form the project keeps such things in, such as a table or a label of the tracker, its parts also in different places.
Whoever services an element or stands in sees in it what is due, whoever stands before a fault what was done before, whoever plans the renewal what wears out, an inspector what was missed.
It serves the outcome infrastructure maintained.

## Before the work

1. Where the rules of `infrastructure-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, such as a correction somebody from outside demands, or you review a record | `references/elements.md` |
| the work itself plans or enters a piece of servicing, or changes its day or state | `references/states.md` |
| a change in the record reaches another document, or a change elsewhere reaches the record | `references/relations.md` |
| you form a record and the project sets no form of its own | `references/example.md` |

## Form

Use these parts, unless the project sets another form.
For a small project Due and Done are enough, for a single device a sheet.

| Part | Holds |
|---|---|
| Title, with a line | the elements covered; who keeps it; as of when |
| Due, a table, the next first | for each work: the element, what is done, how often or at which mark, when last, when next, by whom; for one missed or put off, why, and what holds until then, where settled |
| Done, a table, the latest first | for each work: the day, the element, what was found and done, by whom, what shows that it works; how long others went without it |
| State, only after a look at the whole | the requirements it was held against, by whom, when; for each demand what was found, and what is to be done by whom, by when |
| Spare parts, where some are kept | for each: the element, how many there are, and have to be where set; where, until when good |

- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the record by the tasks of `infrastructure-management`; the rules below add what it takes to write the record well.

- Write what was found before the change, with its value, also where nothing was wrong; name the part or version replaced, where known.
- Mark an unproved cause as possible.
- Enter each new version or setting too.
- Only refer to what a tool logs.
- Take as proof that an element works what its users meet, such as the certificate the server hands out, not the end of a job.
- Where a measuring device is found to be off, tell the user what was measured with it since it was last right.
- Plan the renewal of what ends on a day, such as a certificate, so early that a failed attempt can be repeated, and give the day it ends.
- Count the next day from the last work where use wears the element, and from the term where somebody else sets it.
- Put what is due where the one who does it looks anyway, with somebody who stands in.
- Where a job does the work, enter in Due a look at whether it still runs.
- Where the same part has failed before, have the cause sought rather than repair it once more.
- Have a spare part ordered on the day fewer are left than there have to be.
- Where work is reported by word or late, ask for what is missing, and mark what nobody remembers.

Where you change the record:

- Add a line for what was done, and leave the former ones; in Due, replace the day.
- Correct what the work changes elsewhere, such as the next day or the spare parts used.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Correct a wrong entry by the transition Correct of `references/states.md`.

Where you judge a record made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a work done may name the state that called for it.
2. Take out what whoever looks after the infrastructure cannot use: a person who has no part in it, a step its procedure holds, a story of the past beyond the few words a rule needs as its reason.
3. See that each element that can fail has a line in Due, or is named as needing none.
4. Hold each day in Due against today: none has passed without the work, a new day or a reason.
5. Hold some lines against the thing itself, such as the end of a certificate or the count of the spare parts.
6. See that whatever a look has called for was done or has a day.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the record; what the user has to know of that goes into the reply.
