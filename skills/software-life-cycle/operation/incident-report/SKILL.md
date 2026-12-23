---
name: incident-report
description: Forms and keeps the incident report - what happened to a running service, whom it affected and how, how it was brought back, why it could happen and what is changed so that it does not happen again -, such as a post-mortem, a notice to customers after an outage or a summary for the management, what it holds, its states, how it is checked, and an example. Use when an outage, a loss of data, a security incident or a breach of an agreed service level is recorded, told to others or looked back on; when the course, the cause or the lessons of an incident are asked for; when several incidents are looked at together. Not for restoring the service, the rules on who is called, nor for a defect no one met in operation.
metadata:
  sdlc-refines: operation
  sdlc-level: work-product
---

# Incident report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `operation` for its work product, the incident report - "the report" below, also called a post-mortem.

## Purpose

It takes the form its readers need, a message included; a problem report that already holds the parts below is the report.
Those affected see by it what happened to them, whoever answers for the service what will change, whoever meets the like what helped.
It serves the outcomes performance monitored and customer supported.

## Before the work

1. Where the rules of `operation` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, such as what an event made possible, or you review a report | `references/elements.md` |
| the work itself opens, issues or closes a report, or changes an issued one | `references/states.md` |
| a change in the report reaches another document, or a change elsewhere reaches the report | `references/relations.md` |
| you form a report and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form; a small incident takes a few lines, cause included.

| Part | Holds |
|---|---|
| Title, with a line below it | what did not work, from when to when; the environment, part and version; whether it is over; report state |
| Opening, briefly | who could not do what, how many; what is lost for good, and whose data; what is owed or has to be notified, by when |
| Course, a table | by the clock, with its time zone: what was seen, tried and told |
| Why | what made it possible, with what shows it, or that it is not known; what made it last |
| What changes, a table | each action; who, by when, where settled; its state |

- To a question give only what it needs; to those affected write, without these parts, what happened to them and their data, whether it is over, what they have to do.
- Several incidents get a row each in place of the course; Why says what they share.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the report by the tasks of `operation`; the rules below add what it takes to write the report well.

- While the incident goes on, do nothing for the report that delays the way back, but save what a step would wipe, such as a log.
- Tell those affected meanwhile what does not work, what they can do and when they hear again, and no hour for the repair that nobody can promise.
- Where a message proves wrong, tell those it reached what was wrong and what holds.
- Take times and numbers from logs and messages, name the source, mark what is assumed.
- Let the incident last from the first harm to the last, not from the alarm to the repair.
- Say whom a count of those affected misses, such as users who gave up.
- Give for each step in the course what was known at that hour, not what one knew afterwards.
- Tell the trigger, such as a release, from what let it do harm.
- You should ask on until you reach what the project can change.
- Where somebody made a slip, write what the system or the rules let through, and name nobody as the cause.
- That the trouble went away after a restart proves no cause; where a step was only a way around, say until when it holds.
- Where the like happened before, say why what was done then did not hold.
- Name as an action a change of the system, its watching or the way of working, not a call for care; mark what nobody has agreed to as proposed.
- You should name only actions the project will do.
- Where a gap let somebody in, tell those outside what was reached through it, not the way in, as long as it may be open anywhere.

Where you change a report not yet closed:

- Put what is new where the old stood; enter it into the course by its time, and leave there what was tried in vain.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Once the report is issued, go by the transitions Update and Correct of `references/states.md`.

Where you judge a report made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the title may give the duration.
2. Take out what its readers cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. See that the course has no gap that matters, and gives the duration stated.
4. See that the cause explains each effect, and why it came that day, or is called unknown.
5. See that each cause and whatever cost the most time, such as noticing it, has an action, or the reason for none.
6. Hold the effect against the agreement and the duties to notify; tell the user at once of a running term.
7. See that a text for readers outside holds no secret and no data of others.
8. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the report; what the user has to know of that goes into the reply.
