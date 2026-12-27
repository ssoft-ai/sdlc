---
name: configuration-record
description: Forms and keeps the configuration record - the record of the configuration items and their changes, the change history, the change control record and the release record among its parts, kept such as in a configuration management database - each item with its versions and status, the baselines, each change with its reason and authority, the releases and the actions on the items; what it holds, its states, kept and archived, how it is checked, and a typical form of it. Use when an item, a version, a baseline, a change and its approval, a release, a delivery, a backup or an audit result is recorded, corrected or looked up in the configuration record; when work is divided into changes and each is described, such as in commits; when what the record must hold or its state is in question. Not for what became of each thing at a retirement, the configuration status report, a changelog or release notes, nor for proposing, deciding, making or releasing a change.
metadata:
  sdlc-refines: configuration-management
  sdlc-level: work-product
---

# Configuration record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `configuration-management` for its work product, the configuration record - "the record" below: which version of each item is in use, what was changed, why and on whose word, and what was done with the items.

## Purpose

It takes the form the project keeps this in: the history of its version control system with its tags and reviews, a register or a configuration management database, alone or together; the change history, the change control record and the release record are parts of it.
Somebody who looks for a fault sees by it what changed and why, whoever audits on whose word, whoever restores what they need to get a version again.
It serves the outcomes items managed, baselines established, changes managed, status maintained, audits performed and releases approved.

## Before the work

1. Where the rules of `configuration-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| a change made is entered in the record, such as by a commit, or such entries are reviewed | `references/changes.md` |
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a record | `references/elements.md` |
| the work itself opens, archives, retrieves or deletes a record, or corrects or removes an entry others rely on | `references/states.md` |
| a change in the record reaches another document, or a change elsewhere reaches the record | `references/relations.md` |
| you form a record kept apart, such as a register, and the project sets no form of its own | `references/example.md` |

## Form

Fill in the form the project sets.
Elsewhere, a change in a version control system needs only its message: a first line with what the change does; below it, unless that says it all, the reason and what the change does not show; last, its request, where known.

Only a record kept apart, such as a register, takes these parts:

| Part | Holds |
|---|---|
| Title and opening | what it covers, who keeps it, its day; what is in use, what comes next |
| Items, a table | for each: its version in use, a newer one, where it lies; the source of a part from outside |
| Changes under way, a table | for each: what, for which request; any decision, by whom, when; the version before and after; how far it is |
| What was done, a table | the day, the event, such as a baseline, a release, a delivery, an audit, a disposal; who; where its record lies |
| Getting a version again | from what, by which build; how one sees that it is the same |

- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the record by the tasks of `configuration-management`; the rules below add what it takes to write the record well.

- Refer to what the history, the tags and the reviews show, and do not copy it into a register.
- Take an entry from what shows the event, such as the server, the tag or the digest, not from the plan or the request.
- Enter an event when it takes place, with its own day.
- Name a version so that one gets exactly that again, such as by a tag, a hash or a digest, not as "latest" or "current".
- In a record kept apart, name with each decision who took it and when; where nobody is found who did, enter that and tell the user.
- Where the product differs from the record, find out which is meant before you change either; enter a change nobody decided on as found.
- Keep a rejected change with its reason, and with a request those that asked for the same.
- In a record kept apart, name for a version what else it takes to build it, such as the compiler, the settings and the parts of others.
- Enter where a password or a key is kept, never the thing itself.
- You should keep the data of each state, the earlier ones included, so that one can find them, put them together, and confirm that they are right, timely, whole and safe.
- You may keep a record for an item or a set of items apart.

Where you change the record:

- Add an entry for what took place and leave the former ones; bring the versions and the states up to it.
- Correct a wrong entry by a new one that names it, the reason and who raised it, unless a decision has it rewritten or `references/changes.md` lets you.
- Tell the user in the reply what changed and what follows from it.

Where you judge a record made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name what is in use.
2. Take out what its readers cannot use: a person who has no part in it, what the difference between two versions shows by itself, a story of the work, such as attempts and remarks of a review.
3. Take a version named in it and see that each part of it can still be fetched from where the record says.
4. Follow a change from the item to its request and the decision, and back.
5. Hold the versions in use against the product as it runs.
6. Find each entry where the project keeps them.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the record; what the user has to know of that goes into the reply.
