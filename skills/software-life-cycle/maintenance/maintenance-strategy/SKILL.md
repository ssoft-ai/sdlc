---
name: maintenance-strategy
description: Forms and keeps the maintenance strategy, or maintenance plan - which versions of a product are kept up and until when, what is corrected or changed in them, by which criteria, when, by whom and with what -, such as a support policy, a section on supported versions or a yearly plan, what it holds, its states, how it is checked, and an example. Use when it is to be said how long a version is supported, whether corrections are carried back to it, how dependencies are kept current or what preventive work is due when; when a product is handed over to those who maintain it. Not for a particular fix, planning a release, how users get help, nor for ending a product.
metadata:
  sdlc-refines: maintenance
  sdlc-level: work-product
---

# Maintenance strategy

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `maintenance` for its work product, the maintenance strategy - "the strategy" below: how a product in use is kept able to serve.

## Purpose

It takes the form the project keeps its rules in, such as a page for the users and one for the maintainers.
A user sees by it what their version still gets and when to move; those who maintain it decide like cases alike, and do in time what nobody asks for.
It serves the outcomes elements available and needs reported.

## Before the work

1. Where the rules of `maintenance` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a strategy | `references/elements.md` |
| the work itself puts a strategy in force, drops, replaces or ends one, or changes one in force | `references/states.md` |
| a change in the strategy reaches another document, or a change elsewhere reaches the strategy | `references/relations.md` |
| you form a strategy and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| For the users: title, table | the product; for each version somebody may still have, what it gets, such as "holes in security closed", and until when; what to do before the end |
| For those who maintain it: title | once in force, since when and by whose decision, and until then that it is proposed; what maintenance has to keep, such as an availability |
| What is changed | what is corrected and improved in which version, by which sign, and what is not; who decides in doubt; where a need comes in, and how a change reaches the users |
| Regular work, a table | what is updated, renewed or serviced before it fails; when or at which sign; who |
| What it takes | when work may interrupt the use, and how the users hear of it; environments, access; who learns by when what only one knows |

- Give only the part asked for, such as the table of versions; a small product may need no more.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the strategy by the tasks of `maintenance`; the rules below add what it takes to write the strategy well.

- Establish first which versions are in use and by whom, or tell the user that this is unknown.
- Promise only what those who maintain the product have agreed to keep.
- Keep out of a text for others what is not for them, such as a contract with a single customer or options still weighed, and give it to the user apart.
- You should keep up as few versions as the users can live with.
- Give the end of support as a date or as an event the users can see, or say that none is set; with an event, say how long they have from then on to move.
- Where what a version rests on, such as its database, stops getting corrections before the version does, plan the move to a newer one or name the gap to the user.
- Have a fault of an older version corrected in the newest too where it is there, or the upgrade brings it back.
- Carry into an older version only what its users cannot wait for, and, unless whoever decides says so, nothing that makes them change something of their own.
- See that each version still supported can be built and tested as its users run it.
- You should have a tool tell of outdated or vulnerable dependencies and of what will soon expire, and name who reads it.
- You should update dependencies in small steps, not once in years.
- You should derive preventive work from the ways the product can fail.
- You should service an element when its state calls for it.
- Rank a hole in a dependency by what it opens in this product, not by its published score alone.
- Set a renewal, such as of a certificate, early enough to fail once and try again.
- Where others take the product over, have them make a change and a release while the makers can still help.

Where you change a strategy not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a strategy in force by the transition Revise of `references/states.md`.

Where you judge a strategy made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the page for the users stands alone.
2. Take out what the reader of a part cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Take a slight fault in the oldest version and a wish for it: two people decide each alike by the text.
4. Hold it against the release plan, the release notes, the customer support procedure, the agreements, the warranty and what the users were told before; where it gives less, keep to what was promised until those it was promised to have agreed, and name the difference to the user.
5. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the strategy; what the user has to know of that goes into the reply.
