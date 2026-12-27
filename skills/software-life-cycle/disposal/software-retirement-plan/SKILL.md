---
name: software-retirement-plan
description: Forms and keeps the software retirement plan - how a product, a service, a version or a part of it is taken out of use, until when it is supported, what takes its place, who is told, what becomes of the data and the documents, and in which steps it is shut down -, such as a sunset plan or a decommissioning checklist, what it holds, its states, how it is checked, and an example. Use when software is to be shut down for good, withdrawn, archived or replaced for good; when it is asked what has to be done before a server, a service or a repository can go; when such a plan is reviewed, approved or called off. Not for deciding whether to retire it, moving it to a new platform, removing code inside a product that lives on, nor for the message to the users.
metadata:
  sdlc-refines: disposal
  sdlc-level: work-product
---

# Software retirement plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `disposal` for its work product, the software retirement plan - "the plan" below: how software is brought to its end without harm to those who relied on it; also called a disposal plan, a sunset plan or a decommissioning plan.

## Purpose

It takes the form the project plans in, such as an issue with a checklist or a page.
Whoever relies on the software sees by it until when, and what to use then; whoever carries it out what to do in which order; whoever decides what is lost for good, and when.
It serves the outcomes constraints provided and elements disposed.

## Before the work

1. Where the rules of `disposal` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a plan | `references/elements.md` |
| the work itself approves, completes or drops a plan, or changes one already approved | `references/states.md` |
| a change in the plan reaches another document, or a change elsewhere reaches the plan | `references/relations.md` |
| you form a plan and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a few lines | what goes, down to the version, and what stays; once approved, when and by whom, and until then that it is proposed; why, where readers do not know |
| Who relies on it, a table | each user and system, and how one knows; what they go over to; where settled, by when; who sees to it |
| Steps, a table | in order, with notices, end of new use and support: when, what, who; by what one sees that it is done; how it is taken back, or that it cannot be |
| Only if, a few lines | what has to hold before a step that hurts or cannot be taken back; who decides where it does not |
| What becomes of the rest, a table | each kind of data, code and document: moved, kept or destroyed; where settled, by which rule, where, until when, who can open it |

- For a small team's tool, its users and the steps in a list suffice.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the plan by the tasks of `disposal`; the rules below add what it takes to write the plan well.

- Where it has a log or traffic, find out there who uses it, over a time that holds its rarest use, such as the end of a year, not only from who is known.
- Look also for what it does unasked, such as a nightly export, a mail or a copy others read.
- Where somebody may still rely on it, switch it off for a time in which it can come back at once, before the first step that cannot be taken back; let that time hold the next use you expect, such as the end of a month.
- You should plan a short, announced switching off well before the end, at an hour when users notice, to find those who did not answer.
- Have the switched-off software answer with where to go, not with silence or an old result.
- Name what the replacement does not do, and switch off for good only when each user found has worked with it, or knows that there is none.
- Put the steps that cannot be taken back last, mark them, and remove nothing a later step or the way back needs.
- Have something read back from the archive, without the software that goes, before the original is destroyed.
- Destroy no data before its time of keeping ends; name the copies too, such as backups, logs and those with others, and when each goes.
- Take its names, accounts, keys, jobs, contracts and licences into the steps: others can take over an address left pointing at nothing, and a contract has a last day of notice.
- Hold the days against the agreements, the support promised and the replacement.

Where you change a plan not yet approved:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change an approved plan by the transition Revise of `references/states.md`; a step may be marked as done without that.

Where you judge a plan made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a condition may name its step.
2. Take out what those who carry it out, decide or rely on the software cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. See that each user and each system has a way to go, or is told that there is none.
4. Go through the steps in thought: each has what it needs, and until the first that cannot be taken back the software can come back as the plan says.
5. Take each thing the software has or leaves: the plan says what becomes of it.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the plan; what the user has to know of that goes into the reply.
