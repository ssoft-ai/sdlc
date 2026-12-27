---
name: acceptance-plan
description: Forms and keeps the acceptance plan - how it is found out whether something delivered is accepted, by which criteria, how each is checked, by whom, with what and by when -, such as an acceptance test plan, a user acceptance test (UAT) plan, an acceptance procedure or a sign-off checklist for a delivery, what it holds, its states, how it is checked, and an example. Use when the acceptance of an order, a release or a migration is prepared; when acceptance criteria are turned into checks; when it is laid down who signs off. Not for finding out whether users can or will use something, for the result of the acceptance, for the steps by which a system with its devices is tested, for a project's own tests before it delivers, or for the acceptance criteria of a single issue.
metadata:
  sdlc-refines: acquisition
  sdlc-level: work-product
---

# Acceptance plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `acquisition` for its work product, the acceptance plan - "the plan" below: how the party that receives something finds out whether to accept it.

## Purpose

It takes the form the parties use, such as a table, a list of test cases or a part of the contract; an acceptance test plan is such a plan, and an acceptance procedure one that holds the steps of the checks too.
Both sides know by it beforehand what is looked at and what counts as met, and whoever decides what a yes rests on.
It serves the outcome product accepted.

## Before the work

1. Where the rules of `acquisition` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a plan | `references/elements.md` |
| the work itself puts a plan in force, drops, completes or stops one, or changes one in force | `references/states.md` |
| a change in the plan reaches another document, or a change elsewhere reaches the plan | `references/relations.md` |
| you form a plan and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the parties set another form.

| Part | Holds |
|---|---|
| Title, with a line below it | what is to be accepted, in which version; version and state of the plan; once agreed, by whom |
| Opening, a few lines | by which agreement; where settled, who decides by when, and what follows from the yes, such as a payment |
| What is checked, a table | for each criterion: when it is met; how that is checked; who does it |
| How it is checked, a few lines | where, on what, with which data; what holds for every check |
| Days, a table | when, what, who: from what has to be there first to the second try and the decision |
| If something fails | who is told; who corrects it, by when as the agreement sets; what is tried again; what leads to a yes, a yes with exceptions, a no |

- For something small, the criteria with a check for each are enough; where only a part is asked for, give that alone.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the plan by the tasks of `acquisition`; the rules below add what it takes to write the plan well.
Where another process receives the thing, such as a release taken into use, its tasks hold in place of those of `acquisition`.

- Take the criteria from the agreement, or from the requirements agreed where it names none, and add none they do not hold.
- Name to the user a need no criterion covers: it is met by a change of the agreement, not by the plan.
- Where the two sides could read a criterion differently, such as "fast", settle its reading with the supplier in writing before the delivery.
- Describe a check so that somebody else comes to the same result: on what, how often, compared with what.
- You should check where and how the thing will be used, with those who will use it; what the supplier shows proves only their way.
- Where a criterion speaks of it, check also what happens when things go otherwise, such as a lost network or a wrong entry.
- You should begin with what stops everything else where it fails.
- Check a guide, source code or an account by using it, such as by building from the code by the guide alone.
- Where the agreement takes silence, a payment or real use for acceptance, say so with the day, and let nothing be used for real before the decision unless the supplier has agreed that it is none.
- Plan the time for a correction and a second try before the last day; where they do not fit, say what then moves by the agreement, or tell the user.
- Before the first check, have whoever decides settle which failure stands against a yes, by what it hinders in the use, and who may agree to an exception, in writing.
- Have the supplier change nothing unannounced while the checks go on, and repeat after a new version what it can have touched.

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

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the days may name the decision.
2. Take out what those who check, supply or decide cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. See that each criterion taken over has a check, and each check a criterion.
4. Make up a result just short of each criterion: both sides call it missed without a discussion.
5. See that the people, the devices and the data are there on their days.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the plan; what the user has to know of that goes into the reply.
