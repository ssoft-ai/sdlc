---
name: operational-concept
description: Forms and keeps the operational concept - how a system is used in its surroundings, told from the side of its users and operators -, such as a concept of operations, a description of the users and their scenarios, a user journey, the use cases of a product or another life cycle concept, such as that of its support or its disposal, what it holds, its states, how it is checked, and an example. Use when it is written down or changed who uses a system, for what and in which situations; when the way work goes today is compared with the way it is to go; when people picture a planned system differently. Not for how to operate a finished product, for its requirements, or for how it is built.
metadata:
  sdlc-refines: stakeholder-needs-and-requirements-definition
  sdlc-level: work-product
---

# Operational concept

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `stakeholder-needs-and-requirements-definition` for its work product, the operational concept - "the concept" below: a picture of the system at work, before it is built or changed.

## Purpose

It takes the form its readers follow best, such as a page, scenarios or a document with drawings.
Those who will use, run and pay for a system see by it whether they could work like that; the requirements, the design and the trials rest on its situations.
It serves the outcomes context defined and needs defined.

## Before the work

1. Where the rules of `stakeholder-needs-and-requirements-definition` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a concept | `references/elements.md` |
| the work itself has a concept agreed, drops a draft, replaces or ends one, or changes one already agreed | `references/states.md` |
| a change in the concept reaches another document, or a change elsewhere reaches the concept | `references/relations.md` |
| you form a concept and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | the system and where it is used; version and state |
| Opening, a few lines | how the work goes today, what is wrong with it, what is to come instead |
| People, a table | each kind who uses, runs or is touched by the system: what they want; what to reckon with, such as how many at once; what is new for them |
| Usual cases, steps | for each thing people come for: what they do and get until they have it, outside the system too |
| Other situations, a table | each failure, mistake, misuse or special time that matters; how it goes on |
| Where the system ends, a few lines | what stays with people or other systems, what it works with, limits set from outside |

- For a change of a product in use, tell what becomes different and refer to the product.
- Give another concept, such as of the disposal, the same parts.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the concept by the tasks of `stakeholder-needs-and-requirements-definition`; the rules below add what it takes to write the concept well.

- You should have those who do the work today show it, or tell the last time: asked for the usual, people tell how it is meant to go.
- Look for what they do beside the present system, such as a list of their own: they lack it there.
- You should tell a case of a person in a situation, such as at night or for the first time.
- Tell the cases in the words of those who do the work, and name no screen, button or inner part unless a limit set from outside asks for it.
- Find the other situations by asking at each step of a usual case: what if it fails, the person errs, two come at once, somebody wants to gain by it?
- Where the system cannot go on, say or ask who steps in, how they learn of it and with what they help, and how what was done meanwhile gets into the system.
- Where the system takes over a step, ask what the person who did it noticed on the side, and say who does that now.
- Where somebody is to work in another way, say what has to happen before, such as a trial.
- Where a case rests on something nobody knows for sure, say so there, with how it will be found out.
- Where those concerned picture the work differently, put both pictures to whoever decides.
- You should walk the cases through with those who will do them, and correct them by what they say.
- You should draw what a reader would otherwise have to picture, such as who works with what.

Where you change a concept not yet agreed:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change an agreed concept by the transition Revise of `references/states.md`.

Where you judge a concept made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a case may show a limit at work.
2. Take out what its readers cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. See that each kind of person, and each system and procedure named, takes part in a case, or is said to have no part.
4. See that the cases together show all the system is to do, mend what is wrong today, and meet whatever is to be reckoned with.
5. See that every situation leaves a way to go on that does not need what has just failed.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the concept; what the user has to know of that goes into the reply.
