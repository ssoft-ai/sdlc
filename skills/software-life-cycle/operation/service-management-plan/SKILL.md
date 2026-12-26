---
name: service-management-plan
description: Forms and keeps the service management plan - how a service in use is run, watched, supported and improved as a whole, towards which goals, by whom and with what -, such as an operations plan, an operation strategy, a service management policy, the page of a team on how it runs its service, or the plan by which a new or changed service is brought into use (service plan), what it holds, its states, how it is checked, and an example. Use when it is settled how a service is operated, who is on duty, what comes first and at which limits someone acts; when a service is to be started, taken over from a project or changed so that its running, its support or its agreements change; when nobody is sure who answers for a part of the running. Not for the steps an operator takes, the levels promised to customers, the way users get help or problems are handled, the load a service can carry, nor the plan of a release, of an installation or of building the product.
metadata:
  sdlc-refines: operation
  sdlc-level: work-product
---

# Service management plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `operation` for its work product, the service management plan - "the plan" below: how a service is run, watched and improved as a whole; an operation strategy, a service management policy or the plan of a new or changed service is one too.

## Purpose

It takes the form the project keeps its plans in, such as a page those who run the service share.
By it each of them knows what falls to them, when they are on duty and at which value they act; whoever pays sees what it takes.
It serves the outcomes services delivered, performance monitored and customer supported.

## Before the work

1. Where the rules of `operation` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a plan | `references/elements.md` |
| the work itself puts a plan in force, drops, replaces or ends one, or changes one in force | `references/states.md` |
| a change in the plan reaches another document, or a change elsewhere reaches the plan | `references/relations.md` |
| you form a plan and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title | the service, for whom; once in force, since when and by whose decision, and until then that it is proposed; what comes first when aims collide |
| Goals, a table | what the users need and were promised; at which value somebody acts |
| Who does what, a table | each activity, such as failures, requests, backup and protection: when, who answers for it, who stands in, where its steps stand |
| When somebody is there | who is on duty when, and what happens when somebody is away |
| What it rests on | the money and the services of others, how each is reached, what is done when it fails |
| How we go on | when changes go in; who hears what; who looks when at whether it still suits |

- Where the plan brings in or changes a service, add the elements of `references/elements.md` from New or changed service to Documents to change.
- Where only a part is asked for, such as the policy, give that alone.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the plan by the tasks of `operation`; the rules below add what it takes to write the plan well.

- Start from how the service is run now and what has gone wrong with it.
- Take the goals from what the customers were promised and need, and set the value at which somebody acts so that time is left before the promise is broken.
- Give a duty only to somebody who has agreed to it, to a person, not a team; name to the user what nobody answers for.
- Set no hours the people named cannot cover when one of them is away.
- Let an alarm wake somebody only for what cannot wait and what they can change.
- Say of a duty at night how soon one acts, who is called next, and what rest follows.
- Hold what the services of others promise against your own goals, and name to the user where they give less.
- Plan the restoring of a backup, not only the making.
- You should tie the changes to the goals: where most of the failures a promise allows are used up, only corrections go in.
- Settle who runs and supports a new service, and with what time and money, before customers hear of it.
- Give what a new service costs each month beside what it costs to bring in.
- Have those who will run a new service carry out its procedures themselves before it is taken into use, while the makers still help.

Where you change a plan not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a plan in force by the transition Revise of `references/states.md`.

Where you judge a plan made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a table may name the value a rule turns on.
2. Take out what those who run the service cannot use: a person who has no part in it, an amount nobody among them decides on, a story of the past beyond the few words a rule needs as its reason.
3. Play a failure at night through the plan, with one person away: somebody is called, knows what to do, and is relieved.
4. Hold the goals, the values and the hours against each agreement on the service.
5. See that each document referred to exists and says what the plan takes from it, and that for a new or changed service each one to change, and what has to be learned, has its day before the service is offered.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the plan; what the user has to know of that goes into the reply.
