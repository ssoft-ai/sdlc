---
name: maintenance-procedure
description: Forms and keeps the maintenance procedure - the approved steps of a recurring piece of work on a product in use, such as rotating a key, updating a database, replacing a disk or carrying a correction back to an older version -, what it holds, its states, how it is checked, and an example. Use when the steps of such work are written down, tried out, automated or changed; when the work was done differently by everyone, went wrong or depends on the one who knows how. Not for installing or upgrading the product, bringing a failed service back, deciding what is maintained and when, nor for the record of the work done.
metadata:
  sdlc-refines: maintenance
  sdlc-level: work-product
---

# Maintenance procedure

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `maintenance` for its work product, the maintenance procedure - "the procedure" below: how a particular kind of maintenance work is done.

## Purpose

It takes the form those who do the work use; where the product operation guide already holds the steps, it is the procedure, and you form no other.
By it somebody who has not done the work before does it safely, and everybody does it alike.
It serves the outcomes enabling systems available and elements available.

## Before the work

1. Where the rules of `maintenance` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a procedure | `references/elements.md` |
| the work itself puts a procedure in force, replaces, drops or ends one, or changes one in force, or the one in force does harm | `references/states.md` |
| a change in the procedure reaches another document, or a change elsewhere reaches the procedure | `references/relations.md` |
| you form a procedure and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title and a few lines | the work; the version, with who approved it, or that it is a draft; when it is done; who may do it; how long it takes, where that is known, and what users notice |
| Before you begin | what has to be so, such as an access, a tool, a backup, somebody told, and by what one sees it |
| Steps, numbered | each action, as a command that can be run or a thing to do; what one sees when it worked; before the command, what it can destroy, and that there is no way back; where one can pause |
| When it does not work, a table | for each thing one can see go wrong, at which step: what to do or how to go back; whom to call |
| Afterwards | where the work is recorded; who is told |

- Where only a part is asked for, such as a single step, give that alone.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the procedure by the tasks of `maintenance`; the rules below add what it takes to write the procedure well.

- Where the work was done before, write the steps from how it went, such as from the commands that were run, not from how it should go, and leave out its detours.
- Give each step a single action, and mark what changes from time to time, such as `<day>`, with where its value comes from.
- Put the check that prevents a harm before the step that can do it.
- Before a step that deletes or overwrites, have the reader list what it will hit, and say how the right thing looks.
- Where others use what is exchanged, such as a key or an interface, put the new beside the old, move the users over, see that nobody uses the old any more, and only then remove it.
- Where there are several machines, have the work done on one, looked at, and only then on the others.
- Where the work can break off halfway, say how whoever goes on sees how far it came and where to begin.
- Where it is known, say how long a step ordinarily takes and from when on it has failed.
- Where the work is also done in an emergency, say at the step what is different then.
- Where a step needs a secret, say where it lies, never the secret itself.
- Where the work starts from a fault whose cause is not plain, begin with the signs and the tests that find it, the quickest first.
- You should have the steps tried where they do no harm, such as on staging, by somebody who did not write them; name to the user each step that was not tried.
- You should propose to automate work that is done often or that errors slip into easily.
- Where the version in force does harm, mark it so at once, tell those who use it, and name to the user the work already done by it, what has to be put right, and who relies on it.

Where you change a procedure not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a procedure in force by the transition Revise of `references/states.md`.

Where you judge a procedure made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a check in a step may name what the table takes up.
2. Take out what whoever does the work cannot use: a person who has no part in it, how the product works beyond what a step needs, a story of the past beyond the few words a rule needs as its reason.
3. Follow the steps as somebody would who has never done the work: they lead to the result, and rest on nothing the procedure does not name.
4. Stop in thought after each step, and let it fail: the reader sees how far the work came, and what to do.
5. Hold names, commands, versions and places against those in use.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the procedure; what the user has to know of that goes into the reply.
