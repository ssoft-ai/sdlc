---
name: implementation-procedure
description: Forms and keeps the implementation procedure - how a software element is built, configured and packaged from its sources, such as build instructions, a build script, the build steps of a pipeline or the recipe of a container image -, what it holds, its states, how it is checked, and an example. Use when someone asks how to build the project or to describe it; when a build script, a build configuration, a packaging step or what a build needs on a machine is written, changed, reviewed or retired; when a build works on one machine and not on another, gives another result from the same sources, or needs a step nobody wrote down. Not for what a certain build was made from, for installing or deploying a finished product, for testing it, nor for the code of the product.
metadata:
  sdlc-refines: implementation
  sdlc-level: work-product
---

# Implementation procedure

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `implementation` for its work product, the implementation procedure - "the procedure" below: the steps by which an element is made from its inputs, such as a software item built, configured and packaged from its source code.

## Purpose

It is mostly no document but what a tool runs, such as a build script, a pipeline or the recipe of an image.
By it anybody makes the same element elsewhere and later, and sees whether it is good.
It serves the outcomes element implemented and element packaged or stored.

## Before the work

1. Where the rules of `implementation` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a description of a build | `references/elements.md` |
| the work itself puts a procedure in force, replaces or retires one, or changes one in force that is not kept with the code | `references/states.md` |
| a document other than the description of the build changes with the procedure | `references/relations.md` |
| you form a procedure and the project has none to follow | `references/example.md` |

## Form

What a tool runs has the form of that tool: its commands, names and settings are the procedure.
Give it no headings and no fields for a person, a day or an identifier; comment only what the commands do not show.
People who build by it get a short description, such as a section of the readme:

| Part | Holds |
|---|---|
| A line | what is built, for which platform |
| You need | tools with the versions that work, access, settings of the machine |
| Steps | the commands, ready to copy; not what a script does inside |
| Good when | what one sees, and where the result lies |
| What can be set | what each value or variant changes, its default |
| What others do | a step not for everybody, such as publishing: who or what does it, on what sign, where the package goes, where the secret lies |
| When it fails | a failure met before whose message misleads: its sign, cause and remedy |

- To a question how to build, give the commands and the sign of success.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the procedure by the workflow of `implementation`; the rules below add what it takes to write the procedure well.

- Find out first how the element is built now, by hand included.
- You should have people and the pipeline build by the same script, so that a failure can be repeated.
- Write down commands that worked when you ran them, not from memory; name to the user each step you could not try.
- You should fix the versions the result depends on by the means of the tool, such as a lock file, and install by it, such as by `npm ci`; a tag such as `latest` moves.
- Let no step need a file or a cache an earlier build left.
- Have a script stop at a failed step and end with a status that shows it; a pipe hides a failure before its last command unless the shell is set otherwise.
- Where a build fails, works on one machine alone or gives another result from the same sources, find the cause, such as a version, a leftover or a time stamp; do not get it through by deleting a lock file, ignoring an error or turning a check off.
- Keep out what holds only on the machine at hand, such as a path in a home folder.
- Keep the value of a secret out of the procedure, the log and the result; a container image still holds a build argument and a file a later step deleted.
- You should set a tool as its maker recommends for safe use.
- You should fetch what comes from outside over a protected channel, and check it, such as against a checksum the project keeps, not one beside the file.
- Keep a step that changes something outside, such as a publication, apart from the build, so that a trial publishes nothing.

Where you change the procedure:

- Change it together with what makes it untrue, such as a new tool or a moved file, and take out the old step.
- Go through the script, the pipeline and the description for what no longer holds, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a procedure kept with the code as the project changes its code, and any other in force by the transition Revise of `references/states.md`.

Where you judge a procedure made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a script and its description may both name a default.
2. Take out what whoever builds cannot use: a person who has no part in it, how the product works inside, how the build came to be.
3. Follow the steps as written, or those a change affects, from a fresh copy of the inputs: they give the result stated.
4. See that no step rests on something unnamed, such as an installed tool or a variable set by hand.
5. Hold the description, the script and the pipeline against each other.
6. Open the package: it holds what its user needs, and no secret or leftover.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the procedure; what the user has to know of that goes into the reply.
