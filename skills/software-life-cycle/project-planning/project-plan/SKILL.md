---
name: project-plan
description: Forms and keeps the project plan, also called a project management plan or development plan - what a project, a release or a feature is to achieve, by which tasks, by whom, when, with what and at what cost -, such as a task list in an issue, a page with the milestones of the work or a plan agreed with a customer, what it holds, its states, how it is checked and changed, and an example. Use when a plan, a schedule, a network diagram, a breakdown or an estimate of the work is written, reviewed, changed or closed; when work is to be split into tasks; when it is asked how long work will take. Not for what a release contains and how it is rolled out, nor for reporting progress.
metadata:
  sdlc-refines: project-planning
  sdlc-level: work-product
---

# Project plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `project-planning` for its work product, the project plan - "the plan" below: what a project or a piece of it is to achieve, and by which work, by whom, when and with what.

## Purpose

It takes the form the project keeps its plans in, such as a list of tasks in an issue, a page, a board of the tracker or a document for the acquirer; the breakdown, the schedule, the estimates and the budget are parts of it.
Whoever does the work sees in it what is theirs and what waits for it, and whoever answers for it, in time, that a day will not hold.
It serves the outcomes plans defined, roles defined, resources requested and plans activated.

## Before the work

1. Where the rules of `project-planning` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, you plan a project whole, or you review a plan | `references/elements.md` |
| the work itself puts a plan in force, drops or ends it, or changes one in force | `references/states.md` |
| a change in the plan reaches another document, or a change elsewhere reaches the plan | `references/relations.md` |
| you form a plan and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the agreement or the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | what is planned; its state and day; who decides on it and on changes |
| Goal, a few lines | why, and what one can see to be true at the end; what a reader could miss in it; the day promised |
| Tasks, a single table | in the order of the work: the result, who, how much work, what it waits for, by when; purchases, decisions, the work of others and the reserve are rows too |
| What could move the end | each assumption or danger, with its sign and what is done then |
| How we work, a few lines | where there are stages, what has to be there before the next; where settled, who compares the plan with the work, how often |
| Money | where some is spent: for what, how much, once granted, by whom |

- For a piece of a few days, the goal and the tasks are enough.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the plan by the tasks of `project-planning`; the rules below add what it takes to write the plan well.

- You should begin with the results and derive the tasks from them.
- Name for each task a result somebody else can check; you should make it so small that this shows within days.
- Look for the work nobody named, such as environments, conversion of data, documentation, review, corrections after the test, rollout and the answers of others.
- You should have whoever does a task estimate it; mark your own number as a guess, give a range, and say what it rests on.
- Reckon the days from the work, the order and the hours each performer has beside other work, holidays and absences.
- You should put first what is least known and what most other tasks wait for.
- Name the tasks whose delay moves the end; count those too that wait only for the same person.
- Keep the reserve in a single place before the day promised, not in each task.
- Where a day is given from outside, say what can be done by it and what cannot; shorten no estimate, test or review to reach it.
- For what comes from outside, take the day from whoever brings it, and set an earlier one on which somebody asks.
- Where the work takes months, plan the next stage by tasks and the later ones by results, with the day their tasks are planned.
- Where somebody has not agreed to their task, mark that as open.

Where you change a plan not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Mark the state of a task, or its real day, beside the day planned, which stays.
Change the goal, the content or a day of a plan in force by the transition Revise of `references/states.md`, and tell each performer what is different for them.
Where the work falls behind, propose less content or a later day before more people, who at first slow it.

Where you judge a plan made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the goal may name the day promised.
2. Take out what whoever works by the plan cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. See that the tasks together bring the goal, and that each serves it.
4. Go through the days: no task begins before what it waits for is there, and nobody has more than they can do.
5. Hold the days, the content and the duties against the other plans in force.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the plan; what the user has to know of that goes into the reply.
