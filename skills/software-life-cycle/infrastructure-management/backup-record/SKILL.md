---
name: backup-record
description: Forms and keeps the backup record - what was backed up and when, with which versions and configuration, where each copy lies, whether it succeeded, and what was restored from it, when and with what loss -, the record of recoveries included, what it holds, its states, how it is checked, and an example. Use when a backup is made, by hand or by a job, and it is written down; when it is asked whether there is a copy from before a certain day, which one to take or how old the newest is; when something deleted or broken was brought back from a copy, or could not be; when a nightly backup failed or was missed; when a copy has to be kept longer or is deleted. Not for the steps of making or restoring a backup, for where and how long copies are kept as a rule, for getting a service back after a disaster, for proof that a trial restore met its criteria, nor for a failure the customers saw.
metadata:
  sdlc-refines: infrastructure-management
  sdlc-level: work-product
---

# Backup record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `infrastructure-management` for its work product, the backup record - "the record" below: which copies there are, and what was brought back from them.

## Purpose

It takes the form the project keeps such things in, such as the list of the tool with notes, or an entry in an issue.
Whoever has lost something finds by it the copy to take, whoever looks after the backups the gaps.
It serves the outcomes elements implemented and infrastructure maintained.

## Before the work

1. Where the rules of `infrastructure-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a record | `references/elements.md` |
| a backup was made, failed, was missed, restored or found unusable, or is held longer or deleted | `references/states.md` |
| a change in the record reaches another document, or a change elsewhere reaches the record | `references/relations.md` |
| you form a record and the project sets no form of its own | `references/example.md` |

## Form

Use these parts, unless the project sets another form; refer to what the tool lists by itself.

| Part | Holds |
|---|---|
| Title, a few lines | systems covered, and those not; who keeps it, as of when; to which moments one can go back; the last trial, or that none ever was |
| Copies, a table | for each kind, or each made by hand: name; moment of the data; what is in it, and what not; version and key it needs; where it lies; what shows it to be good; until when it is kept; where the steps to restore stand |
| Not as usual, a table | for each failed, missed or held longer: why, what cannot be had, what was done |
| Brought back | for each recovery or trial: what was lost, when; which copy, into what, by whom; how long it took; what shows it to be whole; what is not back, and who agreed, if anybody |

- For a backup before a risky step, a few lines where that step is noted are enough.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the record by the tasks of `infrastructure-management`; the rules below add what it takes to write the record well.

- Take a backup for good only by what would show its failure, such as a count held against the last, not by a job without an error.
- Where a job makes it, see that somebody hears when no result comes, not only when an error does.
- Give the moment the data are from, not that of the finished file, with the zone where unclear.
- Do not enter a mirror or a second server as a backup: a deletion reaches it at once.
- Count a copy as apart only where neither the loss of the place nor an account of the original reaches it.
- Have things of use only together, such as a database and its files, copied at the same moment, or note the difference.
- Say where the key lies, never what it is; it has to survive the loss of the original.
- To choose a copy, look for when the damage began, not when it was noticed, and take the newest from before.
- Before a restore, see that what did the damage has stopped, that no job deletes the copy, and that what is there now is saved.
- Bring back only what is missing where that can be done, not the whole over newer data.
- After a restore, have deleted again what had to go since the copy was made.
- Start a copy on trial, or beside the live system, where it reaches no user and no other system.
- Name what has changed since the last trial, such as the version: it proves no copy made after that change.
- Asked what can be brought back, say too whether such a copy was ever tried.
- Write no data of the copy into the record.

Where you change the record:

- Add what happened, with its day, and leave the former entries.
- Bring the lines below the title in line with it, such as to which moments one can go back.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change the state of a backup only by the transitions of `references/states.md`.

Where you judge a record made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the title may name a night one cannot go back to.
2. Take out what whoever restores or looks after the backups cannot use: a person who has no part in it, a size nobody compares, how a loss came about, beyond a few words.
3. Go through the backups due within the time they are kept: each is good or named as a gap.
4. Look into each store, and hold what lies there against the record.
5. Hold what is backed up against what cannot be made again, the settings of the machines included, and name to the user what is missing.
6. See that somebody who did not make a copy could restore it by its entry alone.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the record; what the user has to know of that goes into the reply.
