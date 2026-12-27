---
name: acquired-knowledge
description: Forms and keeps the acquired knowledge - what an AI model has to know of its field, written down piece by piece as rules, facts, cases and exceptions, each with the expert, the document or the data it comes from and how sure it is -, such as the notes of a talk with an expert turned into rules, the facts behind the prompt of an assistant or the rules a decision program is built from, what it holds, its states, how it is checked, and an example. Use when what an expert says, or guidelines or data show, is written down for a model, a prompt or a choice of training data; when it is asked where a rule or an answer of a model comes from or whether it still holds; when an expert corrects something, sources disagree or a guideline behind a model changes; when nobody has written down what a model in use rests on. Not for a lesson a team has learned, for words and rules several products share, for the requirements of a product, for how a model was trained, nor for data sets.
metadata:
  sdlc-refines: knowledge-acquisition
  sdlc-level: work-product
---

# Acquired knowledge

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `knowledge-acquisition` for its work product, the acquired knowledge - "the record" below: what a model has to know of its field, piece by piece, each with whom or what it comes from.

## Purpose

It takes a form both those who build the model and those who know the field can read, such as a page or a file beside the prompt, and holds the knowledge as people say it.
Those who build the model or label its data take the rules from it, the experts confirm them, and whoever doubts an answer finds what it rests on.
It serves the outcomes knowledge identified, knowledge stored and traceability ensured.

## Before the work

1. Where the rules of `knowledge-acquisition` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a record | `references/elements.md` |
| the work itself moves a record between its states, or changes one in force | `references/states.md` |
| a change in the record reaches another document, or a change elsewhere reaches the record | `references/relations.md` |
| you form a record and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, a few lines | the model and what it decides; what is covered and what not; version, state, who keeps it; whose word counts first, where settled |
| Sources, a table | for each: a sign; who or what it is, with its version or period; how and when it was asked, and whether a person has confirmed the pieces |
| What is known, a table | for each piece: a number that stays; the case; what follows, with its exceptions; the sign of its source and the place in it, or by whom it was concluded or supposed, and from what |
| Disagreed or missing, a list | what each side says, or what no source gives; what was decided to hold, by whom, until when |
| Where it went, a line or two | what was built from which pieces; what these hang on, such as prices |

- For a few rules a list is enough, each with its source.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the record by the tasks of `knowledge-acquisition`; the rules below add what it takes to write the record well.

- Give a source's own words where the wording decides.
- Where a source says a word such as late or usually, ask by what they tell it, and write that.
- You should hold an expert's rule against cases they decided, as they often decide otherwise; a case it does not fit is an exception or missing knowledge.
- Ask each source for the rare case that does harm when decided wrongly.
- Ask which piece goes first where two fit a case, and what holds where none does.
- Give what data show with the count and the period, and do not take what was done for what was right.
- Where a rule can be read in two ways, give a case beside it, without what tells who is in it.
- Where a person cannot be asked or does not answer, look for another source, and mark the piece not confirmed until then.
- Leave a settled contradiction in the record: it comes back with the next expert.
- Where a model in use has no record, enter its rules with the model as their source, not confirmed, and have those confirmed first that do most harm when wrong.
- Answer where a rule comes from with the piece, its source and how sure it is; where one is missing, offer no likely one.

Where you change the record:

- Put what is new where the old stood, but keep the number of a withdrawn piece with the reason, and give it to no other.
- Where what is new holds only from a later day, leave beside it what holds until then, each with its days.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a record in force or in doubt by the transitions of `references/states.md`.

Where you judge a record made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a piece may point to a disagreement.
2. Take out what its readers cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. See that each document named is the version that holds now, and follow the pieces that do most harm when wrong to their source: it says what they say.
4. Have somebody who did not write the rules apply them to the same cases: they come to the same outcome.
5. See that no piece contradicts another unseen, and that each aspect covered has a piece or is named as missing.
6. See that what was built does what the pieces say.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the record; what the user has to know of that goes into the reply.
