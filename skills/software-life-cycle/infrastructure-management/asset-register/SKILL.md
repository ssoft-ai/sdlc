---
name: asset-register
description: Forms and keeps the asset register - which devices, programs, licences, accounts and services a project or an organization has, each with its number, maker, model or version, date and cost of purchase, holder, place and state -, the hardware register, the software or licence register and the inventory list included, what it holds, its states, how it is checked, and an example. Use when it is asked what we own or pay for, who has a notebook or where a device is, how many licences there are and who uses them, or when one ends; when something bought, lent out, returned, lost, sold or thrown away is to be entered; when an inventory is taken; when an unused subscription is looked for. Not for how the tools work together, for what is serviced and when, for the documents of a project, for the versions a product is built from, for the libraries inside a product, nor for how suppliers are judged.
metadata:
  sdlc-refines: infrastructure-management
  sdlc-level: work-product
---

# Asset register

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `infrastructure-management` for its work product, the asset register - "the register" below: what the project or the organization has and answers for.

## Purpose

It takes the form the project defines, such as a table, a file or an inventory tool; hardware and software may have registers of their own.
By it one sees who has a thing, which one is free, what is paid for and until when, and what has to come back.
It serves the outcomes elements specified and elements implemented.

## Before the work

1. Where the rules of `infrastructure-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a register | `references/elements.md` |
| the work itself enters something, or changes the holder, the place or the state of an entry | `references/states.md` |
| a change in the register reaches another document, or a change elsewhere reaches the register | `references/relations.md` |
| you form a register and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form; for a few things, a single table is enough.

| Part | Holds |
|---|---|
| Title | whose things these are, and which are left out; who keeps it; when and by whom it was last held against what is there |
| Things, a table | for each: the number on it; maker, model, number of the maker; since when and the price, where known; who has it, where; its state, with what only some have, such as a warranty or a calibration |
| Programs and accounts, a table | for each: its number; how many may use it, and who does; the cost; its end, with the last day to end it; who decides |
| Gone, a table | for each: when, how and to whom; what became of the data on it, and any proof of it |

- Put first the entries somebody has to act on, with who and by when.
- Answer a question with the entry and the day of the last count.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the register by the tasks of `infrastructure-management`; the rules below add what it takes to write the register well.

- Enter what somebody would miss, give back or pay for; draw the line by price or kind, but enter all that holds data or opens an access.
- Enter a thing on the day it comes, moves or goes, as a step of the purchase, the handover or the departure.
- Give a number that tells nothing that can change, such as the place, and never give it to another thing.
- Name a person as the holder; for what everybody uses, the one who looks after it.
- Say where the key of a licence or a password lies; never write it into the register.
- Enter what is hired or lent to you too, with whose it is and the day it goes back.
- Enter the last day to end what renews itself, and have whoever decides hear of it before.
- Count those who use a licence, such as by their last sign-in, not those who once got it.
- Where an account hangs on the address or the card of a person, propose to hang it on the project, and to let a second person in.
- When somebody leaves, go through the register by their name, and take back or hand on each entry.
- Where the register and what is there differ, find out why before you make the entry fit.
- Refer to a list another tool keeps, such as of users, and do not copy it.
- You should have somebody count along who does not keep it.

Where you change the register:

- Put what is new where the old stood; move an entry that is gone into its table, and delete none somebody may ask for.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change the state or the holder of an entry only by the transitions of `references/states.md`.

Where you judge a register made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; each entry has a single row.
2. Take out what whoever looks for a thing or pays for it cannot use: a person who has no part in it, a detail that tells no thing from another, a story of the past beyond the few words a rule needs as its reason.
3. Go from the register to some of the things: they are there, with their number, and with a holder who still works here.
4. Go from the rooms, the bills and the lists of users to the register: nothing is there that no entry names.
5. See that no licence is used by more than it allows or beyond its end, and name to whoever decides what is paid and not used.
6. See that each entry ordered, missing or lent has a next step with a day.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the register; what the user has to know of that goes into the reply.
