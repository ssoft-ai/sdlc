---
name: system-analysis-strategy
description: Forms and keeps the system analysis strategy - how a project finds out what it has to know before it decides, that is which questions are answered by a measurement, a calculation, a model, a prototype or a trial, how exact the answer has to be, by which method and with which tools and data, by whom and by when -, such as a page on load tests and studies, a list of the spikes before a design is fixed, or an approach to questions of performance, capacity, feasibility and cost, what it holds, its states, how it is checked, and an example. Use when the unknowns of a project or a stage are gathered and it is settled which to look into first and how far; when it is asked whether an estimate will do or something has to be tried or measured; when studies come too late, cost too much, cannot be compared or are not believed. Not for carrying out or writing up a study, for choosing between options, for testing whether requirements are met, nor for the figures a team collects all the time.
metadata:
  sdlc-refines: system-analysis
  sdlc-level: work-product
---

# System analysis strategy

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `system-analysis` for its work product, the system analysis strategy - "the strategy" below: which questions of a project are answered by analysis, how, and how far.

## Purpose

It takes the form the project keeps such things in, such as a page, a section of the project plan or a table in the issue of a stage.
By it whoever decides has the answer in time, and nobody looks into what does not matter.
It serves the outcome studies identified.

## Before the work

1. Where the rules of `system-analysis` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a strategy | `references/elements.md` |
| the work itself puts a strategy in force, drops, replaces or ends one, or changes one in force, such as by a new question | `references/states.md` |
| a change in the strategy reaches another document, or a change elsewhere reaches the strategy | `references/relations.md` |
| you form a strategy and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | the project or stage; from when it holds, once decided, and until then that it is proposed |
| Estimate or more, a few lines | by what one tells a question an estimate is enough for; each question somebody has raised that is not looked into, with the reason or the place of its answer |
| Questions, a table | for each: the decision that waits for it, whose and when; the value at which it turns; how it is answered, and on what; by whom, by when, in what time at most; what is decided without an answer |
| How we go about it | what is written down before; what is kept alike; who reads the answers, and where they lie |
| What is missing | tools or data still to be got: by whom, by when |
| What can mislead | each difference from the real use: whether it makes the answer too good or too bad, and what is done |

- For a stage, the table is enough; where only a part is asked for, such as how a load is measured, give that alone.
- Asked whether to measure something, answer in a sentence with the reason.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the strategy by the tasks of `system-analysis`; the rules below add what it takes to write the strategy well.

- Begin with the decisions to come; give no time to a question none of them hangs on, and say so in a line.
- Give an estimate by its lowest and its highest value; where the decision is the same for both, look no further.
- Put first what is least known and does the most harm if wrong, and what could make the other questions pointless.
- Look for an earlier answer, and name it in place of a new study; otherwise take the cheapest way that tells the possible answers apart, such as trying out what is easily taken back.
- Count the days back from the decision, with those to get what is missing.
- For a question that comes back, keep the data, the load and the evaluation alike, and change one only with a run by both the old and the new.
- Where something is measured, have the same thing measured several times first: a difference no larger than between these runs counts as none.
- Have a tool or a model answer something known before anybody relies on it.
- Where a load is made, send the requests at the rate at which users come, not each after the answer to the last, and look at the time within which 95 or 99 of 100 answers come, not at the mean.

Where you change a strategy not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Enter a new question into a strategy in force by the transition Add a question of `references/states.md`, and make any other change by Revise.

Where you judge a strategy made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a step may name it.
2. Take out what its readers cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Make up two answers to each question: they lead to different decisions; and each decision to come that hangs on something unknown has a question.
4. See that each way can be exact enough, costs less than the wrong decision would, needs only what is there or asked for, and gives somebody else the same answer.
5. Hold the days and the duties against the project plan, and the questions against the verification plan and the measurement plan: nothing is found out twice.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the strategy; what the user has to know of that goes into the reply.
