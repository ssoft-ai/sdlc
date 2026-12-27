---
name: delivery-instructions
description: Forms and keeps the delivery instructions - what a delivery consists of, for which releases and environments it fits, and the steps by which it is packed, sent, checked on arrival and, if need be, taken back -, such as the shipping or publishing steps of a release, the contents list of a release package or the page that goes along with a delivery to a customer, what it holds, its states, how it is checked, and an example. Use when it is written down how a release or a product reaches those who receive it; when a release package is put together and its parts, versions and documents are named; when a customer has to know what they get, how to check it and what to back up first. Not for the plan and the date of a release, for its rollout to an environment the project runs, for how the product is installed and set up, for what a release changes, nor for the evidence that something was delivered.
metadata:
  sdlc-refines: supply
  sdlc-level: work-product
---

# Delivery instructions

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `supply` for its work product, the delivery instructions - "the instructions" below: how a product reaches its receivers, and how they check it, take it into use and go back.

## Purpose

They take the form those who follow them use, such as a page of the repository, with a part that goes along to the receiver; the contents list of a release package belongs to them.
Somebody who did not make the product can deliver it whole by them; the receiver sees that it fits, that it arrived as it left, and what to save first.
They serve the outcome product provided.

## Before the work

1. Where the rules of `supply` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review instructions | `references/elements.md` |
| the work itself approves, replaces or ends instructions, or changes some in force | `references/states.md` |
| a change in the instructions reaches another document, or a change elsewhere reaches the instructions | `references/relations.md` |
| you form instructions and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form; where only one side is served, give its parts alone.

| Part | Holds |
|---|---|
| Title, with a line below it | the product and the release, for whom the instructions are; what the release brings them, and by when they need it |
| For whoever delivers: steps, a table | what goes out, with version and place; who does what, when; by what one sees that it worked, and what is done where it did not |
| For the receiver: before you begin, a few lines | whom it fits; how long it takes, and what does not work meanwhile; the days on which somebody is there to help, and how to reach them; nothing a step tells |
| For the receiver: steps | each thing in the order it is done, once, at the point where it is done: the check that it is whole and from the project, what to save first, how to install it, by what one sees that it works; what only some have to do, such as those with an older version, written out where they need it, so that nobody is sent to another step |
| For the receiver: going back | how, until when, and what is lost |

- Tell the receiver only what they have to do or decide; how the release came about goes to the user.
- Leave out saving and going back where the receiver can lose nothing.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the instructions by the tasks of `supply`; the rules below add what it takes to write the instructions well.

- List the parts from the package as it was built, not as it was planned.
- Where you correct instructions somebody may have followed already, say what whoever has followed them does now, and what whoever has not begun does from the start.
- You should deliver the build that was tested, and build nothing anew for the delivery.
- Name a part by what cannot come to mean something else, such as its full version, never "latest".
- You should have a pipeline take each step it can, and name the job.
- Have the delivery fetched as the receiver will, such as from outside the network, before the notice goes out.
- Where a part already delivered is wrong, deliver a new version; never exchange it under the same name.
- Give the receiver a means to check the origin that does not come along with the delivery, such as a key they already have: a checksum beside the package shows no origin.
- Set the backup of all that the steps change, and the look whether it can be restored, before the first of them; have whatever writes into the data stopped before the backup, unless the backup takes in what is written after it.
- Mark the step with no way back before the reader comes to it.
- Send keys and passwords by another way than the delivery, and say by which.
- Have somebody other than the writer follow the instructions, the way back included, on a machine that has nothing of the project and without sending or publishing anything, before the approval and after each correction of a step, until that ends with a working product and a backup restored.

Where you change instructions not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into them, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change instructions in force by the transition Revise of `references/states.md`.

Where you judge instructions made by somebody else:

- Say first whether they can be used as they are, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell them: whoever asked has them before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the part for the receiver stands alone.
2. Take out what the reader of a part cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Hold parts, versions and places against the package, and parts and way against the agreement or the published terms.
4. See that the steps need nothing the instructions do not name, and that the receiver can open whatever their part names.
5. See that neither the instructions nor the package holds a secret key, a password or data of others.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the instructions; what the user has to know of that goes into the reply.
