---
name: product-operation-guide
description: Forms and keeps the product operation guide - the instructions by which a running system is watched, started, stopped, backed up, restored and brought back after a failure -, such as a runbook, an operations manual or the steps of an alarm, what it holds, its states, how it is checked, and an example. Use when it is written down how a service is operated or what to do at an alarm; when someone on call needs steps for a failure; when a change of the system adds an alarm, a job or an action by hand, or makes a step wrong; when such steps are tried or retired. Not for installing the system, how its users work with it, who is called and how fast, nor for reporting what happened in an incident.
metadata:
  sdlc-refines: operation
  sdlc-level: work-product
---

# Product operation guide

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `operation` for its work product, the product operation guide - "the guide" below, also called a runbook: the instructions by which the operators keep a system running and bring it back when it fails.

## Purpose

It takes the form its operators use, such as a file in the repository or a page; a script or a job that carries out a step is a part of it.
By it somebody who did not make the system does the right thing, also at night and under pressure.
It serves the outcomes services delivered, performance monitored and customer supported.

## Before the work

1. Where the rules of `operation` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a guide | `references/elements.md` |
| the work itself puts a guide in force, replaces, ends or drops it, or changes one in force | `references/states.md` |
| a change in the guide reaches another document, or a change elsewhere reaches the guide | `references/relations.md` |
| you form a guide and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with lines below it | the system, its versions and the environment; since when it holds; where the operators worked by the version before, what they are used to and must no longer do; the access a step needs, and who gives it; where a copy is read when the system is down; where and by which values one sees that all is well |
| A part for each failure | in the heading what the operator sees, and the alarm; the steps; by what one sees that it is over; whom to call after how long |
| A part for each other work on the running system | such as a restore or a stop: when it is chosen, what the users notice, the steps, by what one sees that it is done |
| Regular work, a table | when, what, by whom |
| Whom to call | for what, how, and, where settled, who stands in |

- Where releases are admitted to operation by the guide, add a part: each criterion, and how one tells that it is met.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the guide by the tasks of `operation`; the rules below add what it takes to write the guide well.

- You should put what restores the service before what finds the cause, and ahead of it only the look that tells which step fits.
- Where a restart destroys what shows the cause, have it saved first if that is quick.
- Say which finding leads to which step.
- Give a command whole, as it was run, with the environment it acts on, so that nothing forgotten strikes the live system; mark each value the reader has to replace.
- Put a danger before its command: what can happen, what cannot be undone, and who has to agree; where a command can show first what it would do, give that form first.
- End each failure with the system working or with whom to turn to; give the time after which one stops trying.
- Name an alarm nothing can be done about to the user, as one to change or to remove.
- Tell of the build of the system only what a step needs.
- Where only a part is asked for, such as the steps for an alarm, give that alone, and to a question only what it asks.
- Name the place of a password or a key, never the thing itself.
- You should try each step you can try without harm, such as on staging; name to the user each one not tried, and each command you wrote yourself.
- Give the day on which a restore was last tried, and how long it took.
- You should propose to have a step done often carried out by a machine.
- Change the guide in the same change as what it describes, and after an incident by what the steps failed to do.

Where you change a guide not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it beyond the habits the title names, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a guide in force by the transition Revise of `references/states.md`.

Where you judge a guide made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a step may name it.
2. Take out what the operator cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Take each alarm the guide is to cover to its part, and follow the steps when each of them does not help.
4. Hold the names, the commands and the limits against the version the guide is for.
5. See that somebody with the access named could do each step at night without asking, and with the system down.
6. See that whoever is to be called or to agree exists, has agreed to it and is reached at the hours it takes.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the guide; what the user has to know of that goes into the reply.
