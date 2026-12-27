---
name: data-set-description
description: Forms and keeps the data set description - what a data set for an AI model holds, what it is for and not for, where its samples come from and who gave their labels, how it was cleaned, divided and changed and by which scripts, its faults and limits, who may see it and when it is deleted -, for training, validation and test data, such as a README or a data card beside the files, the metadata of a set or the lines about a file of evaluation questions, what it holds, its states, how it is checked, and an example. Use when a data set is made, taken in, extended, corrected, withdrawn or deleted; when it is asked where the data of a model come from, what was done with them, which version a model was trained on or whether they fit another use; when a data set is found that nobody has described. Not for which data a model needs, for how a model was built, for what an analysis of data showed, for the tables of an application, for the test data of software without a model, nor for offering a set to other teams.
metadata:
  sdlc-refines: ai-data-engineering
  sdlc-level: work-product
---

# Data set description

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `ai-data-engineering` for its work product, the data set description - "the description" below: what one has to know of a data set to use it rightly, and how it came to be as it is.

## Purpose

It takes the form the project defines, such as a file beside the data; what a store or a script records by itself is not written again.
By it whoever trains or tests a model sees what the data can teach and show, and whoever follows an error finds where it came from.
It serves the outcome artifacts prepared.

## Before the work

1. Where the rules of `ai-data-engineering` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a description | `references/elements.md` |
| the work itself releases, replaces, withdraws, drops or deletes a set, or changes one released | `references/states.md` |
| a change in the description reaches another document, or a change elsewhere reaches the description | `references/relations.md` |
| you form a description and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | name, version and state; where the files lie, and what identifies them, such as a digest; who looks after them |
| Opening, a few lines | what it is for, and what not |
| What is in it | what a sample is; tables of the parts, with use and samples of each kind, and of the fields, with meaning, unit and values |
| How it came to be, a table in order | for each source and step, labelling and dividing included: when, what, who or which script, the samples after it; a source with its period and terms |
| What to mind, a table | each fault known and departure from the real use; what it means for a model or a test |
| Who may see it, until when | who reads it; when and by whom it is deleted, where settled; the models made from it |

- For a small set, a few lines are enough.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the description by the tasks of `ai-data-engineering`; the rules below add what it takes to write the description well.

- Where the origin or a step is not known, ask who used the set and look at its history; if it stays unknown, say so, with what would tell, and have whoever answers for the data decide on its use.
- Answer a question about the data naming the version.
- Say what an empty field, a zero and a default stand for, such as "none" or "not asked".
- Where a label is taken from something else, such as a click, name that, not what it stands for.
- Where two people labelled the same samples apart, say how often they agreed and where they differed; else say how they were checked, or that nobody did.
- Say what the parts share, such as a person or a day; a test on such a part shows too much.
- Where rare cases were added or common ones left out, say that the shares are not those of the use.
- Give the terms of open data too.
- Call no data anonymous because names are out; say what still betrays a person.
- You should show a sample as it stands.
- Let no person, secret or address from the data stand in the description.
- Where a set is to serve another use, hold origin, terms, shares and labels against that before you say yes.

Where you change a description:

- Put what is new where the old stood, and take the old out; a step carried out stays in the table.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Correct a released description by the transition Correct of `references/states.md`; change samples or labels only in a new version, by Revise, or by Take out.

Where you judge a description made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a fault stands under What to mind alone.
2. Take out what whoever uses the set cannot use: a person who has no part in it, a failed trial, a story of the past beyond the few words a rule needs as its reason.
3. Count samples, parts and values in the files: the description says the same, and each count follows from the last.
4. Run the scripts that prepare the set: they give the version described.
5. Look for samples or people in several parts, and for what was taken out.
6. Label some samples anew by the instructions, and compare.
7. Hold the set against the data requirements: a shortfall stands under What to mind.
8. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the description; what the user has to know of that goes into the reply.
