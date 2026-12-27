---
name: release-plan
description: Forms and keeps the release plan - which releases of a product are made, what each holds, when, by what criteria and by whom, how a release reaches its environment and how it is taken back -, what it holds, its states from draft through approval to completion, how it is checked, and a typical form of it. Use when a release, a rollout or a deployment is planned, scheduled, moved or changed; when a release strategy is chosen; when a plan to take back a failed release is asked for; when changes are assigned to releases, such as in a roadmap or by milestones; when what the release plan must hold or its state is in question. Not for a first installation or one replacing another system, for the rules of versions, tags and branches, nor for the changelog or for carrying the release out.
metadata:
  sdlc-refines: configuration-management
  sdlc-level: work-product
---

# Release plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `configuration-management` for its work product, the release plan - "the plan" below: what a release holds, when and by what steps it comes into use, and how it is taken back.

## Purpose

It takes the form the project plans its releases in, such as a milestone of the tracker, a page or a document; a rollout plan and a deployment plan are the same work product.
Whoever builds, approves, installs, runs or supports the release sees in it what they do and when, and whoever waits for it what comes.
Whoever decides on the release can say yes or no by it.
It serves the outcomes items managed, status maintained and releases approved.

## Before the work

1. Where the rules of `configuration-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| a release changes what is already in use, such as a version in operation, stored data or an interface others rely on | `references/change-in-use.md` |
| an agreement, a standard or the user asks for an element the form below does not hold, such as the release strategy, or you review a plan | `references/elements.md` |
| the work itself approves, issues, replaces or ends a plan, or changes one already approved | `references/states.md` |
| a change in the plan reaches another document, or a change elsewhere reaches the plan | `references/relations.md` |
| you form a plan and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | the product and the release, by its version; that the plan is proposed, or since when it is approved and by whom |
| Opening, a few lines | what the users can do then, from when, and how long something does not work meanwhile; the next decision needed, by whom and by when |
| Contents, a list | each change by what it does for somebody; what was expected and is not in it; a known fault that goes out with it |
| Steps, a single table | a row for everything that has a day: when, what and where, who, and by what one sees that it is done |
| Way back | the sign by which one turns back, as a figure or an event; who decides, and within what time; how one goes back, how long it takes and what is lost by it |

- The checks, the yes or no with its conditions, each message to somebody and the last moment to turn back are rows of the steps, and stand nowhere else.
- Give no calendar, no list of persons, no plan of messages and no table of risks beside them.
- Where the plan covers several releases, begin with a table, a row for each: its version, what it is for, its day, the state of its plan; give the parts above only for the next one.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the plan by the tasks of `configuration-management`; the rules below add what it takes to write the plan well.

- Establish first what the project already sets for its releases, such as its calendar, its operation guide and the plans of earlier releases.
- You should give the plan the extent the release needs: a corrective release of a library takes a few lines.
- Order the steps so that each finds in place what it depends on.
- Put every check that can be made before the last moment to turn back before it.
- Where a step hangs on a single person, say what is done when that person is not there.
- Whatever was tested, approved or tried holds for the build it was done with; after a new build, plan it anew.
- Work a day out from the steps before it and the time each takes, not from the wish; where the day wished for does not hold, say what stands against it and give the nearest that does.
- Where a day moves, move what hangs on it, and plan the message to those who were told the old one.
- Say from which moment going back loses new data, and put the decision to stay before the loss becomes greater than whoever decides accepts.
- Leave between the release and the day it is needed the time to fail once and try again.
- Before the release is approved, name each change the build holds and the plan does not, and each the plan holds and the build does not.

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

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name what matters most.
2. Take out what whoever works by the plan cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Go through the steps as somebody who did not write them: each tells who, what, where and by what one sees that it is done.
4. Hold the contents, the versions and the days against the tracker, the project plan and the rules of the project.
5. You should have the way back tried before the release, in an environment like the one the release goes to.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the plan; what the user has to know of that goes into the reply.
