---
name: installation-guide
description: Forms and keeps the installation guide - the instructions by which a product is installed, configured, upgraded, checked and removed in its environment, such as an install section of a readme, a deployment guide or an installation script -, what it holds, its states, how it is checked, and an example. Use when someone asks how to install, set up, configure, deploy or upgrade a product, or to describe it; when a change of the product alters its requirements, its settings or its upgrade; when an installation fails at a step the instructions leave out; when such instructions are reviewed or retired. Not for building the product from its sources, planning a particular installation, nor for using the installed product.
metadata:
  sdlc-refines: transition
  sdlc-level: work-product
---

# Installation guide

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `transition` for its work product, the installation guide - "the guide" below: the instructions by which anyone entitled to do so installs the product in its environment, again and without its authors.

## Purpose

It takes the form the product is installed by, such as a section of the readme, a document, or a script with the text that goes with it; the names, messages and settings of a script then hold the parts below or refer to them.
By it a person or a tool that did not make the product brings it into working order, knows that it works, and gets back where it does not.
It serves the outcome installed and capable.

## Before the work

1. Where the rules of `transition` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, such as a list of the programs it comes with, or you review a guide | `references/elements.md` |
| the work itself puts a guide in force, replaces or retires it, or changes one in force | `references/states.md` |
| a change in the guide reaches another document, or a change elsewhere reaches the guide | `references/relations.md` |
| you form a guide and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | the product, the versions and the environments the guide is for |
| You need | what has to be there before the first step: hardware, software with its versions, rights, and what to have at hand, such as an address |
| Install, numbered steps | the shortest way to a working product: get it, see that it is genuine where the installer does not check that, set what has to be set, start it, see that it works, open it to others |
| Upgrade, where data or settings stay | from which versions; what to save, the steps, what becomes of the data; the way back, and until when |
| Later | starting and stopping, further settings, removing and what then stays, as far as they do not show by themselves |
| When it fails, a table | what one sees, what to do; whom to ask, and what to send |

- To a question, answer only what it needs.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the guide by the tasks of `transition`; the rules below add what it takes to write the guide well.

- Establish who installs the product, and explain only what they cannot be taken to know.
- Where there are several ways, such as an image and a package, give first the one most readers need, and each other whole and apart.
- Put a single action into each step, as a command that can be copied and run; keep what it prints apart from it.
- After a step that can fail unseen, say what one sees when it worked.
- Name the exact version of the product, never "latest"; of what has to be there, the lowest that works.
- Where the means of installing does not check the origin, have the reader check it by something that comes from elsewhere than the product.
- Mark each value to replace in the same way everywhere, and say with what.
- Say how a password or a key is made and where the product reads it; give none that would work as it stands, as readers keep it.
- Have the product protected before others can reach it.
- Where the way back needs a backup, have whatever writes into the data stopped before it, and have it made before the first change, under a name a second try does not overwrite.
- Before a step that deletes, overwrites or has no way back, say what is lost.
- Say what to do where a step was broken off, such as run it again or go back.
- Where you can try a step, write it as it worked, the upgrade with data and the way back too; name to the user each step not tried.
- You should try the guide where the product was never installed.
- Change the guide in the same change as the requirement, the setting or the step it describes.

Where you change a guide not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change one in force by the transition Revise of `references/states.md`.

Where you judge a guide made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a table of failures may point to its step.
2. Take out what whoever installs the product cannot use: a person who has no part in it, how the product works inside, a story of the past beyond the few words a rule needs as its reason.
3. Go through the steps as somebody who has only what stands under You need: nothing is missing, and they end with the result named.
4. Hold requirements, settings and defaults against the version the guide is for.
5. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the guide; what the user has to know of that goes into the reply.
