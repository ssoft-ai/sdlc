---
name: installation-record
description: Forms and keeps the installation record - which version of what was installed where, when and by whom, what happened on the way and with what result, such as a deployment log, an entry in a journal of changes or a report to the customer -, what it holds, its states, how it is checked, and an example. Use when a system or a release has been installed, deployed, upgraded or rolled back and it is to be recorded or reported; when someone asks what was deployed when, by whom, or how a deployment went; when such a record is corrected. Not for planning the installation, its instructions, which versions run now, nor for an incident in operation.
metadata:
  sdlc-refines: transition
  sdlc-level: work-product
---

# Installation record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `transition` for its work product, the installation record - "the record" below: what was done and found when a system was installed in an environment.

## Purpose

It takes the form the project keeps its records in, such as an entry a deployment tool writes, a comment in the issue of the installation or a report for the customer.
Whoever was not there knows by it what runs since when, traces a later failure to what was changed, and can repeat the installation or take it back.
It serves the outcome installed and capable.

## Before the work

1. Where the rules of `transition` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, such as who issued it to whom, or you review a record | `references/elements.md` |
| the work itself opens or closes a record, or corrects a closed one | `references/states.md` |
| a change in the record reaches another document, or a change elsewhere reaches the record | `references/relations.md` |
| you form a record and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the agreement or the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | the product, the exact version, the place and the day; the state it was left in, such as working, taken back or installed in part, and since when |
| What and by whom, a few lines | the environment, or the part of it changed; who or what installed it; where known, the version replaced and on whose decision |
| What happened, a single table | by the clock, with its time zone: each step, check, setting changed, interruption and trouble, with what came of it |
| Left open | what remains, and what has to change before the next installation; with who does it, where that is settled |

- Where a tool writes the record, add only what it lacks, such as why a step was started again.
- To a question, answer with the version, the place, the time and the result, and of the rest only what it needs.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the record by the tasks of `transition`; the rules below add what it takes to write the record well.

- Where you carry out the installation yourself, write each event down when it happens, with the time the system shows.
- Take the version from the running system, on each machine, not from the order or a pipeline that ended green; where nobody can look, say what the version rests on.
- Say of a check what was looked at and what was seen, not "OK"; where nothing was checked, say so all the same.
- Where a check would pass with a broken system too, such as one that asks only whether the process runs, say no more than it shows.
- Record an installation that failed or was taken back like one that worked, with the state each part and the data are in now: going back to the old program does not take back what was changed in the data.
- Give an interruption as the users met it, from the first request refused to the first one served again, and, where a limit was agreed, whether it was kept.
- Enter a setting changed by hand with its old and its new value; where the next installation would undo it, enter under Left open that it has to go to where the settings are kept.
- Name the cause of trouble only where somebody has shown it; otherwise say that it is not known, and name the problem report.
- Where the record is written afterwards, say what each time and result was taken from, and which could not be found out; reckon none from the plan.
- Where a plan was followed, enter also each step left out or done otherwise.
- Where a step misled or failed, say what has to change before the next installation.
- Where it goes to customers who only use the service, give what they notice or have to do, and leave out the names of internal machines.
- Give the name of a changed secret, never its value; where a log referred to shows one, tell the user: it must be replaced.

Where you add to a record still open:

- Put a new event below the earlier ones, and leave these as they were written.
- Bring the title and what is left open in line with it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Correct a closed record by the transition Correct of `references/states.md`; enter an error found since with its day.

Where you judge a record made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the line below the title may name the time from which it works.
2. Take out what whoever runs the system or installs it next cannot use: a person who has no part in it, an amount they do not decide on, what led up to the installation.
3. Hold the version and the times against the system, the tool and the logs.
4. See that the state in the title agrees with the checks, the trouble and what is left open.
5. Ask as somebody who looks for the cause of a fault three months later: they see all that was changed that day, and when.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the record; what the user has to know of that goes into the reply.
