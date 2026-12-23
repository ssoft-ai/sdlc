---
name: measurement-plan
description: Forms and keeps the measurement plan - which values a project collects, for which decision, how each is obtained, checked, kept and reported, and by whom -, such as a page on the figures a team watches, the definition behind a dashboard or a measurement plan for a customer, what it holds, its states, how it is checked, and an example. Use when it is decided what a project, a team or a service measures; when a measure, a target or a dashboard is defined, changed or ended; when people read the same figure differently. Not for measuring or reporting a single value, nor for what has to pass before a merge or a release.
metadata:
  sdlc-refines: measurement
  sdlc-level: work-product
---

# Measurement plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `measurement` for its work product, the measurement plan - "the plan" below: what a project measures again and again, for whom and how.

## Purpose

It takes the form the project keeps its rules in, such as a page or the description of a dashboard.
Whoever reads a figure sees by it what it says and what to do at a bad one, whoever builds the collection what to count, whoever gives the data what they are for.
It serves every outcome of `measurement`.

## Before the work

1. Where the rules of `measurement` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a plan | `references/elements.md` |
| the work itself puts a plan in force, drops a draft, ends a plan, or changes one already in force | `references/states.md` |
| a change in the plan reaches another document, or a change elsewhere reaches the plan | `references/relations.md` |
| you form a plan and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | what the plan covers, and what others measure; once in force, since when and by whose decision, and until then that it is proposed |
| Questions, a list | what somebody has to know, the most important first, and who; no values |
| Figures, a table | for each: its name, unit and question; how it is worked out, over which time; from which data, how often; at which value who does what, and what that value rests on; what it does not show |
| Relying on them, a few lines | how one notices missing or wrong data; where settled, who sees which result, where, when, how long what is kept |
| Using them, a few lines | where the data tell of persons, what they are not used for; what is done when a figure is worked out anew; where settled, when each is reviewed |

- For a single figure, its row is enough; an answer to what it means takes a sentence.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the plan by the tasks of `measurement`; the rules below add what it takes to write the plan well.

- Ask for each figure what somebody would decide by it; where nobody would decide anything and no agreement asks for it, propose to leave it out. Tell the user of a question without a figure.
- Say what counts and what does not until two people get the same value: where a time begins and ends, what was cancelled, tried again or is not finished.
- Where a time runs until something is closed, show the age of what is still open beside it: cases left lying flatter the figure.
- Where a few values lie far above the rest, as with times, take the value 50 or 95 of 100 stay below, not the mean, and never average such values over days or machines.
- Where a period holds only a few cases, give their number or take a longer period: a share of three cases jumps by chance.
- Settle how one tells "no data" from a good value: a collection that has stopped shows no errors either.
- You should take the value at which somebody acts from an agreement, a requirement or the values seen so far; leave time to act before a promise is broken, and mark one nobody has decided as proposed.
- Where a figure can be improved at the cost of something else, such as speed at that of errors, you should put a figure of that beside it.
- Propose no figure that ranks persons.
- You should keep how a figure is worked out beside what collects it, and refer to it.
- Where a figure watches something that ages, such as an AI model in use, name what can move it and by which sign an update is decided.
- Where a figure is to be worked out in a new way, give it a new name, let both run for a time, and look again at what rests on it, such as a bonus.

Where you change a plan not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a plan in force by the transition Revise of `references/states.md`.

Where you judge a plan made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a figure may name its question.
2. Take out what those who read, collect or decide by the figures cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Work out each figure for data the project has, before you present the plan; where the collection runs already, see that it shows the same value.
4. Make up for each figure a value that changes a decision: the plan says who does what.
5. See that what the agreements, the requirements and the quality plan want measured is in it, that its values and times agree with the other plans, and that collecting does not hinder the work.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the plan; what the user has to know of that goes into the reply.
