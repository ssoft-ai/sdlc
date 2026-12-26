---
name: asset-specification
description: Forms and keeps the asset specification - the description of a part made to be reused, such as a shared library, a component, a design, a template, a data set offered to other teams or an agent skill, by which others decide whether it suits them and use it right -, such as the README of a shared package, a component page or a catalog entry, what it holds, its states, how it is checked, and an example. Use when an in-house part is prepared for other projects or teams; when its users keep asking what it does, what it needs, what they may change or where it does not fit; when a shared part gets a new version, a grade, a known fault or an end. Not for the design of a part inside a single product, for the full description of an API, for the rules by which shared parts are let in and dropped, nor for the request to use one.
metadata:
  sdlc-refines: knowledge-management
  sdlc-level: work-product
---

# Asset specification

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `knowledge-management` for its work product, the asset specification - "the specification" below: what a part made to be reused does, for whom, and how it is used.

## Purpose

It takes the form in which users find the part, called the asset below, such as a page beside the package or the first lines of a template.
Somebody who has never met the makers decides by it in minutes whether the asset suits them, and uses it without asking.
It serves the outcomes strategy defined, taxonomy defined, knowledge developed and knowledge available.

## Before the work

1. Where the rules of `knowledge-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a specification | `references/elements.md` |
| the work itself accepts, rejects, grades, ends or withdraws an asset, or describes a new version of one already offered | `references/states.md` |
| a change in the specification reaches another document, or a change elsewhere reaches the specification | `references/relations.md` |
| you form a specification and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a few lines | name, version; in a sentence, what it does for whom; once accepted, by whom and for which use, until then that it is not; who keeps it, where to ask; its tags |
| Is it for you? | when yes; when not, and what to take then where there is something; first of all each known fault that gives a wrong result or does harm, with the way round; what it needs |
| Using it | how it is got; an example that runs as it stands; what it offers and expects; what it does when something fails; what may be set, what must stay |
| What to count on | the other known faults; what was shown, and how; where settled, which versions are corrected and until when; what users of the version before have to do; where it comes from, where its parts are, and any list of users |

- For a small asset, such as a template, a few lines at its head are enough.
- Refer to an interface description or a changelog that exists.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the specification by the tasks of `knowledge-management`; the rules below add what it takes to write the specification well.

- Begin with what somebody asks who does not know the asset: does it do what I need, in words they would search by.
- Take what it does from its code, its tests and a trial, not from what it was meant to do or an older text.
- Name the uses it was not made for, above all those that seem to work.
- Run the example in a place new to the asset, such as an empty project.
- Look in the asset for names, addresses, keys and settings of its first product; have them removed, or say what is left.
- State a property only as far as it was shown, with where and on how much; "fast" or "secure" says nothing.
- Give the versions it was tried with, and no "or later" nobody has tried.
- Say what stays from version to version: users come to rely on whatever they find.
- Where the asset is copied, such as a template, say how users hear of a correction: their copy stays as it is.
- Where it acts by itself, such as an agent skill or a script, say what it changes, what it sends out and which rights it needs.
- Where it comes from outside or is not free to everyone who finds it, name the licence and who may use it for what.
- Name each fault the keeper knows, with the way round; one that gives a wrong result or does harm stands before the part on using it.
- Change the specification in the same change as the asset.
- Where it is to end, put that first: since when, until when it is corrected, what to take instead.

Where you change a specification not yet offered:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Once the asset is offered, put right what is wrong or missing by the transition Correct of `references/states.md`, and describe a new version by Revise.

Where you judge a specification made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the first lines may name the version again.
2. Take out what somebody who looks for, uses or keeps the asset cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Put the asset to use by the specification alone, or have somebody do so who did not make it.
4. Hold what it offers, expects and needs against the asset in the version named, open each place it names, and search for it by its task.
5. Try a harmless case just outside the limits: what happens is what the specification says.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the specification; what the user has to know of that goes into the reply.
