---
name: validation-log
description: Forms and keeps the validation log - what each check of an AI model in use showed, with the time, the version of the model, the inputs, outputs or test data looked at, the values and their limits, each deviation and what was done and decided about it -, such as a page with an entry a month on a classifier, the file a monitoring job writes or the note of a single check of a model behind an API, what it holds, its states, how it is checked, and an example. Use when a deployed model is checked for drift, accuracy or odd answers and the outcome is written down; when it is asked since when a model has been getting worse, when it was last checked or why it was retrained, rolled back or left alone; when a provider has changed the model behind an API; when a deviation waits for a decision, or a check was missed. Not for settling what is watched and by which limits, for tests before a model is put into use, for the figures of a service or a team, for a fault of other software, nor for a trial with users.
metadata:
  sdlc-refines: continuous-validation
  sdlc-level: work-product
---

# Validation log

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `continuous-validation` for its work product, the validation log - "the log" below: what the checks of a model in use found, and what came of it.

## Purpose

It takes the form the project defines; what a job records by itself belongs to the log and is not written again.
By it whoever decides on or maintains the model sees since when it no longer does what it is for.
It serves the outcomes results logged and maintenance decision enabled.

## Before the work

1. Where the rules of `continuous-validation` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a log | `references/elements.md` |
| the work itself makes a check, or changes the state of an entry | `references/states.md` |
| a change in the log reaches another document, or a change elsewhere reaches the log | `references/relations.md` |
| you form a log and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Head | the model and what it does; how, how often and by whom it is checked; what the values are held against, with the limits or their place |
| Checks, a table, the latest on top | for each check: its day or period; the version that ran; how many cases; each value watched, marked where beyond its limit; whether the entry is closed |
| Account, only of a check with something to tell | what was seen, and since when; what it does to the users; the cause, or that it is not known; what was done at once, or that nothing was; each proposal, decision and later finding, with its day and whose it is |

- A single check, or an answer on the model, takes a few lines; where nothing was checked, say so.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the log by the tasks of `continuous-validation`; the rules below add what it takes to write the log well.

- Give a good check its values as fully as a bad one; give a missed one a row with the reason, no guess.
- Take the version from what answered in the period, with the prompt, threshold and rules around the model; for a model of another provider, take the version it names, if any, and keep the cases for its next version.
- Count the kinds of errors apart, such as an alarm missed and one for nothing, each out of the cases it could happen in.
- Look at a new or small group of cases by itself, such as a language.
- Where people look only at what the model has flagged, add a random choice of the rest: what it missed shows only there.
- Where a guardrail or a person corrects the outputs, say whether the values are the model's or what the users got.
- Where there are few cases, give counts, and look at each wrong one.
- Where it shows only later what was right, say up to which day the cases are judged.
- Where a person judges the outputs, have them do it before they see what the model said, where that can be done, or say that they had seen it.
- Where a value is worked out in another way or on other test cases, say so in its row, and give both where compared.
- Before you blame or praise the model, check outputs, not only inputs, and look for a change of data, check or system.
- Leave out data on people and secrets, and name the protected place.
- Answer "since when" by the last good and first bad value, signs between them, such as complaints, and what changed then.

Where you change the head or the way of checking:

- Say in the head from when a new limit holds, and leave the earlier one for the rows judged by it.
- Correct what else in the head no longer holds.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Add to an account what becomes known, with its day; change what stands there only by Correct or Declare void of `references/states.md`.

Where you judge a log made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a row may name the value its account explains.
2. Take out what its readers cannot use: a person who has no part in it, a figure nobody watches, a story of the past beyond the few words a rule needs as its reason.
3. See that each check due has a row, each value beyond the limit in force on its day is marked, and each change of the model shows.
4. Work out some values again from the cases.
5. See that each open entry tells how large the deviation is, what can be done, and who acts by when; and each closed one with a deviation why it was closed.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the log; what the user has to know of that goes into the reply.
