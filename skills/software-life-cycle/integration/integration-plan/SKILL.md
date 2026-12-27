---
name: integration-plan
description: Forms and keeps the integration plan - in which order the parts of a system are put together, what is checked at each step and what stands in for a part that is not ready, such as a stub or a mock -, what it holds, its states, how it is checked, and an example. Use when several parts have to work together, such as services, modules, a client and a server, or a third-party system, and someone asks in which order to combine them or how to connect them step by step; when parts made by different people or at different times come together; when such a plan is reviewed, approved, revised or dropped. Not for planning the tests of a part alone, merging branches, nor for installing the finished system.
metadata:
  sdlc-refines: integration
  sdlc-level: work-product
---

# Integration plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `integration` for its work product, the integration plan - "the plan" below: how parts are combined step by step, with a check at each step.

## Purpose

It takes the form the project keeps its plans in, such as a section of an issue or a page; the integration strategy may stand in it.
Those who make a part see by it when it is needed and in what state, those who combine what to look at before they go on, whoever decides what is done when a part is late.
It serves the outcome approach defined.

## Before the work

1. Where the rules of `integration` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, such as the work of making a part, or you review a plan | `references/elements.md` |
| the work itself approves, completes or drops a plan, or changes one already approved | `references/states.md` |
| a change in the plan reaches another document, or a change elsewhere reaches the plan | `references/relations.md` |
| you form a plan and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form; for few parts the steps alone do.

| Part | Holds |
|---|---|
| Title, with a line below it | what is combined; its state, once approved by whom and when |
| Parts, a table | each part; who makes or supplies it; when it is there, if known; where it meets which other, and where that interface is described |
| Steps, a table | in order: what is added; what has to be ready before, by whom; what stands in for a missing part; the check, with the result expected; who does it, when, where settled |
| Below the steps, a few lines | why this order, where another was open; what a stand-in does not show; which checks run again, when |
| When it goes wrong, a few lines | how one finds the part at fault, and who corrects it; the way back, where a step touches what is in use; what is done when a part is late or an assumption fails, and who decides, where settled |

- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the plan by the tasks of `integration`; the rules below add what it takes to write the plan well.

- Before you set the order, read each interface as each side has it, in its description or its code, and name to the user where they differ.
- Ask of each interface what descriptions mostly leave out: units, time zones, empty values, and what happens to a call that is late, repeated or refused.
- You should combine early the parts whose working together is least certain, with a thin path through all of them first.
- You should leave something that works after each step, and add so few parts that a fault can be traced to one.
- Take a part in only after it has passed its own checks, and note its version in the build list.
- Where a part can come late, you should order the steps so that the others go on without it.
- Make a stand-in answer as the part does, its errors included, and do not count its check as one of the part; a test service that differs from the live one is a stand-in too.
- Before you count on the part of somebody else, establish from the agreement or what they publish what comes, in which form and when.
- Check at each step a case that has to fail too, not only the one that has to work.
- You should have the checks of earlier steps run again by a machine after each later one, and whenever a part changes.
- Where an interface in use changes, add the new beside the old, move each user over, and take the old away last.
- Name each requirement only the combined parts can meet at the step that shows it, or say that the verification plan does.
- Where several teams take part, say who hears of each result, and where.

Where you change a plan not yet approved:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change an approved plan by the transition Revise of `references/states.md`.

Where you judge a plan made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a step may name the day of its part.
2. Take out what whoever makes, combines or checks a part cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. See that each part enters at a step, and that each stand-in leaves at one or is named as staying.
4. See that each interface is checked with the parts themselves on both sides, or named as not checked.
5. See that no step needs what a later one brings.
6. Hold the days against the project plan and the word of those who supply a part.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the plan; what the user has to know of that goes into the reply.
