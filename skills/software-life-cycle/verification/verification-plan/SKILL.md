---
name: verification-plan
description: Forms and keeps the verification plan - what is verified against what, by which reviews, analyses and tests, by whom, when, in which environment and until which criteria are met -, a test plan and a regression plan included, what it holds, its states from draft through approval to completion, how it is checked, and a typical form of it. Use when the testing or other verification of a product, a release, a feature or a change is planned, estimated, scheduled or changed; when it is asked what has to be tested, how much testing is enough or what to repeat after a change; when a test strategy or a test plan is written or judged. Not for a plan of reviews alone, planning acceptance or trials with users, the instructions of a test, or reporting its results.
metadata:
  sdlc-refines: verification
  sdlc-level: work-product
---

# Verification plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `verification` for its work product, the verification plan - "the plan" below: how it is found out, before a product is relied on, whether it meets its requirements.

## Purpose

It takes the form the project plans such work in, such as a page, a test plan of any level or a regression test plan.
Whoever decides on the product sees in it what will not be looked for, whoever verifies what to do and by when.
It serves the outcome approach defined.

## Before the work

1. Where the rules of `verification` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| a check the plan names is a test | `references/testing.md` |
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a plan | `references/elements.md` |
| the work itself approves, completes, drops or replaces a plan, or changes one already approved | `references/states.md` |
| a change in the plan reaches another document, or a change elsewhere reaches the plan | `references/relations.md` |
| you form a plan and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | what is verified, in which version, against which requirements |
| What is checked, a table | for each thing that can go wrong, the gravest first: whom it harms and how; the check that would show it, where it runs and on what data; who does it, by when; where the result will stand |
| Not checked | what is left out, and what can happen because of it |
| Enough when | the results by which the verification is over; who hears the result, and who decides where it is missed; until when faults can still be corrected, where that is settled |
| After a change | which checks are done again after which change |

- For a small change, a few lines in its request are enough.
- Give the checks that run anyway, such as those of the pipeline, a row together.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the plan by the workflow of `verification`; the rules below add what it takes to write the plan well.

- Look first at which tests, checks and reviews the project does anyway; refer to them, and plan only what they leave open.
- Begin with what can go wrong, not with the methods, and look most thoroughly where a fault does the most harm or is likeliest, such as in new, complex or often corrected parts.
- Ask of each check whether it would fail if the fault were there; replace one that would pass all the same.
- You should take the check that is cheapest to do again among those that would show the fault.
- Do each check as early as there is something to check.
- You should have what does the most harm checked by somebody other than its maker.
- Settle when it is enough before the first result, and by what the checks show, not by a day, a number of tests or a share of the code, unless an agreement or a standard sets one.
- Keep time to correct the faults found and to check again before the product is needed.
- Where the time does not suffice, leave out what does the least harm, not what comes last.
- Name what is not checked to whoever approves the plan, before they do.
- Choose what is checked again after a change by what the change can reach, not only by what was edited.
- Where somebody outside checks a part, such as a supplier, say what they send as proof, and by when.

Where you change a plan not yet approved:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change an approved plan by the transition Revise of `references/states.md`; you may add a detail it left open, such as the day of a check, without that.

Where you judge a plan made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a check may name its day.
2. Take out what its readers cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. See that each requirement has a check, or stands under Not checked.
4. Add up the hours of each person, those for writing tests and for checking again included: they are there on those days, and so is what the check runs on.
5. Make up a set of results with a failure in it: two people agree whether it is enough, and the plan says what follows.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the plan; what the user has to know of that goes into the reply.
