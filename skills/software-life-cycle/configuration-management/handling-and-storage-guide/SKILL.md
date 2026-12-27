---
name: handling-and-storage-guide
description: Forms and keeps the handling and storage guide - where and how the things a project has to keep are stored, protected, copied, checked, fetched back, packed and carried, from code, documents, builds and backups to devices and media -, such as a page on where our master copies and backups are and how one gets something back, an archive or media handling procedure or the instructions for packing a device, what it holds, its states, how it is checked, and an example. Use when it is settled or asked where backups, old builds, archives or media are kept, for how long and who can reach them, how a file or a lost repository is brought back, or how a device is stored, packed or carried; when it is outdated, as a store changed or a copy was moved or found unreadable. Not for setting up a backup, for bringing a whole service back after a disaster, for the everyday steps of running a service, for how a release reaches its customers, for the proof that a restore was tried, nor for which items are under version control.
metadata:
  sdlc-refines: configuration-management
  sdlc-level: work-product
---

# Handling and storage guide

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `configuration-management` for its work product, the handling and storage guide - "the guide" below: where what has to be kept lies, and how one gets it back whole.

## Purpose

It takes the form the project keeps such instructions in, such as a page, or a sheet beside a device; its parts may lie in different places, with a page that names them.
By it whoever has lost something gets it without asking anybody.
It serves the outcomes items managed and releases approved.

## Before the work

1. Where the rules of `configuration-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a guide | `references/elements.md` |
| the work itself puts a guide in force, ends or drops it, or changes one in force | `references/states.md` |
| a change in the guide reaches another document, or a change elsewhere reaches the guide | `references/relations.md` |
| you form a guide and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with lines below it | what the guide covers, and since when; what is not kept; where a copy of it is reached when the stores are not |
| What is where, a table | for each kind of item: the master; each copy, and when it is made; how long it is kept; who gets in |
| Getting it back, a table | for each kind: the steps, how long they take, what is lost, by what one sees that it is right, when it was last tried |
| With care | what is done beyond the rest for an item that can be harmed or do harm |
| Regular work, a table | each check, and each storing by hand with the name the thing gets: when, who, what, where it is noted, what follows when something is wrong |

- For a device or a medium, give a sheet with a part for each thing done with it, such as packing.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the guide by the tasks of `configuration-management`; the rules below add what it takes to write the guide well.

- Settle first how much may be lost, how soon it has to be back and how late a loss may be noticed; choose the copies by that.
- Count as a copy only what stays when the original is deleted, spoiled or burnt: no mirror that follows each change, and nothing the account that deletes the original can delete.
- Keep what opens a copy, such as its key, where it can be had when the store is gone.
- Name the place of a password or a key, never the thing itself.
- Have a single master of each item, and say who may change it; where something is made anew instead, say in what it differs.
- Have each way of getting something back tried by the guide alone and judged by the content, such as a count of the records; mark one not tried as such.
- Where bringing something back overwrites what is there, have that saved first, and say who agrees to the loss.
- Have the alarm of a copy speak when no success was reported, not only at a failure.
- Before something is deleted or moved, see that what remains can be read, and that no agreement or use still needs the rest.
- Where data must go by a day, say when it is gone from the copies too, and delete it again where a copy brings it back.
- Where something is kept longer than its format or tool will last, say what is done before that.
- Where a medium with secrets or data of others leaves the house, have it encrypted, and say who confirms its arrival.
- To a question, give the place, the steps and how one sees that it is right.

Where you change a guide not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a guide in force by the transition Revise of `references/states.md`.

Where you judge a guide made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a step may name it.
2. Take out what its readers cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. See that each kind of item the project has to keep by its plan and its agreements stands in it.
4. Hold places, times and accesses against the stores as they are.
5. Think each store, account and person away: somebody has accepted what is lost then.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the guide; what the user has to know of that goes into the reply.
