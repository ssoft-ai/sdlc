---
name: service-report
description: Forms and keeps the service report - how well a running service did in a period against what was agreed or aimed at, what disturbed it, what changed and what comes next -, such as a monthly report to a customer, a report on a service level or a summary for the management, what it holds, its states, how it is checked, and an example. Use when it is to be told how a service did in a month, a quarter or after a large change, whether an agreed level was kept, or how the trend is; when such a report is set up, corrected or answered. Not for a particular incident, the state of a project, what users think of the service, nor for watching the service now.
metadata:
  sdlc-refines: operation
  sdlc-level: work-product
---

# Service report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `operation` for its work product, the service report - "the report" below.

## Purpose

It takes the form its receivers need, such as a page, a message or a document an agreement prescribes.
By it the customers see whether they got what was agreed and what they have to prepare for, and those who answer for the service where it is heading.
It serves the outcomes performance monitored and customer supported.

## Before the work

1. Where the rules of `operation` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a report | `references/elements.md` |
| the work itself issues a report, or changes one already issued | `references/states.md` |
| a change in the report reaches another document, or a change elsewhere reaches the report | `references/relations.md` |
| you form a report and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the agreement or the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | the service and the period, or the event; from whom, to whom, on which day |
| Opening, a few lines | whether what was agreed was kept; what hurt the customers most, met targets or not; what they have to do |
| Agreed and reached, a table | for each target: what was agreed, what was reached, in earlier periods too; a miss marked; below it how it is measured |
| What happened, a few lines each | for each disturbance and each target missed: when, what the customers could not do, for how long; the cause, where it is known; what is done against it; what the agreement gives for it, if anything |
| What comes, a few lines each | each change, interruption or limit ahead: the day, what it means for the reader |

- Answer a question with only what it asks, by the rules below, and file no report for it.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the report by the tasks of `operation`; the rules below add what it takes to write the report well.

- Take each target and the way it is measured from the agreement or what the project set, not from what is easy to measure; where none is set, say so and give the values that show how the service did.
- Count of a disturbance only what the agreement counts, and say what you left out and by which of its terms.
- Unless the agreement says otherwise, reckon a disturbance from when the customers could not work until they could again, not from the alarm or the ticket.
- Say what a percentage means, such as in minutes of the month, and give few cases as a count, such as 55 of 58.
- Never round a miss into a target kept: 99.46 is no 99.5.
- Say for which time nothing was measured, and do not count it as good.
- Where the way of measuring changes, say so, and mark earlier values as not comparable.
- Tell a missed target as plainly as one that was kept.
- Where an average or a target kept hides a disturbance the customers met, tell the disturbance too.
- Call it a trend only where several periods go the same way.
- Give the load only where it explains a result or comes near what the service can carry, with when that will be reached.
- Say what became of each thing the last report announced.
- Promise no amount, day or remedy that nobody has settled.
- Call a remedy successful only after it was seen to help.
- Leave out what the receivers are not to see, such as data of other customers or a weakness somebody could break in by.
- You should leave out a number no reader acts on.
- You should have a script draw the numbers from the monitoring, so that the next report takes them alike.
- You should give the report the extent its reader needs, such as a few lines for a small service.

Where you change a report not yet issued:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Correct a report already issued by the transition Correct of `references/states.md`.

Where you judge a report made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name what hurt most and what is to be done.
2. Take out what its receivers cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Take each value again from its source, for the whole period, its first and last day included.
4. Hold the values against the incident reports: each disturbance is in the figures, and the minutes add up.
5. Read it as a customer who lived through the period: nothing they noticed is missing or made small, and they find what they have to do.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the report; what the user has to know of that goes into the reply.
