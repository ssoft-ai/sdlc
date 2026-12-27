---
name: infrastructure-plan
description: Forms and keeps the infrastructure plan - how the environments, servers, pipelines, tools, devices and workplaces of a project or an organization are set up, changed and developed further, by which principles, in which steps, by whom and at what cost -, the infrastructure strategy, the development environment plan, the plan of delivery and support (logistics support plan) and of safety at work included, what it holds, its states, how it is checked, and an example. Use when the environment of a new project is planned; when a build server, a repository host or a tracker is to be replaced or moved; when an office or a workshop is fitted out or made safe; when equipment goes to several places; when it is settled which tools and platforms are used and where that is to go in the next years; when work is no longer to hang on a single machine. Not for bringing the product into use, for the load a service has to carry, for the work on the product, for what a tool has to be able to do, nor for ordering from a supplier.
metadata:
  sdlc-refines: infrastructure-management
  sdlc-level: work-product
---

# Infrastructure plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `infrastructure-management` for its work product, the infrastructure plan - "the plan" below: how what the work is done with comes to be what it has to be, and stays so.

## Purpose

It takes the form the project keeps its plans in; a strategy or a plan of safety may stand in it or apart.
Whoever pays sees what gets better at what cost, whoever sets things up what to do by when, the others when something stops.
It serves the outcomes requirements defined, elements specified, elements obtained and elements implemented.

## Before the work

1. Where the rules of `infrastructure-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a plan | `references/elements.md` |
| the work itself decides on, ends or drops a plan, or changes one in force | `references/states.md` |
| a change in the plan reaches another document, or a change elsewhere reaches the plan | `references/relations.md` |
| you form a plan and the project sets no form of its own | `references/example.md` |

## Form

Use these parts, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | what it covers; draft, or in force since when, by whose decision |
| Opening, a few lines | what gets better, for whom, by when; what is wrong today; why this way, where another was weighed; the costs together, where known |
| Principles, beyond a single change | how the next case is decided |
| Elements, a table | for each thing set up, changed or withdrawn: what for; configuration and place; cost, once and running, where known; who then looks after it |
| Steps, a table | by when, what, who, how one sees that it is done; trials, interruptions and the end of the old are rows |
| Way back, where something in use changes | until which step, and how |

- Where people can be hurt, add a table: each danger, what is done, by whom.
- For a single tool, an issue with the steps is enough; where only a part is asked for, give that alone.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the plan by the tasks of `infrastructure-management`; the rules below add what it takes to write the plan well.

- Count the steps back from the day of the need, with time for a trial and a second one.
- Look first for what stops the most people when lost, and for what only one person can set up.
- Where a second element is to stand in for the first, name what both rest on, such as a room, an account or a key.
- Before a move, take from the logs and settings of the old element what hangs on it, such as nightly jobs, links and rights, and plan each.
- Switch the old element off only once the new one has carried the real work; you should first move a part that can be spared.
- At the switch, stop all writing to the old element, and give it a last day, with what becomes of its data, accounts, keys and contract.
- Where an element will hold what cannot be made again, plan a backup, restored on trial, before the real data go in.
- Say how long an interruption is, what people do meanwhile and who tells them.
- Before a step counts on a delivery, an access, a room or an hour, ask whoever gives it.
- Count the upkeep as a cost too, its hours included, and say what each figure rests on.
- Write a principle so that it settles a case, such as "a device of our own only where a hand has to touch it", and name each exception.
- Ask those who work in a place for its dangers, and rather remove one than count on gloves.

Where you change a plan not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a plan in force by the transition Revise of `references/states.md`; you may mark a step as done without that.

Where you judge a plan made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name the sum and the last day.
2. Take out what its readers cannot use: a person who has no part in it, a setting nobody asked for, a story of the past beyond the few words a rule needs as its reason.
3. Hold the plan against the infrastructure requirements, and name to the user one it misses.
4. Go through the steps in order: at each moment the work can go on or knows of the interruption, and one can go back until the step named.
5. Add the costs up, and hold them against what was granted.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the plan; what the user has to know of that goes into the reply.
