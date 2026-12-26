---
name: reuse-proposal
description: Forms and keeps the reuse proposal - the request to take a shared library, component, design, template or other reusable part into a product, or to offer a part of a product to other teams, with what it is for, how far it fits, what it needs, what it costs and who decides -, what it holds, its states, how it is checked, and an example. Use when someone proposes to build on an existing in-house part instead of writing a new one; when it is judged or decided whether a shared part suits a product; when a module, a script or a template is offered to become shared; when such a request is answered, changed or withdrawn. Not for how the organization reuses in general, for the description of the part itself, for an offer to a customer, nor for buying something from a supplier.
metadata:
  sdlc-refines: knowledge-management
  sdlc-level: work-product
---

# Reuse proposal

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `knowledge-management` for its work product, the reuse proposal - "the proposal" below: it asks to reuse an asset in a product, or offers an element of a product to be reused by others.

## Purpose

It takes the form the project keeps its requests in, such as an issue, a page or a section of a design under review.
By it somebody who knows the asset and somebody who answers for the product judge a reuse before work rests on it; later it tells why the product uses it.
It serves the outcomes strategy defined and knowledge available.

## Before the work

1. Where the rules of `knowledge-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a proposal | `references/elements.md` |
| the work itself submits, evaluates, decides, withdraws or completes a proposal, or changes one already submitted | `references/states.md` |
| a change in the proposal reaches another document, or a change elsewhere reaches the proposal | `references/relations.md` |
| you form a proposal and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | what is to be reused in which product, or offered to whom; who proposes it, when; its state |
| Opening, a few sentences | what it is to do there, and what for; its version, and where it lies; who decides, by when where that is settled |
| Does it fit, a table | for each need: met as it is, or how else; how one knows |
| What it takes | what it needs and brings along; the days it costs, upkeep included, and saves, where somebody estimated them, and who; who maintains it |
| What speaks against it | each risk, as plainly as the gain, with what is done about it; another way, and why not |
| Evaluation, Decision, once given | who, when, what, why; later, what came of it |

- For an offer, the needs are those of whoever will use it; say what has to be changed first.
- A small asset takes a few lines.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the proposal by the tasks of `knowledge-management`; the rules below add what it takes to write the proposal well.

- Write down what the product needs before you look at the asset, so that the needs are not fitted to it.
- Judge the fit by a trial in the place where it is to be used, not by its name or its description alone; name the version tried, and propose that one.
- Look through its open faults, and ask those who use it already.
- Follow what the asset itself needs, down to what the product does not have yet, with the terms of use and the known weaknesses of each.
- You should propose to take it unchanged, and ask its maintainer for a change rather than change a copy.
- Where the product needs only a small piece of it, weigh writing that piece; where much will rest on it, say what leaving it would take.
- Where the two uses may grow apart, say so.
- Say what the product does until its maintainer has corrected a fault, and who follows its versions there.
- Name a maintainer only after they have agreed.
- Offer an element only where you can name somebody else who is going to use it.
- Count for an offer what it takes to free the element from its product, to describe it and to test it for others.
- Where an element was made for a customer or holds work from outside, have it settled who holds the rights before you offer it.
- Where the proposal holds only for a time or under a condition, say so in the opening.
- You may have the evaluation and the decision given together where the same person gives both.

Where you change a proposal not yet submitted:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Bring one already submitted, evaluated or approved back by the transition Rework of `references/states.md`.

Where you judge a proposal made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name the need that matters most.
2. Take out what those who judge or decide cannot use: a person who has no part in it, a detail of the asset its own description holds, a story of the past beyond the few words a rule needs as its reason.
3. See that each need says whether it is met and how one knows.
4. Hold the version, the state, the limits and the terms of use against the description of the asset, and what it needs against the place and the day it is to be used.
5. See that a cost given holds the upkeep, and not only the first use.
6. See that whoever decides can say yes or no without asking back.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the proposal; what the user has to know of that goes into the reply.
