---
name: ai-model-description
description: Forms and keeps the AI model description - how an AI model was built and what it can do, with the algorithm or the provider's model and why it was chosen, its data and settings, the experiments and what they showed, its test results, its limits, what it is for and not for and how it is built or called again -, for a trained model, a set of rules or a prompted language model, such as a model card, an experiment log, a page beside the training script or some lines about a prompt, what it holds, its states, how it is checked, and an example. Use when a model is trained, tuned, prompted, chosen, replaced or withdrawn; when an experiment on a model or a trial of it is written down; when it is asked how a model was made, why this one was preferred, what was tried already or whether it fits another use; when nobody has described a model in use. Not for what a model has to know of its field, for what its data hold, for how it does in use, for the verdict of its test, nor for the design of the software around it.
metadata:
  sdlc-refines: implementation
  sdlc-level: work-product
---

# AI model description

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `implementation` for its work product, the AI model description - "the description" below: how a version of a model came to be, and what one has to know to use it rightly.

## Purpose

A model can be a trained one, a set of rules, or that of a provider with its prompt.
The description refers to what a tool records.
By it others judge whether the model fits their use, and whoever goes on knows what was tried.
It serves the outcome model building documented.

## Before the work

1. Where the rules of `implementation` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a description | `references/elements.md` |
| the work itself releases, replaces, withdraws, drops or takes back a version, or changes one released | `references/states.md` |
| a change in the description reaches another document, or a change elsewhere reaches the description | `references/relations.md` |
| you form a description and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a few lines | name, version, state; where it lies; who answers for it; what it is for and not for; what goes in and out |
| What it consists of, a table | each part with a say in the answer, such as weights, a prompt, a threshold or a provider's model: its version, what it was made from, its settings |
| What was tried, a table | for each experiment: change, result, conclusion; above it data and measure, below it why one was taken |
| How well it does | the test against what is required, by kind of case, with data and number of cases |
| Where it errs | for each weakness: whom it harms, what is done about it |
| Making and running it | what it takes; whether the same comes out, and until when; where the inputs go; how one finds what gave an answer |

- For a prompt or a few rules, some lines beside them are enough.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the description by the workflow of `implementation`; the rules below add what it takes to write the description well.

- Enter each experiment when it is made, failed ones too, with the values its files show, and look through them before you make another.
- Compare results only where data and measure agree.
- Call a result no test where its cases had a part in training, tuning, the prompt or the choice between candidates.
- Give the kinds of error apart, such as missed and false alarm; beside a single share, set what always giving the commonest answer would reach.
- Give counts, say what few cases leave open - none of 60 can still mean 1 in 20 - and where they differ from those in use.
- Name a provider's model by its dated version; where it has none, give the day of each result.
- Where the answers to an input vary, give several runs.
- Answer how a model was made from the description, with its version; where it does not say, say so and what would tell, and neither guess nor ask the model.
- Call no score a probability unless checked, nor the reason a language model writes the cause of its answer.
- Where data of people or secrets went in, say whether the model can give them away, and how that was tried; show none.
- Change no part with a say in the answers under the name of a released version.
- Before you say yes to another use, hold weaknesses and terms against it, and have it tried on such cases.

Where you change a description not yet released:

- Put what is new where the old stood, and take the old out, but leave each experiment.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Correct a released one by the transition Correct of `references/states.md`; where the model changes, form a new version by Revise.

Where you judge a description made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a weakness stands under Where it errs alone.
2. Take out what its readers cannot use: a person who has no part in it, a detail the files show, how an experiment went beyond its row.
3. Hold versions, settings, rules and prompt against the model that answers.
4. Build or call it by the last part: the results come out, and the choice follows from the experiments.
5. Look for test cases in the training data and the prompt, and in the logs for experiments left out.
6. See that wrong answers known from test and use show under Where it errs.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the description; what the user has to know of that goes into the reply.
