---
name: information-item-register
description: Forms and keeps the information item register - the list of the documents a project has, each with its version, its state, when it was reviewed and approved, where it is, who may read it and who has received a copy -, such as a document register, a master document list, a list of deliverables with their approvals, or a distribution list, what it holds, its states, how it is checked, and an example. Use when someone asks which version of a document is in force, who approved it, when it was last looked through or where it lies; when the documents of a project are listed or looked through; when it is to be told who holds a copy and who has to get the new version; when a document is archived or withdrawn. Not for writing a document, for deciding which documents a project keeps and how, for the versions of code and builds, nor for a note of what was said to someone.
metadata:
  sdlc-refines: information-management
  sdlc-level: work-product
---

# Information item register

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `information-management` for its work product, the information item register - "the register" below: which version of each document or other item counts, how it stands, and who has a copy.

## Purpose

It takes the form the project keeps such lists in; the distribution register, the list of work products and the archive list are parts of it, and may stand apart.
By it anyone tells which version counts, and whoever brings out a change who works by an older one.
It serves the outcomes status recorded and information available.

## Before the work

1. Where the rules of `information-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a register | `references/elements.md` |
| the work itself enters, brings in, updates, questions, settles, hands out or takes out an item | `references/states.md` |
| a change in the register reaches another document, or a change elsewhere reaches the register | `references/relations.md` |
| you form a register and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title and a few lines | which items are covered and which not; as of which day; who keeps the register; what holds for all items, such as where they and their earlier versions lie, who approves them, who may read them |
| Items, a table, those that need a hand on top | for each: its name; the version that counts, since when; who keeps it true; when somebody last held it against what it describes, and when next, where that is settled; its state, with what is wrong or waited for |
| Copies, a table, of those that do not change by themselves | the item; who has it, where, in which form; which version |
| Taken out, a table | the item; when, by whose word; what replaces it; where it is kept, until when, where that is settled |

- In a row give a place, an approver or a reader only where they differ from what holds for all.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the register by the tasks of `information-management`; the rules below add what it takes to write the register well.

- Have a tool take from the items what they show, and keep by hand only the rest; you should keep no register where the place of the items shows it all, and say so in the information management plan.
- Take version, day and approval from the item itself, not from a mail, a plan or memory.
- Where the register and the item differ, find out which is right, and correct the other at once.
- Keep the version that counts apart from a later one that waits for its approval.
- Where no approval of an item that needs one can be opened, say so in its row, and do not enter it as approved.
- Enter a review only where somebody has held the item against what it describes: a new version or a corrected line is none.
- You should propose the next review by how soon the subject changes or by an event, such as a release.
- Mark an item nobody can vouch for as in doubt, in its row and at the item.
- Where two items contradict each other, enter with both which holds, or that it is open and who settles it.
- You should enter items from outside the work rests on, with the edition in use.
- Note a copy when it is handed out, and with a new version name each holder who still has to get it.
- Leave out a name or a place that those who read the register are not allowed to know.
- You should propose to take out an item nobody reads and nothing asks for.

Where you change the register:

- Put the new version where the old stood; move the row of an item taken out to Taken out, and keep it there as long as somebody may ask for it.
- See which copies the change has made old.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Move an item between its states only by the transitions of `references/states.md`.

Where you judge a register made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a row may name the day it waits for.
2. Take out what its readers cannot use: a person who has no part in it, what the place of the items shows by itself, a story of the past beyond the few words a rule needs as its reason.
3. Hold versions, days and places against the items themselves.
4. Look through the places of the project for an item the register does not have, and through the register for one that is gone.
5. See that each holder of a copy has the version that counts, or is named as still to get it.
6. See that no review is past its day without a mark, and that each approval can be opened and is that of the version that counts.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the register; what the user has to know of that goes into the reply.
