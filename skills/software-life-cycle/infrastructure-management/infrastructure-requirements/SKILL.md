---
name: infrastructure-requirements
description: Forms and keeps the infrastructure requirements - what the environments, build servers, tools, devices and workplaces a project works with have to be able to do, for which work, within which limits, and how it is shown -, the assignment to set up or change such a thing and the requirements a repair has to meet included, what they hold, their states, how they are checked, and an example. Use when it is asked what a test environment, a pipeline, a workstation or a tool has to provide before it is built, chosen or bought; when someone is to set up, extend or move one and has to know when it is done; when a server or a device goes to be repaired and it has to be said what the repair must keep to; when what the work is done with no longer meets what is asked of it. Not for what the product has to do, for asking someone for money or people, for what is asked of a service another runs, for when and in which steps something is set up, nor for how the environment is built today.
metadata:
  sdlc-refines: infrastructure-management
  sdlc-level: work-product
---

# Infrastructure requirements

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `infrastructure-management` for its work product, the infrastructure requirements - "the requirements" below: what the work asks of the environments, tools and devices it is done with.

## Purpose

They take the form the project defines, such as a page, an issue or a mail; an assignment to set something up is one too.
Whoever builds, buys or repairs sees by them when it is good enough, those who work with it what they get, whoever pays what it is for.
They serve the outcomes requirements defined, elements specified, elements obtained and infrastructure maintained.

## Before the work

1. Where the rules of `infrastructure-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review requirements | `references/elements.md` |
| the work itself agrees, replaces, drops or ends requirements, accepts a gap, changes agreed ones, or somebody is late | `references/states.md` |
| a change in the requirements reaches another document, or a change elsewhere reaches the requirements | `references/relations.md` |
| you form requirements and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | what they are for; the version, with who agreed to it, or that it is a draft |
| What it is for, a few lines | who does which work with it, and what stands still without it; what is in use today, and what it lacks |
| What is to be made, a few lines | what is set up or changed, and what stays; where settled: who does it, by when, the limits, such as money or a place |
| Requirements, a table | for each: its identifier; what it has to be able to do, with its figure where known; must or should; how it is shown, by whom if settled |

- Load, failures, access, workplace and upkeep are rows, where the work asks for them.
- For a small tool or a repair, a few lines are enough; where only a part is asked for, give that alone.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the requirements by the tasks of `infrastructure-management`; the rules below add what it takes to write the requirements well.

- Ask those who will work with it what waits when it is gone, and those who will run it what they need.
- Name a product only where nothing else would do, with the reason.
- Take load from counts at the busiest hour, and mark a guess as one.
- Ask how long it may be gone and how much may be lost, and write that, not "highly available"; what the repository can set up anew in that time needs no backup.
- Where it is to show how the product behaves, name in what it has to be like the real environment, and in what not.
- Where it runs what others wrote, say which keys and networks that may reach.
- In place of data on real people, you should propose made-up data or a copy in which nobody can be recognized.
- Where somebody else runs it, ask how one gets the data out; you should ask for its security too.
- Tell whoever pays what a dear requirement adds, upkeep included.
- Have a requirement shown by doing it, such as a server switched off at a harmless hour.
- For a repair, name the device by its number, the fault and what was tried, what works afterwards, which parts may be used, what may not be changed or taken away, the cost above which one asks, and the day; write down the same day what was ordered by word.
- Before a device leaves, settle what becomes of its data, keys and settings.
- Answer a question on what was asked for with the identifier.

Where you change requirements not yet agreed:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into them, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change agreed ones by the transition Revise of `references/states.md`.

Where you judge requirements made by somebody else:

- Say first whether they can be used as they are, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell them: whoever asked has them before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a way of showing may name a figure.
2. Take out what whoever provides it or works with it cannot use: a person who has no part in it, how it is to be built, a story of the past beyond the few words a rule needs as its reason.
3. See that somebody else could tell whether each is met.
4. See that each requirement serves a work named, and each work has what it needs.
5. See that every must can be had within the limits, and that none contradicts another or a project rule.
6. Where it is in use already, hold it against each requirement, and name each one it misses.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the requirements; what the user has to know of that goes into the reply.
