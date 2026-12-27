---
name: problem-report
description: Forms and keeps the problem report, the report of a problem or a nonconformity found, such as a bug report, a defect report, a test incident report, a list of defects, a nonconformance report or a corrective action request - what it holds, its states from open through analysed and resolved to closed, how it is checked, and a typical form of it. Use when a bug, a defect or a nonconformity is filed as an issue or a report, or such a report is triaged, updated, deferred, resolved, merged as a duplicate or closed; when what it must hold or its state is in question. Not for analysing the problem, deciding the response to it or making the fix.
metadata:
  sdlc-refines: quality-assurance
  sdlc-level: work-product
---

# Problem report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `quality-assurance` for its work product, the problem report - "the report" below: a problem or a nonconformity, from the day it was found until it is settled.

## Purpose

It takes the form the project keeps its problems in, such as an issue of a tracker or an entry of a register; a defect report and the report of an anomaly met in a test are forms of it.
Whoever corrects the problem can bring it about by the report, whoever decides sees whom it stops, whoever meets it too finds a way around.
It serves the outcomes evaluations performed and results provided.

## Before the work

1. Where the rules of `quality-assurance` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a report | `references/elements.md` |
| the work itself analyses, defers, resolves, reopens, joins or closes a report | `references/states.md` |
| a change in the report reaches another document, or a change elsewhere reaches the report | `references/relations.md` |
| you form a report and the project sets no form of its own | `references/example.md` |

## Form

Fill in the form the project sets, such as a template of its tracker; elsewhere use only these parts, in a short report without headings.

| Part | Holds |
|---|---|
| Title, with the fields of the tracker | what fails, where and when; its severity |
| What goes wrong | who cannot do what, how often, since when, if known; a way around, if tried |
| Steps, then Expected and Actual, a line each | the shortest way to it; what should come, by what rule; what comes, word for word |
| Seen in | exact version, environment; how many tries of how many; the nearest case that works, if tried |
| Cause, once found | where it lies, what proved it |
| Fix, once agreed | what changes, by whom, in which release; what prevents another, if settled |
| Outcome, closed or deferred | what was seen in which version, or who decided so and why |

- A new report mostly ends with Seen in; mark a supposed cause so.
- Without steps, as from reading the code, give the rule not met and what shows it.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the report by the tasks of `quality-assurance`; the rules below add what it takes to write the report well.

- Search the reports first, the closed ones included: add what is new to an open one of the same problem, and name in a new one the closed one it resembles.
- Make a report of its own for each problem that can be corrected by itself.
- Word the title by what fails and when, with the words of the message, so that others who meet it find it, not by the correction you have in mind.
- Try the steps where that harms nobody, and leave out what the failure does not need; where it does not come again, file what was tried, and make up no steps.
- Keep what was seen apart from what you suppose.
- Where nothing says what should come and it is not plain, ask whether it is a fault or a wish.
- Set the severity, in its field, by what stands still and for how many, not by the tone or by the effort; leave the order of work to whoever decides on it.
- Give a message as text, and of a log the first error with its lines around it; attach the rest.
- Take out passwords, keys and personal data before you send it, and name a dump of a process by where its owner keeps it.
- Report a weakness somebody could exploit in the private way the project names, not where everybody reads.
- Take a cause as confirmed once an experiment turns the failure on and off; ask then why no test had caught it.
- Give a way around with its limits and how to take it back.
- Close a corrected one once the failure is seen to stay away with the correction, at the merge only where that was seen before it; tell whoever reported it.

Where you change the report:

- Correct what is wrong where it stands; add what came later, such as a cause or another occurrence, below it or as a comment, and leave what others wrote.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Under an agreement, keep the reports, the closed ones included, as it provides.

Where you judge a report made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the title may name what the rest explains.
2. Take out what its readers cannot use: a person who has no part in it, a log nobody needs to see it happen, a story of the past beyond the few words a rule needs as its reason.
3. Follow the steps, where that harms nobody, with nothing but the text: the same failure comes, or the report says that it does not always.
4. Hold the state, the release and the severity against what was decided and done, and find the report under its identifier.
5. See that no other open report carries the same problem.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the report; what the user has to know of that goes into the reply.
