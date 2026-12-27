---
name: validation-procedure
description: Forms and keeps the validation procedure - the script by which a product is tried with its users or in their work -, such as the guide of a usability session, the scenario of a pilot, the tasks given to beta testers or a validation test specification, what it holds, its states, how it is checked, and an example. Use when tasks or questions for users, a session guide, a demo in which the users try the product themselves, or instructions for beta testers are written, tried out or changed; when participants were led, or their results cannot be compared. Not for the steps of a test against requirements, choosing whom to try the product with and when, nor for what a trial showed.
metadata:
  sdlc-refines: validation
  sdlc-level: work-product
---

# Validation procedure

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `validation` for its work product, the validation procedure - "the procedure" below, by which each trial shows the same thing.

## Purpose

It takes the form those who perform it use, such as a page with a script or a message to beta testers; a validation test specification is this work product.
By it whoever conducts the trial knows what to say, what to do and what to write down, so that the product, and not they, produces the result.
It serves the outcomes validation performed and evidence provided.

## Before the work

1. Where the rules of `validation` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a procedure | `references/elements.md` |
| the work itself tries out or retires a procedure, or changes one already ready | `references/states.md` |
| a change in the procedure reaches another document, or a change elsewhere reaches the procedure | `references/relations.md` |
| you form a procedure and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | what is tried, in which version; the day of the procedure; who conducts, who writes; the criteria, or the plan that holds them |
| Before each session | the state of product, data and devices |
| Said at the start, word for word | what is tried, what is recorded, what they agree to |
| Tasks, a table | for each: the words the participant gets; what shows that it is done |
| While they work | what is answered; when help is given and how that counts; when one stops; what is written down |
| Afterwards | the questions, word for word; what is put back, handed on or deleted |

- Where people try it alone, such as in a beta, write the message they get: the situation, what to do, what to send back, also when they gave up.
- Where there are no tasks, such as in a run beside the old system, put steps in their place.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the procedure by the tasks of `validation`; the rules below add what it takes to write the procedure well.

- Where nobody has set what counts as success, have it settled before the first session.
- Give the participants the goal, not the path, where they are to find the way themselves, and use none of the words they have to find on the screen.
- Take the situation of a task from their work or life, with every fact it needs, such as the days.
- Say from what moment to what moment a time is taken; where it counts, neither ask them to think aloud nor talk with them during the task.
- Judge a task by the state of the product, not by their saying so, and do not tell them whether it is done.
- Where a task teaches the way to the next, you should put first the one that counts, or change the order between participants.
- Have whoever conducts stay silent while a participant thinks; answer a question about the product with a question back.
- Settle after what time or at what sign help is given, the same for everyone, and count a task done with help apart.
- Count a failure of the product as a result; settle what is done where only the environment fails.
- Where a task builds on the one before, bring the product into the state it needs, the same for everyone.
- Have what was done and said written down apart from what the observer concludes.
- You should ask what they did and expected, not whether they liked it or would use it.
- You should use made-up data unless the trial needs their own.
- Before the first session, try it out whole with somebody who does not count.

Where you change a procedure:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change one that is ready by the transition Revise of `references/states.md`.
Where sessions by it have counted already and the change can alter the result, keep the results before and after apart, and tell the user where those left are too few for the criterion.

Where you judge a procedure made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; what the participants hear may name it.
2. Take out what whoever conducts the trial or takes part cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Read aloud what the participants hear or read: no word gives away the answer hoped for, or how a task is done where they are to find out.
4. See that from what is written down one can tell for each criterion whether it is met.
5. See that another person could conduct the trial by it alike, and that what the participants are told of help, of stopping and of the recording is what the procedure then does.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the procedure; what the user has to know of that goes into the reply.
