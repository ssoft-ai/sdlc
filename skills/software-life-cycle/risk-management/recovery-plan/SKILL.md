---
name: recovery-plan
description: Forms and keeps the recovery plan, also called a disaster recovery, contingency, continuity or availability plan - how a service or data is brought back after a failure the usual means do not mend, how fast and with what loss, who decides and calls whom, and how people work meanwhile -, what it holds, its states, how it is checked and tried, and an example. Use when recovery from a lost server, data centre, database or supplier is planned; when it is asked how long bringing the service back takes or how much data may be lost; when it is to be tried whether a lost service or its data can be brought back. Not for the everyday steps of operation, nor for the report of an incident.
metadata:
  sdlc-refines: risk-management
  sdlc-level: work-product
---

# Recovery plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `risk-management` for its work product, the recovery plan - "the plan" below.

## Purpose

It takes the form those who carry it out can reach in the failure, such as a page with a printed copy.
By it people who are tired and few bring back first what matters most, and whoever depends on the service knows beforehand what to count on.
It serves the outcomes risks analysed, responses selected and responses implemented.

## Before the work

1. Where the rules of `risk-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a plan | `references/elements.md` |
| the work itself puts a plan in force, tries, drops, replaces or ends it, or changes one already in force | `references/states.md` |
| a change in the plan reaches another document, or a change elsewhere reaches the plan | `references/relations.md` |
| you form a plan and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | the failures it is for; since when it is in force, or "draft"; where its copies lie |
| What can be counted on, a table | for each service or data, the most urgent first: what its loss does to the users; how soon it is back; how much is lost at most |
| When, and who | what one sees when it applies; who decides, acts and helps, with number and stand-in |
| Steps, a table for each failure that takes others | above it what one needs, and where it lies; each step, with telling the users, their work meanwhile and the return: who does what, how one sees that it worked, what to do if not, how long it takes |
| So that it works | each backup, preparation and try: who, how often; what the last showed, and what none has |

- Where only a part is asked for, give what it needs.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the plan by the tasks of `risk-management`; the rules below add what it takes to write the plan well.

- Take the targets from what the loss does to the users, not from what the backup allows.
- Where the means at hand miss a target, write into the table what holds today, and name the gap to whoever decides on the risk, with what would close it.
- Count the time from the failure, not from the first step: noticing, deciding and reaching people count too.
- Count as lost what comes in between two copies, and until the newer one has left the place that can fail.
- Set until when one goes on repairing, so that the steps still fit.
- Keep a copy that nobody who can change the service can delete; a second instance is no backup.
- Save what is left before anything is written over it.
- Where data were damaged or somebody broke in, restore from a copy made before that.
- Before the other place takes new data, see that the old one cannot take some too.
- Write a step so that the stand-in can do it alone, with the command as it is typed.
- Mark each step that loses or overwrites data, with who agrees to it.
- Refer only to a guide that can be reached in the failure too.
- Say where a password or a key lies, not what it is.
- Plan the return like the way out.
- Count on a backup only after something was restored from it.
- Take the times from the last try.
- Try a step only where it cannot harm the running service or its data, or on the word of whoever answers for it.
- Change the plan in the same change as what it rests on.
- You should give the plan the extent the harm calls for, such as a page.

Where you change a plan not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a plan in force by the transition Revise of `references/states.md`; you may correct a telephone number without that, in every copy.

Where you judge a plan made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a step may name it.
2. Take out what whoever carries it out or depends on it cannot use: a person who has no part in it, an amount nobody spends in the failure, a story of the past beyond the few words a rule needs as its reason.
3. Add up the times from the failure on, and hold them and the age of the newest copy against what can be counted on.
4. Play it through for a night at the weekend, with one of those named not reached and the service, its network and its place gone: plan, sign-in, keys and copies are at hand, and each step has somebody who does it, and a way on where it fails.
5. Hold names, commands and places against the system as it is now.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the plan; what the user has to know of that goes into the reply.
