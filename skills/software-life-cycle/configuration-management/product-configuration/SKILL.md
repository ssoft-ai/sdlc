---
name: product-configuration
description: Forms and keeps the product configuration - how a product is put together and set, with its elements and their place in it, their connections, its hardware, its network and the values of its settings -, such as the reference configuration of a system, the parts and settings a product goes to its users with, a table of parameters with their values or the description a device is assembled and set up by, what it holds, its states, how it is checked, and an example. Use when it is to be written down or asked what a product has to be assembled from, how its parts are connected or what a parameter has to be set to; when an element, a setting or a connection changes; when an installation is set up, compared with what it should be, or found to differ; when variants of a product are told apart. Not for why a product is divided as it is, for which version is running where or how far the changes are, for the history of a single item, for what a build was made from, nor for the steps of installing.
metadata:
  sdlc-refines: configuration-management
  sdlc-level: work-product
---

# Product configuration

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `configuration-management` for its work product, the product configuration - "the configuration" below: how a version or a variant of a product is meant to be put together and set.

## Purpose

It takes the form the project defines, such as a page, a model or the files that describe an environment.
Whoever assembles, sets up or tests by it gets the same product; whoever looks for a fault sees what differs.
It serves the outcomes items managed and baselines established.

## Before the work

1. Where the rules of `configuration-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a configuration | `references/elements.md` |
| the work itself baselines, corrects, drops, replaces or retires a configuration, or changes one already baselined | `references/states.md` |
| a change in the configuration reaches another document, or a change elsewhere reaches the configuration | `references/relations.md` |
| you form a configuration and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title and a line | the product, the version or variant this holds for, its state; who decides on a change, where named |
| Parts, a table | for each: model or version, place in the product, how many where not one, or when it is left out; what others bring, marked so; which versions go together, where not all do |
| Connections, a table | from, to; by what, with version and port; where it is described what they carry; what must not be reachable |
| Settings, a table | for each value that matters: name, value with its unit, what it does where the name does not tell, what it rests on where known; for one that differs by place, who sets it; for a secret one, where it is kept |
| Reading back | how one sees what an installation has, and whom to ask where it differs |

- Where the parts are many, show in a picture how they connect.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the configuration by the tasks of `configuration-management`; the rules below add what it takes to write the configuration well.

- Where a file the product is built or set up by holds a value, refer to it or generate the text from it.
- Take versions and values from the product as it was assembled and tried, not from the order or the plan.
- Name a version by which one gets the same again, such as a full number or a digest, never "latest".
- Name a default the product depends on like a value that was set: a new version may bring another.
- Where a value can be set in several places, such as a file and the environment, say which wins.
- Where two values have to agree, such as the time limits at both ends of a connection, say so at both.
- Where an installation differs, find out who set it so and which is meant, have the other changed on a decision, and look for the same elsewhere; change neither without telling.
- Record a value agreed for a single installation with that installation, not here.
- Put variants side by side in the same tables, and give for each only what differs.
- Answer a question about a value with the version it holds for, and with where the installation at hand differs.
- You should leave out what a part itself shows, such as the inside of a bought device.

Where you change a configuration not yet baselined:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a baselined configuration by the transitions Revise and Correct of `references/states.md`.

Where you judge a configuration made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name what matters most.
2. Take out what its readers cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Compare it with an installation made by it, and account for each difference.
4. Hold its parts against the architecture, both ways.
5. See that one could assemble and set the product by it and the installation guide.
6. See that the versions were tested together, and that no password or key stands in it.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the configuration; what the user has to know of that goes into the reply.
