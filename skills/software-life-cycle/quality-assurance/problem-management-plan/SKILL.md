---
name: problem-management-plan
description: Forms and keeps the problem management plan - how a project handles bugs, incidents and other problems from their report to their closure, with severities, priorities, times, duties and escalation -, such as a triage guide, a bug policy or an incident management procedure, what it holds, its states, how it is checked, and an example. Use when a project is to say how bugs are reported, sorted, assigned or closed, what counts as critical, how fast one reacts or who is called at night; when labels or workflow states of a tracker for problems are set or changed; when problems lie unanswered or are sorted differently by everyone. Not for reporting, sorting or resolving a particular problem, nor for the changes of features.
metadata:
  sdlc-refines: quality-assurance
  sdlc-level: work-product
---

# Problem management plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `quality-assurance` for its work product, the problem management plan - "the plan" below: how a project handles its problems, incidents included, from the report to the closure.

## Purpose

It takes the form the project keeps its rules in, such as a page; an incident management procedure, for security incidents too, is a form or a part of it.
By it people know where to report, which problem comes first, and what to do when called at night.
It serves the outcome procedures implemented.

## Before the work

1. Where the rules of `quality-assurance` are not in the conversation, load that skill first.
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
| Title, with a line below it | the product; from when the plan holds, once decided, and until then that it is proposed |
| Reporting | what belongs here, and where anything else goes; where one reports, and what the report has to hold; the other place for what does harm by being known, such as a vulnerability or a data leak, and who looks into it |
| Severity, a table | for each, the gravest first: by what one tells it; by when it is answered, and by when corrected |
| The way of a problem, steps | each step to the closure, by whom, who stands in; how far the cause is sought; what the reporter hears; who may close it without a correction |
| What cannot wait, steps | who is called and how, and who if nobody answers, or when it is taken up where nobody is on call; what they may do without asking; who tells those affected |

- For a small project a few lines are enough; where only a part is asked for, such as the labels, give that alone.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the plan by the tasks of `quality-assurance`; the rules below add what it takes to write the plan well.

- Look first at how the last problems were handled; you should keep what worked, and name to the user each report still without an answer.
- Tell the severities apart by what a user or the operation loses or can lose, not by how hard the correction is or who reports it.
- Word a severity by what whoever sorts can see at once, such as "no guest can book", not "significant impact".
- You should keep only the severities that lead to different actions.
- Have a doubt between two severities settled for the graver one, which may be lowered later.
- Say what decides the order where the severity leaves it open.
- Take in a time only where the project sets it or the people named can keep it; tell the user which you propose, and which an agreement asks for that nobody can keep.
- You should give the time of a correction as an aim: before the cause is known nobody can promise more than an answer and the next news.
- For what cannot wait, have the harm stopped first and the cause sought afterwards, with a single person leading.
- You should have somebody other than whoever corrected it try the case the reporter gave.
- Close a report for silence only where the reporter owes an answer, never because nobody has looked at it.

Where you change a plan not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a plan in force by the transition Revise of `references/states.md`.
Bring the labels, the states and the forms of the tracker in line with it, or name to the user what has to change there.

Where you judge a plan made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a step may name it.
2. Take out what its readers cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Sort the latest reports by the plan: two people give each the same severity.
4. Follow a problem of each severity through the steps, also at night, with the person named away and with a time missed: it comes to its closure, and each step has somebody; propose somebody where there is nobody.
5. Hold the times against the agreements with those who rely on them.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the plan; what the user has to know of that goes into the reply.
