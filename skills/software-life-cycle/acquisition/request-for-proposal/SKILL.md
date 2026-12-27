---
name: request-for-proposal
description: Forms and keeps the request for proposal - what a project tells possible suppliers of the work it wants done, and what they are to answer -, such as a request for a quote, a tender, a call for bids or a mail to freelancers, what it holds, its states, how it is checked, and an example. Use when offers for a product, a service or development work are asked for; when a brief for an agency or a contractor is written; when questions of bidders are answered or a request is changed. Not for working out what a service has to do, for the answer to such a request, for the agreement that follows, or for the plan of the purchase.
metadata:
  sdlc-refines: acquisition
  sdlc-level: work-product
---

# Request for proposal

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `acquisition` for its work product, the request for proposal - "the request" below: what possible suppliers are told and asked, so that each can make an offer and the offers can be compared.

## Purpose

It takes the form suppliers of the kind are used to, such as a mail, a document or the form of a tender platform.
By it a supplier who knows nothing of the project sees whether it can do the work, at what price and by when.
It serves the outcomes request prepared and supplier selected.

## Before the work

1. Where the rules of `acquisition` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a request | `references/elements.md` |
| the work itself sends, drops, withdraws or closes a request, or changes one already sent, such as by answering a question of a supplier | `references/states.md` |
| a change in the request reaches another document, or a change elsewhere reaches the request | `references/relations.md` |
| you form a request and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless a public body, a platform or the acquirer sets another form.

| Part | Holds |
|---|---|
| Title and opening, a few lines | who asks, on which day, whom to turn to; what is wanted, for what |
| What is needed, a table | for each requirement: its number; what comes out, so that one can check it; must or welcome; below it what is not wanted, and what binds the way, such as an interface |
| Who gives what | what is handed over, such as code and guides; what the supplier gets, by when |
| Dates, a table | start, milestones, delivery; below it by what the work is accepted |
| Terms | what is settled of the kind of price, payment, rights, secrecy, support, subcontracting |
| The offer | what it has to say; by when; until when questions are answered; how the choice is made, and when all hear of it |

- For a small job a mail of a few lines is enough; where only a part is asked for, give that alone.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the request by the tasks of `acquisition`; the rules below add what it takes to write the request well.

- Explain or replace each word only insiders know.
- You should say what is needed and leave the way to the supplier, unless the way matters.
- Replace a word that can be read in two ways, such as "fast", by a value or example.
- Call must only what you would turn an offer down for: each must costs money or a supplier.
- Give the amounts the price depends on, such as users or data.
- Where the need is not clear yet, ask for no fixed price for the whole, but for a first part after which either side can stop.
- Have the price split alike in every offer, with what is welcome priced apart.
- Ask for what shows that they can, such as work one can try and who will do it, and how they would solve the hardest part, not for a description of the firm.
- You should ask only for what the choice needs.
- Ask what the offer assumes, how long it holds and where it departs, and say whether a departure rules it out.
- Have settled before the request goes out how the choice is made, and tell it.
- Where an offer above a sum cannot be taken, propose to the user to name it.
- Where something is made for you, have the work handed over as it grows, such as code in your repository, so that another could go on.
- Leave time after the answers to change an offer.
- Tell every supplier the same at the same time: answer a question to all, without who asked or a solution it shows, and name the day of an answer not known yet.
- Leave out what a supplier not chosen must not know, such as accesses, customer data or a weakness.

Where you change a request not yet sent:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a request already sent, or answer a question about it, by the transition Change of `references/states.md`; say at the top what is different, and whether there is more time.

Where you judge a request made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a point of the offer may name a requirement.
2. Take out what a supplier cannot use: a person who has no part in it, what the project expects to pay, unless the acquirer wants it named, a story of the past beyond the few words a rule needs as its reason.
3. Make up an offer: a supplier could name its price and its days from the request alone.
4. Make up two offers that differ: whoever chooses can compare them by what the request says.
5. See that scope, days and terms are those the acquirer has decided on; put to the user each promise nobody has decided.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the request; what the user has to know of that goes into the reply.
