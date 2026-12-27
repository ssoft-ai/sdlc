---
name: modification-request
description: Forms and keeps the modification request, the request to correct or enhance software in use, such as a feature request, an enhancement request or a request to update a dependency - what it holds, its states from open through analysed, approved and confirmed to closed, how it is checked, and a typical form of it. Use when such a request is filed as an issue or a request, or is triaged, prioritised, approved, rejected, confirmed or closed; when what it must hold or its state is in question. Not for reporting a problem found, analysing the modification, deciding on it or making it.
metadata:
  sdlc-refines: maintenance
  sdlc-level: work-product
---

# Modification request

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `maintenance` for its work product, the modification request - "the request" below: a wish to correct or enhance the system in use, from its need to its end.

## Purpose

It takes the form the project keeps its requests in, such as an issue of a tracker or an entry of a register, and may be called a change request there; a problem found goes into a problem report.
Whoever decides sees by it who needs what and what that is worth, those who analyse and make it when it is done, and the requester what became of it.
It serves the outcome needs reported.

## Before the work

1. Where the rules of `maintenance` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a request | `references/elements.md` |
| the work itself files, analyses, approves, confirms, rejects, joins or closes a request, or changes one already approved | `references/states.md` |
| a change in the request reaches another document, or a change elsewhere reaches the request | `references/relations.md` |
| you form a request and the project sets no form of its own | `references/example.md` |

## Form

Where the project sets a form, fill that in and add no field to it; put what it has no place for into a comment.
Elsewhere use these parts and no others.

| Part | Holds |
|---|---|
| Title, with the fields the tracker keeps | what will be possible then; its state, kind and priority; who asks, since when; which version and part of the system it concerns |
| What is needed, a few lines | what the requester wants to do, what they do today, and how often, if counted; what goes on if nothing changes; by when, where something hangs on a day |
| Done when, a line or two | what the requester can do then, and by what one sees it |
| Options, a table, once analysed | for each: what changes, requirements included; what it takes, by whose estimate; what speaks against it; which is recommended |
| Decision, once taken | what, by whom, when, why; the release, where one is set, or what the requester can do instead |

- A request just filed ends with Done when.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the request by the tasks of `maintenance`; the rules below add what it takes to write the request well.

- Look first for the same wish, one rejected included: add the new case to a request still open, and say what is new since a rejection.
- Look whether the version in use can do it already, or does other than its documentation says, which goes into a problem report.
- Where somebody asks for a solution, such as a button, find out what they want to do with it, and keep their own words beside your reading.
- Make a request of each need that can be decided by itself, and of a wish that comes up while another is carried out.
- Say who needs it and how often by cases counted, not as "many users"; where nobody has counted, ask.
- Leave the solution to the analysis; an idea of the requester is one of the options.
- Set the priority by the harm and by how many it concerns, not by who asks or how loudly.
- For an update of a dependency, name both versions, what it brings or averts, and whether the part concerned is used; read its release notes for what breaks.
- Take among the options to leave it as it is, and a way without a change of the software.
- Count into what an option takes the tests, the documentation, the data already there and the users whose programs change.
- Name no release to the requester before somebody has decided on it.
- Give a rejection the reason that counted and what the requester can do, and tell them; you should propose to reject what nobody will take up rather than leave it open.
- Before you file it where outsiders read, take out keys, names and data of customers.

Where you change a request not yet approved:

- Put what is new where the old stood; keep a decision recorded earlier.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Bring an approved one back to its analysis by the transition Rework of `references/states.md`, also where the need itself has changed.

Where you judge a request made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the title may name what the rest explains.
2. Take out what whoever decides, makes it or asked for it cannot use: a person who has no part in it, a detail of the code that decides nothing, a story of the past beyond the few words a rule needs as its reason.
3. See that whoever decides can weigh the need without asking the requester again.
4. See that somebody who does not know the solution could tell by Done when whether it is met.
5. Hold state, priority and release against what was decided and done, and find the request under its identifier where the project keeps them.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the request; what the user has to know of that goes into the reply.
