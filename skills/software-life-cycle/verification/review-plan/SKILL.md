---
name: review-plan
description: Forms and keeps the review plan - which reviews are held of what, when, against which criteria, by whom, how each begins, goes and ends, how much time it takes and what is recorded -, for the technical reviews of a project, its management reviews and the reviews of its quality, such as a table of the reviews on the way to a release, a schedule of design, code or gate reviews or the page that says how a team prepares its reviews, what it holds, its states, how it is checked, and an example. Use when reviews are set up, scheduled, moved or left out; when reviewers are to be found, or it is asked who reviews what, how they prepare and when a review may begin or is passed; when the figures of reviews, such as hours and findings, are to be collected. Not for carrying out a review, for the minutes of one, for a meeting that judges nothing, for audits by someone independent, for planning tests, nor for the way every single change is reviewed.
metadata:
  sdlc-refines: verification
  sdlc-level: work-product
---

# Review plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `verification` for its work product, the review plan - "the plan" below: which reviews are held of a work, its progress and its quality, and how.

## Purpose

It takes the form the project plans in, such as a table in the project plan.
By it reviewers know when they are needed and for how long, and the makers what to have ready.
It serves the outcome technical reviews held, and for the other reviews the outcomes of the process that holds them.

## Before the work

1. Where the rules of `verification` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a plan | `references/elements.md` |
| the work itself puts a plan in force, completes or drops one, or changes one in force | `references/states.md` |
| a change in the plan reaches another document, or a change elsewhere reaches the plan | `references/relations.md` |
| you form a plan and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | what it covers; its version and state; what the reviews are to find |
| Reviews, a table by their days | for each: what is reviewed, down to its part or version; what it is measured by; what has to be there before it begins; the day, event or interval; who leads, who reviews, with the hours each needs beforehand; once held, its result |
| How they go | for every review: when the material comes; what is done alone or together; when it is passed, and who decides; how findings are weighed, who corrects them by when, who sees to it; where the record stands |
| If it goes otherwise | what happens, where settled, when somebody cannot come, the material is late or a review is not passed |
| Not reviewed | what a reader would expect here, and why it is left out |

- For a small team, the table and a few lines are enough.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the plan by the workflow of `verification`; the rules below add what it takes to write the plan well.

- Plan a review where a fault would be costly and can be seen by reading; leave to tests and tools what they find better.
- Set each review before others build on the work, with time to correct after it.
- Where a work is large, have its first part reviewed before the rest is made the same way, the rest in parts one can read at a sitting.
- Reckon the hours from the amount to be read and the pace of earlier reviews, or propose one, such as 200 lines of code an hour.
- Name the few who can judge the matter, from outside where nobody at hand can, and what each looks for.
- Have nobody review, or decide alone on, what they made.
- Mark a day as proposed until the reviewer has agreed to it and its hours, and tell the user whom to ask.
- Measure by questions such as "What if it stops halfway?", not "Is it good?".
- Where what has to be there is missing, move the review.
- Let a review pass by the gravity of the findings open, not by their number or the day.
- You should have remarks written alone, and meet only over differences.
- You should keep a review of the progress apart from one of the matter, as few tell of faults where dates are at stake.
- Where a part is added after its review, or changed beyond what a finding names, enter a review of it.
- Asked about a review, give its day, its people and what has to be there first.

Where you change a plan:

- Put what is new where the old stood, and take the old out; a review held stays with its result.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a plan in force by the transition Revise of `references/states.md`.
Enter at once, with the reason, a review moved or left out.

Where you judge a plan made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; what holds for every review stands below the table.
2. Take out what its readers cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. See that each great risk reading can show has a review, or stands under Not reviewed.
4. Add up the hours of each, for correcting too, and ask whether they have them.
5. Suppose each review finds something grave: the plan tells who does what, and whether the next date holds.
6. Hold the days against the project and release plans.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the plan; what the user has to know of that goes into the reply.
