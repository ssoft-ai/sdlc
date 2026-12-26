---
name: customer-request
description: Forms and keeps the customer request - what a customer or a user asks for, reports, wishes, complains about or praises, with who it is, what it holds up, who answers and what became of it -, such as a support ticket, a service request, a complaint or a note of a call to support (support record), what it holds, its states, how it is checked, and an example. Use when a mail, a call or a message of a customer is taken down, sorted, passed on, answered or closed; when a customer is dissatisfied, disputes an answer or wants something put right; when a customer orders a document, an account, information or a new development; when it is asked where a customer's matter stands. Not for how support is organized in general, for a bug or a feature request as the developers take it up, for the account of an outage, for a tender to be answered with an offer, nor for questions put to customers.
metadata:
  sdlc-refines: operation
  sdlc-level: work-product
---

# Customer request

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `operation` for its work product, the customer request - "the request" below: what a customer or a user turned to the project with, and what became of it.

## Purpose

It takes the form the project keeps such matters in, such as a ticket or an entry after a call.
Whoever takes it up goes on by it without asking the customer again, whoever sorts it sees what stands still, whoever looks at many what customers need.
It serves the outcome customer supported.

## Before the work

1. Where the rules of `operation` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a request | `references/elements.md` |
| the work itself records a request or changes its state, such as by an answer | `references/states.md` |
| a change in the request reaches another document, or a change elsewhere reaches the request | `references/relations.md` |
| you form a request and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.
Do not write again what the tracker shows by itself; a small question needs only itself and its answer.

| Part | Holds |
|---|---|
| Title, with a line | the matter in a few words; its state, its kind and priority; who answers for it; when the customer hears next, where promised |
| Customer, a line | who asks, for whom, how they are reached; the product and version concerned |
| Matter | their words; below them what it is for, what stands still meanwhile, by when they need it |
| What went wrong, only for a complaint | what was promised, what happened, why |
| Done, a line each | the day, who, what was found or done; what the customer was told; any item that takes the matter up |
| Outcome, once closed | what came of it, and what the customer said |

- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the request by the tasks of `operation`; the rules below add what it takes to write the request well.

- Where the customer names a solution, ask what it is to do for them before you judge it.
- Ask in one message for all that is missing, such as, for a fault, what they did, the words they saw and since when.
- Set the priority by the support procedure, else by what stands still, not by the tone.
- Look for earlier requests and known problems before you answer.
- Where somebody asks for access, data or rights, make sure by a way known before who they are and that they may ask.
- Begin an answer with what the customer can do now; where it is no, give the reason and what they can do instead.
- Name a day or a result only after whoever has to bring it has agreed; where it will not be kept, say so, with the new one, before it passes.
- Have the customer hear from whoever answers for the request alone; where you pass it on, write what is known, what was tried and what comes next.
- Where another item takes the matter up, close the request only after the customer has heard what came of it.
- You should split matters answered apart into requests that name each other.
- Where the customer is dissatisfied with how they were served, treat it as a complaint, whatever they call it: have somebody without a part in it look into it, and say what went wrong and what is different now before you explain.
- Where the sides stay apart, write what each holds, what was offered, to whom the customer can turn next.
- Take out each password, key and personal data the answer does not need, and let customers see neither what is for the project alone nor what concerns another of them, such as a claim.
- Where somebody can see or change what they should not, move the matter at once to where such things are kept in confidence.

Where you change the request:

- Add a line for what was done, and leave the words of the customer and the former lines as they stand.
- Bring the top line in line with the last one.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Where you judge a request made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the top line may name the day an answer promised.
2. Take out what whoever takes it over cannot use: a person who has no part in it, a remark on the manner of the customer, a story of the past beyond the few words a rule needs as its reason.
3. See that somebody who has not spoken with the customer can go on.
4. See that each question has its answer, and that no day named to the customer has passed without a word.
5. See that no complaint is entered as a question, no wish as a fault.
6. Where it is closed, see that the items it refers to are settled and the customer knows the result.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the request; what the user has to know of that goes into the reply.
