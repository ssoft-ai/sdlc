---
name: configuration-management-plan
description: Forms and keeps the configuration management plan, a change management plan, policy or procedure included - the rules a project sets for its configuration items, branches, versions, commits, merges, change control and releases -, what it holds, its states from draft through approval to replacement, how it is checked, and a typical form of it. Use when the rules for branches, their names, tags, versions, commits, merges or releases are written, changed or found missing, such as in a contributing guide; when a branch builds on an unmerged branch or a published branch is to be rewritten and the project has no rule on it; when what the plan must hold or its state is in question. Not for making a commit, a branch or a merge under the rules in force, nor for the plan of a release.
metadata:
  sdlc-refines: configuration-management
  sdlc-level: work-product
---

# Configuration management plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `configuration-management` for its work product, the configuration management plan - "the plan" below: the rules by which a project names its items, brings changes into them, releases them and keeps their history.

## Purpose

It takes the form the project keeps its rules in, such as a page, a section of the project plan, or the guide for contributors with the settings of the version control system and its host; a policy or a procedure of change management is a form of it.
Whoever changes the project, the agent included, sees by it what to do next, whoever approves what to look for, a supplier how its items are taken over.
It serves the outcomes items managed, baselines established and requirements distributed.

## Before the work

1. Where the rules of `configuration-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a plan | `references/elements.md` |
| the work itself approves, revises, replaces or withdraws a plan, or changes one already approved | `references/states.md` |
| a change in the plan reaches another document, or a change elsewhere reaches the plan | `references/relations.md` |
| you form a plan and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title and opening | what the rules cover and what stays out; whether they are proposed, or approved by whom, since when; who sees that they are followed, where named |
| From a request to the baseline, numbered steps | up to closing the request: the line a change starts from and its name; how its record is worded; what has to pass; who approves; how it is combined |
| When it goes otherwise | for a change that is urgent, failed or rests on one not yet merged: what to do, who decides |
| A release, steps, where the project makes them | what has to be true before; how the version is named; who makes it, who approves; where one reads what it holds |
| Access and keeping, a few lines | who grants access; where items and history lie; backup, restoring and how long kept, where settled |

- Put a rule into the step where one needs it, not into a list.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the plan by the tasks of `configuration-management`; the rules below add what it takes to write the plan well.

- Before you write a rule, establish the practice from the history, the settings and the other rules of the project; ask where they contradict each other, and propose, marked so, what they leave open.
- Where the work meets a question no plan answers, propose a rule for the case, and the forming of a plan.
- You should keep it to what the project needs, such as a few lines for a few people.
- Ask for no more hands than there are: where nobody else can approve, say what stands in for that, such as the pipeline.
- You should have a tool enforce a rule where one can, such as a protected branch, and name it with the rule.
- You should name a line by the result of its work, with any request it serves.
- Give each line that stays open a purpose no other serves, and say how a correction made on one reaches the others.
- Say which published lines may be rewritten, by whom and until when; let a baseline be rewritten only on a decision.
- Let the urgent way shorten the waiting, never the record, and say what is made up for by when.
- Have a failed change taken back or corrected by a new one, and say what cannot be taken back so, such as data already converted.
- Say how a version is numbered, and what raises which part; let a published version never be moved or used again.
- Say what holds for work begun before a new rule, such as open lines and existing tags.
- Say when items and records are held against each other, by whom, and what becomes of a gap; or that this is not needed.

Where you change a plan not yet approved:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change an approved plan by the transition Revise of `references/states.md`.

Where you judge a plan made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a step may name a limit another part explains.
2. Take out what whoever works by it cannot use: a person who has no part in it, the setup of a tool they only use, a story of the past beyond the few words a rule needs as its reason.
3. Take a change, an urgent one and a failed release through it as a newcomer: nothing has to be asked.
4. Hold it against the settings of the tools and the other rules of the project, and name each difference.
5. See that whoever relies on a baseline hears of each.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the plan; what the user has to know of that goes into the reply.
