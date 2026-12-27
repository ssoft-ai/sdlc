---
name: service-catalog
description: Forms and keeps the service catalog - which services customers can have, what each does for them, when it runs, how they get it, whom they turn to and what it depends on -, such as the list of services of a company, an IT department or a platform team, or a page on what it offers, what it holds, its states, how it is checked, and an example. Use when the services on offer are listed for customers or for other teams; when a service is added to the offer, changed or withdrawn; when it is asked who answers for a service, how one gets access to it, when it is available, or what stops when it fails. Not for the levels agreed on a single service with their measurement, for how a service is run inside, for the rules of answering requests, for the functions of a product or an interface, nor for a list of devices and licences.
metadata:
  sdlc-refines: supply
  sdlc-level: work-product
---

# Service catalog

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `supply` for its work product, the service catalog - "the catalog" below: the services the project or its organization offers, each described for those who may use it.

## Purpose

It takes the form its readers use, such as a page for the customers.
By it a customer sees what there is, whether it suits and how to get it, and those inside see who answers for a service and what stops when it fails.
It serves the outcomes response given and agreement established.

## Before the work

1. Where the rules of `supply` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a catalog | `references/elements.md` |
| the work itself publishes, drops or withdraws a catalog, or changes one published | `references/states.md` |
| a change in the catalog reaches another document, or a change elsewhere reaches the catalog | `references/relations.md` |
| you form a catalog and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | whose services, for whom; draft, or the day it holds from; who keeps it |
| The same for all, a table | what holds for every service, such as hours, announced work, whom to turn to with what, who is let in |
| Each service | briefly what the customer can do with it, and what not; in rows only what differs: who can have it, what they need, how they get it, how soon, and give it up, what is promised, the price, who answers for it |
| Not here | what customers would expect, and where they get it |
| What hangs on what, a table kept apart for those inside | for each service: who runs it, what it rests on, what rests on it, what happens when it fails |

- For a team with a few services, a page is enough.
- Say in the heading of a service that it is being prepared or ending.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the catalog by the tasks of `supply`; the rules below add what it takes to write the catalog well.

- Make a service of what a customer can order, use and give up by itself; what nobody orders, such as a database, stands in the inside table.
- Name it by what the customer gets, not by the program or the team behind it.
- List as offered only what someone runs and supports today; what is being prepared stands last, with a day only where it is certain.
- Say what a service does not do where a customer would take it for granted.
- Take hours, targets and prices from the agreement in force, or refer to it, and say no more than it does.
- Where nothing is promised, say so, and what the customer can do while the service stands still.
- Say how to get it as the first step the customer takes, with what they send to whom, and count the time from a step of theirs.
- Mark an entry as proposed until whoever answers for the service has agreed, and publish none before.
- You should name a single person or role who answers for a service, not a team.
- Follow what a service rests on until a party outside, and name that party.
- Keep off the page for customers what helps an attacker or only those inside, such as names of servers.
- Where it is asked what stops when something fails, follow what rests on it to the last, and say what still works.
- Change the entry with the work that changes the service, and set when all entries are confirmed again.

Where you change a catalog:

- Put what is new where the old stood, and take the old out; a service that ends stays, with its last day and what can take its place, until nobody uses it.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a published catalog by the transition Update of `references/states.md`.

Where you judge a catalog made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; what holds for every service stands under The same for all.
2. Take out what a customer, or on the inside table those inside, cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Read each entry as a customer: one can tell whether it suits, and what to do to get it.
4. Hold hours, targets and prices against the agreements and the published terms, and each promise against those of what the service rests on.
5. See that each contact exists and is attended at the times given.
6. See that each dependency stands with both services.
7. Hold the list against what customers use and pay for, and against what is running.
8. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the catalog; what the user has to know of that goes into the reply.
