---
name: configuration-status-report
description: Forms and keeps the configuration status report - which items make up a product and in which versions, what state they, their baselines, changes and releases are in, and how releases differ by their items -, what it holds, its states from draft through issue to correction, how it is checked, and a typical form of it. Use when it is asked what is released, installed or running in which version, what a release is built from, which changes are approved, made or still open, what differs between releases, tags or environments, or where the current version of an item is kept; when a list of the components of a product, such as a software bill of materials, is to be made. Not for how a product is meant to be put together and set, for the progress of the work, nor for telling users what a release changes for them.
metadata:
  sdlc-refines: configuration-management
  sdlc-level: work-product
---

# Configuration status report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `configuration-management` for its work product, the configuration status report - "the report" below: the state of the configuration as of a date.

## Purpose

It takes the form the question needs, such as an answer to a question on a version, a list of the components of a release, a comparison of releases or environments, or a report made regularly.
Its reader rests a decision on it, such as whether to update, to deliver or to look for a fault, without searching the tools that hold the configuration.
It serves the outcomes status maintained and audits performed.

## Before the work

1. Where the rules of `configuration-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a report | `references/elements.md` |
| the work itself issues a report the project keeps, or corrects one already issued | `references/states.md` |
| a change in the report reaches another document, or a change elsewhere reaches the report | `references/relations.md` |
| you form a report and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | what is covered; the day and hour it holds for; drawn from where, by whom |
| Opening, a few lines | the answer; what does not fit, contradicts a record or could not be found out: why, what comes of it, what is known instead |
| Items, a table | each item with its version, its status where that differs, and where it is kept; in a comparison a column for each side |
| In use, a table | each place of use covered, with the version that runs there; where something ends, what has to happen there before, and who tells them |
| Changes, a table | those asked for or altering what is covered: state, items altered |

- In the answer to a question, give only what it needs, with the hour and what could not be found out.
- Give a list of components in the format its receiver reads, such as SPDX or CycloneDX.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the report by the tasks of `configuration-management`; the rules below add what it takes to write the report well.

- Take each version from the item itself, the registry or the running system, not from memory, a plan or the title of a release.
- Where the report says what is in use, ask each instance there: an update can have stopped halfway.
- Take all data at the same moment, or give the hour with those taken at another.
- Name a version by what cannot move, such as a commit or the digest of an image; a branch or `latest` names something else tomorrow.
- Call a change released only where the release holds its commit, not because its issue is closed, and keep approved, merged, released and in use apart.
- In a comparison show what differs, and say of the rest that it is the same; hold contents against each other, as the same version can be built twice.
- Where two places behave differently, compare the settings, the schema and the data they start from too; of a secret setting say only whether it is the same.
- List the components from what was built, those that come in through others, the base image and copied code included.
- Where a record and the item disagree, give both, and say which is wrong where that is known; bring neither in line on the way.
- Where the report serves to end something, such as the support of a release, name each who still depends on it, not only the places the project runs.
- You should have a report asked for again and again made by a tool.

Where you change a report not yet issued:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Correct an issued report by the transition Correct of `references/states.md`.

Where you judge a report made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name what a table shows.
2. Take out what its readers cannot use: a person who has no part in it, the progress of the work, a story of the past beyond the few words a rule needs as its reason.
3. See that no item the report covers is missing, by the record of the configuration or the product itself.
4. Take each version from its source once more; somebody else would come to the same.
5. See that the reader learns from the opening alone whether they can go on, and what is in doubt.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the report; what the user has to know of that goes into the reply.
