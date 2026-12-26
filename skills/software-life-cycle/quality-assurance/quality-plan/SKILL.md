---
name: quality-plan
description: Forms and keeps the quality plan, or quality assurance plan - which quality a project aims at, by which checks, reviews and audits it is assured, by whom, at which points and with what record -, such as a section on quality in the rules for contributors or a document for a customer, what it holds, its states, how it is checked, and an example. Use when a project is to say how it assures its quality, what has to pass before a merge or a release, or who may let something through; when a definition of done, quality criteria or quality gates are set or changed; when a customer asks for a quality plan. Not for planning the tests of a release or the single reviews on the way to it, the quality policy of an organization, nor for the result of a check.
metadata:
  sdlc-refines: quality-assurance
  sdlc-level: work-product
---

# Quality plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `quality-assurance` for its work product, the quality plan - "the plan" below: how a project assures that its products and its work meet their requirements; also called a quality assurance plan or a quality management plan.

## Purpose

It takes the form the project keeps its rules in, such as a section of the rules for contributors or a document for the acquirer; the strategy and the quality criteria may stand in it or apart.
It tells whoever makes something when it is good enough, whoever checks what they may stop, and whoever pays what they can rely on.
It serves the outcome procedures implemented.

## Before the work

1. Where the rules of `quality-assurance` are not in the conversation, load that skill first.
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
| Title, with a line below it | what the plan is for; version and state; who answers for it |
| Goals, a table | each quality aimed at; how one sees that it is reached; where settled, what is done, by whom, when it slips |
| Checks, a table | each occasion, such as a merge or a day of the month: what has to hold, to be answered with yes or no; who checks it; the record it leaves |
| Letting through, a few lines | who lets a change or a release go on; where settled, who may let it pass with a check left open, on what ground, written where |
| What is found, a few lines | where a problem goes, how the way of working learns from it; how long records are kept |

- For a definition of done, list only the checks of its occasion; for a small project, a short list of goals and checks is enough.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the plan by the tasks of `quality-assurance`; the rules below add what it takes to write the plan well.

- Establish first what the project checks already, from the settings of the pipeline and the latest merges.
- Refer to a rule that stands elsewhere, such as in the coding standard, and do not tell it again.
- You should take the goals from the problems the project has had and from what its users rely on; a figure of the work, such as the coverage, can be reached without the quality.
- Where a goal cannot be measured, say by whose judgement it is reached.
- Where a goal is promised to somebody, propose what is done before the promise is broken.
- You should know for each check which kind of problem it finds, and propose none that finds what another does.
- You should have a tool check what a tool can, at the earliest point where the problem shows.
- Where a check fails now and then without a fault, let it stop nothing until it is corrected, and propose by whom, by when and what checks the same meanwhile: people learn to pass it by.
- Ask who checks the work of whoever checks all others, and who stands in when they are away.
- Write only what the project is going to do; for a new check, propose who makes it and from when.
- Where the plan goes to a customer, promise only what a record will show: they can audit every sentence.
- Say whether whoever checks may hold the work back, and name to whoever decides what the plan leaves unchecked.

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

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a check may name a goal.
2. Take out what those who work by the plan cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. See that each goal has a check that can show whether it is reached.
4. See that whatever stands as done now is done, by the latest records.
5. Take an urgent change at night and a release with a check left open: the plan says whether they may pass, by whose word and what is made up for, or you ask the user.
6. Hold the plan against the agreements, standards and policies it has to follow.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the plan; what the user has to know of that goes into the reply.
