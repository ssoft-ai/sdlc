---
name: data-requirements
description: Forms and keeps the data requirements - which data an AI model needs to be trained, tuned, tested or built from, how many, of which kinds, how good and how varied, from where and by when, and how one sees that they do -, such as a few lines in an issue on the questions a prompt is to be evaluated with, a page on the data to be collected and labelled or what the supplier of a data set has to deliver, what they hold, their states, how they are checked, and an example. Use when it is asked which or how much data a model needs, or whether the data at hand are enough or fit for it; when data are to be collected, labelled, made up or bought for a model; when a model falls short for want of data; when such requirements are agreed, changed or met. Not for what the model or the software has to do, for the letter that asks for offers, for how a program stores its data, for the test data of software without a model, nor for telling what an existing data set holds.
metadata:
  sdlc-refines: ai-data-engineering
  sdlc-level: work-product
---

# Data requirements

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `ai-data-engineering` for its work product, the data requirements - "the requirements" below: what the data have to be so that a model can meet what is asked of it.

## Purpose

They take the form the project defines, such as an issue or a part of an agreement.
They settle before the data are gathered what will be enough, so that nobody gathers or buys what the model cannot use.
They serve the outcome data identified.

## Before the work

1. Where the rules of `ai-data-engineering` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review requirements | `references/elements.md` |
| the work itself agrees, finds met, drops, reopens or ends requirements, or changes some agreed | `references/states.md` |
| a change in the requirements reaches another document, or a change elsewhere reaches the requirements | `references/relations.md` |
| you form requirements and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | the model the data are for; the state; who decides, where settled |
| Opening, a few lines | what the model takes in and gives; what it has to reach; what the data at hand lack |
| What is needed, a table | what a sample is; for each set: its use, how many samples, how many of each rare kind and, where the model decides on people, of each group, why so many; once the data are there, what was found |
| What they have to be, a table | for each demand on the samples, the labels, the parts or the format: the limit, and how one sees it met |
| Where they come from, a table | for each source: what it gives, on what terms, who gets or labels it; where settled, by when, and below the table what is done if it fails |

- For a small set, a few lines are enough.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the requirements by the tasks of `ai-data-engineering`; the rules below add what it takes to write the requirements well.

- You should begin with the mistakes the model must not make, and ask which samples would show or prevent them.
- Look at samples of the data at hand before you ask for new ones; answer whether they are enough by each requirement, not by number.
- Where a model is only prompted or bought, ask for data to adjust it with and others to test it, none to train it.
- Set the amount of a rare kind by itself: the total says nothing about it.
- Set the amount for a test by how sure the result has to be: 30 samples without an error show only that fewer than 1 in 10 are wrong. Count samples of the same object once, and those the model may leave unanswered without an error not at all.
- Where nobody knows how many samples the model needs to learn, say so and settle it by trial.
- Give each figure its reason, or mark it as a guess.
- Ask for test data as the model will meet them in use, without a field that is known only after the answer.
- Where samples of the same origin resemble each other, keep the test apart by person, source or time, not by lot.
- You should have two people label some samples apart before the rest: where they differ, the instructions are not clear.
- Where samples are made up, say for which use that is enough, and ask for real ones beside them in the test.
- Ask for no field and no personal data the model does not need.
- Where a source fails, present another or the shortfall for the decision.

Where you change requirements:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into them, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change agreed requirements by the transition Revise of `references/states.md`.

Where you judge requirements made by somebody else:

- Say first whether they can be used as they are, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell them: whoever asked has them before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name what is lacking.
2. Take out what whoever gathers, labels, supplies or pays for the data cannot use: a person who has no part in it, how the model is built, a story of the past beyond the few words a rule needs as its reason.
3. See that each set and field serves a requirement of the model.
4. See that one can tell from the data whether each requirement is met, and that two people would gather and label the same.
5. Work out from the samples seen whether the sources give each amount, rare kinds included.
6. Hold what is asked for against what the project may hold and use.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the requirements; what the user has to know of that goes into the reply.
