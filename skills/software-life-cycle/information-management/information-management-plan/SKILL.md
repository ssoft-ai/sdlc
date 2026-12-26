---
name: information-management-plan
description: Forms and keeps the plan of a project's documentation and other information - which documents, pages and records it keeps, where, in what form, for whom, who writes and approves them, when they are reviewed and how long they are kept -, such as a page on documentation in the rules for contributors, a documentation plan for a customer or a knowledge management plan, what it holds, its states, how it is checked, and an example. Use when how a project keeps its documentation is set, cleaned up or changed; when the documents a project or a release has to deliver are listed and dated; when it is asked where something belongs or who approves it. Not for writing a single document, for the configuration of the product, nor for how libraries, components and other parts made for reuse are taken in, versioned and retired.
metadata:
  sdlc-refines: information-management
  sdlc-level: work-product
---

# Information management plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `information-management` for its work product, the information management plan - "the plan" below: which information the project keeps, where, and who keeps it true.

## Purpose

It takes the form the project keeps its rules in, such as a section for contributors, or a document for the acquirer.
Whoever writes sees where a thing belongs, whoever looks something up which text counts.
It serves every outcome of `information-management`.

## Before the work

1. Where the rules of `information-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a plan | `references/elements.md` |
| the work itself puts in force, drops, replaces or ends a plan, or changes one in force | `references/states.md` |
| a change in the plan reaches another document, or a change elsewhere reaches the plan | `references/relations.md` |
| you form a plan and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project or an agreement sets another form; give only the part asked for, such as the documents of a delivery.

| Part | Holds |
|---|---|
| Title and a line | what the plan covers; since when it holds, or "draft"; who decides, where named |
| Items, a table | for each kind: what it tells whom, where it is kept, who keeps it true; for a document owed by a day also what it has to meet, who writes and accepts it, each by when |
| What holds for all | which counts where two differ; how items are written; how one is changed, reviewed and approved; how its readers learn of it; what must not stand in it; what keeps it from loss |
| Upkeep | when, by whom; how long an item is kept, who decides that it goes |
| Moving, a table, while items move | what becomes of each item, who, by when |

- Put what holds for a single kind into its row, except how long it is kept.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the plan by the tasks of `information-management`; the rules below add what it takes to write the plan well.

- Start from the items there are and the questions people ask; keep what works.
- Propose to merge or end items that tell the same or nobody reads.
- You should place an item where its subject is changed.
- Place an item where each of its readers can open it; for one needed in a failure, such as a runbook, plan a copy that can be reached then, and what renews it.
- You should have what a tool can derive, such as a list of commands, generated.
- Name as the keeper a single person or role, or whoever makes the change that would make the item wrong, never "the team".
- Have a record, such as minutes, kept as it was, not brought up to date.
- You should tie the looking through to an event, such as a release.
- Count the time a record is kept from an event, such as the end of a contract.
- Plan the draft of a document owed by a day early enough to be read, corrected and read again.
- You should give a small project a table and little more.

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

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name what matters most.
2. Take out what its readers cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Go through the items there are: each has a row with a keeper, or goes by the plan.
4. See that each group of readers finds what it needs, and that each document the agreement, the requirements or the organization ask for has a row.
5. Hold it against the configuration management, the project and the information security plan, where there are any.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the plan; what the user has to know of that goes into the reply.
