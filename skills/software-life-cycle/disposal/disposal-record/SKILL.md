---
name: disposal-record
description: Forms and keeps the disposal record - what was switched off, deleted, destroyed, archived, handed on or kept when a product, a system, a device or data was taken out of use, when, by whom, on whose decision, how it was confirmed and what is still left where and until when -, such as the log of a decommissioning, a list of removed accounts, keys and copies, a certificate of the erasure or destruction of media or the note that a customer's data were deleted, what it holds, its states, how it is checked, and an example. Use when things are removed for good and it has to be shown later; when it is asked whether something was really deleted, what is still there of a retired system, where its data went or whether nothing harmful is left; when something thought removed turns up again. Not for proposing or planning a retirement, for telling users of it, for taking over a system by its users, for the everyday deletion that a rule of storage carries out, nor for the changes of a product that goes on.
metadata:
  sdlc-refines: disposal
  sdlc-level: work-product
---

# Disposal record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `disposal` for its work product, the disposal record - "the record" below: what became of each thing when a system, a part of it or its data went out of use.

## Purpose

It takes the form the project keeps its records in, such as a page beside the retirement plan or a comment in an issue.
Somebody who was not there can tell by it what is gone, what is left, and whether it can do harm.
It serves the outcomes elements disposed, environment restored and reports available.

## Before the work

1. Where the rules of `disposal` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, such as what was learned for the next time, or you review a record | `references/elements.md` |
| the work itself completes, stops, reopens, closes or corrects a record, or a day for something left has come | `references/states.md` |
| a change in the record reaches another document, or a change elsewhere reaches the record | `references/relations.md` |
| you form a record and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the agreement or the project sets another form.

| Part | Holds |
|---|---|
| Title, with a few lines | what was disposed of, with its version or place; whether that is complete, since when; who decided on it, when; who keeps the record |
| What was done, a table | for each action: the day, the thing, what was done with it, by whom, what shows it; who answers now for what was handed on |
| Otherwise than planned | what was done otherwise, turned up or was left out, and why |
| Nothing harmful left | what was tried to reach what is gone, from where, by whom, with what result |
| What is left, a table | for each thing, backups included: where, who reaches it, why it is kept, until when, who removes it then |

- For a small thing, such as the data of a customer deleted on request, some lines in its issue are enough.
- Where a tool keeps who did what when, refer to it, and add what it lacks.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the record by the tasks of `disposal`; the rules below add what it takes to write the record well.

- Enter each action when it is done, with what was seen, not at the end from the plan.
- Write that something is gone only after you have looked for it where it was, with rights that would show it: "not found" can also mean "not allowed".
- Before a thing is destroyed, note what identifies it, such as its number or a count: afterwards nobody can.
- Of something archived, enter what was read back, before the original goes.
- Follow each kind of data to its copies, such as backups, test systems, exports, old versions in the storage and the computers of people.
- Of copies that end by themselves, such as backups, say on which day the last is gone, and who deletes the data again where one is restored before that.
- Of a key or a password, enter that it was withdrawn where it was accepted: deleting a copy leaves it valid.
- Enter each medium by its number, with how its data were destroyed; where somebody else destroys it, hold their paper against the numbers handed over.
- Look for what still knows the thing, such as an address that points to it, which a stranger could take over, a script that would set it up again, alarms, emergency plans and contracts.
- You should have somebody other than whoever removed it try to reach it from outside.
- Keep out what was deleted: passwords, keys, the data, and the name of whoever asked for the deletion of theirs; a number is enough.
- To a question whether something is gone, answer with the day and what shows it; where the record does not say, look, and do not conclude from the plan.

Where you add to a record still open:

- Enter a further action below the others, which stay.
- Bring the title, the backups and what is left in line with it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a complete record by the transitions Follow up, Correct and Reopen of `references/states.md`.

Where you judge a record made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the lines below the title may name what matters most.
2. Take out what its readers cannot use: a person who has no part in it, an amount they do not decide on, a story beyond what was done and why it departed from the plan.
3. See that each step of the plan has its action, or the reason it was left out.
4. Try from outside to reach a sample of what is said to be gone.
5. See that each thing left has a person, and a day or a reason.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the record; what the user has to know of that goes into the reply.
