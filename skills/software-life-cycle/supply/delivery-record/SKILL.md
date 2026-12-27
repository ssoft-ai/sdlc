---
name: delivery-record
description: Forms and keeps the delivery record - what was handed over to whom, where, when and how, who confirmed that it arrived, and which responsibility, rights or access passed with it -, such as a delivery note, a proof of delivery, a handover protocol of source code, accounts or the running of a service (record of transfer), or the lines on a published release, what it holds, its states, how it is checked, and an example. Use when a release, a device, documents, code or data are sent, uploaded, published or handed over to a customer, another team or a new owner; when a receipt is confirmed or something is missing, damaged or sent again; when it is asked who got which version and when. Not for giving a build to those who test it, for whether the thing is accepted, for approving a release, for how a delivery is carried out, nor for installing it.
metadata:
  sdlc-refines: supply
  sdlc-level: work-product
---

# Delivery record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `supply` for its work product, the delivery record - "the record" below: the evidence that something was handed over and arrived.

## Purpose

It takes the form the parties use, such as a signed note, a message with its answer or a comment on the issue of a release; what passes for good may stand in it or in a record of transfer of its own.
Both sides see in it who had what from when on, whoever bills that it arrived, whoever supports the product who runs which version.
It serves the outcomes product provided and responsibility transferred.

## Before the work

1. Where the rules of `supply` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a record | `references/elements.md` |
| the work itself enters that something was sent, arrived, was cancelled or is complete, or changes a record concluded | `references/states.md` |
| a change in the record reaches another document, or a change elsewhere reaches the record | `references/relations.md` |
| you form a record and the project sets no form of its own | `references/example.md` |

## Form

Use these parts, unless the parties set another form.

| Part | Holds |
|---|---|
| Title, with a line below it | what was delivered, from whom to whom, by which order or agreement; its state, such as sent, received or concluded, with the day |
| Items, a table | for each, documents included: version or number of pieces; the mark that tells it from any other; where it was brought |
| Sent and received | when and how it went, approved by whom, where somebody had to; who received it, when, and what they looked at, or that nobody has confirmed it yet |
| Missing, where something is missing, different, damaged or refused | what, who was told, what is done, by when |
| What passed, a table, where rights, duties or access change hands | for each: to whom, from which moment, by which term; what the giver keeps, and until when |

- For a published release, a few lines are enough; there, whoever fetched it from outside stands for the receiver.
- Where only a part is asked for, give that alone.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the record by the tasks of `supply`; where another process hands something over, such as infrastructure to its users, by the tasks of that process.
The rules below add what it takes to write the record well.

- Write the record on the day of the delivery.
- Take the items from what lies at the address, such as the package fetched from the registry, not from the plan or the build.
- Take as the mark what nobody can move to other content, such as a digest or a serial number; a tag can be moved.
- Take the receipt from whoever received it; that it was sent, or that the upload ended well, shows no arrival.
- Where nobody confirms, ask again and leave the state at sent; take silence as a receipt only where the agreement says so.
- Say of a receipt that it confirms the arrival, and leave to the acceptance whether the thing is as agreed.
- Have damage and missing pieces written down before somebody signs.
- Where something lost holds a key or data, tell the user at once what it gives away.
- Write how a key or a password was handed over, never what it is, and have the receiver change a password or an access key.
- Take the moment from which the other side answers for a thing from the agreement, and ask where it does not say.
- Before the access of the giver ends, have the receiver do the work with their own, such as a release.
- Where a service or an account passes, name what falls due next, such as a certificate or a bill, and who sees to it.
- You may keep a single record for many receivers, with the list of who got it when.

Where you change a record not yet concluded:

- Add what has happened since, such as a receipt or a part sent later, with its day, and leave what was true when entered.
- Bring the state in the title and what is still missing in line with it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Correct a concluded record by the transition Correct of `references/states.md`.

Where you judge a record made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the state may name the day of the last step.
2. Take out what either side cannot use: a person who has no part in it, a price, what was talked over before the delivery.
3. Hold the items against the agreement or the release approved: each difference stands under what is missing.
4. See that somebody who has only the thing before them can tell by its mark that it is the one delivered.
5. For a transfer, see that at no time nobody or both sides answer for a thing unless they agreed to it, and that no access, key or copy stays with the giver unnamed.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the record; what the user has to know of that goes into the reply.
