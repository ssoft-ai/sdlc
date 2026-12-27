---
name: evaluation-report
description: Forms and keeps the evaluation report, an audit report included - how far a product, a process, a tool, a supplier or a way of working meets given criteria, on what evidence, with what findings -, what it holds, its states, how it is checked, and an example. Use when a repository, a dependency, a team's practice or a document is assessed, audited or scored against rules, a standard or a checklist, and the result is to be told; when it is asked how well something complies or where it falls short; when an audit is answered or its findings are closed. Not for how mature or capable a way of working is by a scale, the note that a single check was done, the results of tests, the findings of a review of a change, choosing among options, nor for the status of a project.
metadata:
  sdlc-refines: quality-assurance
  sdlc-level: work-product
---

# Evaluation report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `quality-assurance` for its work product, the evaluation report - "the report" below: how far something meets given criteria, and on what evidence.
An audit report is one: the parties agreed on the audit, and those who evaluate have no part in what they evaluate.

## Purpose

It takes the form its receivers need, such as an answer to the user, an entry in a problem report or a document for the audited party.
Whoever asked decides by it whether to rely on what was evaluated; its owner sees what to correct first.
It serves the outcomes evaluations performed and results provided.

## Before the work

1. Where the rules of `quality-assurance` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, such as the agreements of an audit, or you review a report | `references/elements.md` |
| the work itself issues, corrects or closes a report, or enters an answer to a finding or its state | `references/states.md` |
| a change in the report reaches another document, or a change elsewhere reaches the report | `references/relations.md` |
| you form a report and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title and a line | what was evaluated, in which version or state; against what, by its version; by whom, when; for an audit also who took part for each side, and how independent the auditors are |
| Opening | how far the criteria are met, or that the evidence does not show it; what this means for whoever asked |
| Results, a table | for each criterion: met, not met, its value where the criteria set a scale, or not evaluated and why; on what this rests, such as 30 of 118 cases |
| Findings | each, the gravest first: its number, the criterion not met, what was found and where, its problem report if any, what it causes here, what is proposed; once answered, the answer and the state |
| Limits | how the evidence was obtained, and what cannot be concluded from it |

- To a question give only the opening, the findings and what was not evaluated.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the report by the tasks of `quality-assurance`; the rules below add what it takes to write the report well.

- Where a criterion comes neither from the request nor from the project, say so; where it can be read in two ways, say which you took.
- Give for each finding the place it can be seen at, such as a file with its line or a command with its output.
- Open what a tool reports before you call it a finding, and say what the tool cannot see.
- Look for what speaks against a finding, such as an exception granted, before you report it.
- Give the effect a finding has here, not the worst its kind can have.
- Keep what was found apart from what you conclude; give a cause only where the evidence shows it.
- Tell what is not met from what you found no evidence on.
- Report findings of the same cause together, with each place.
- Say how a sample was chosen, and give its result as that of the sample alone.
- Give a score only where the criteria say how it is reached.
- Keep apart from the findings what meets the criteria and could be better.
- Say of each finding an earlier evaluation left open whether it still stands.
- Where a finding cannot wait, tell its owner before the report comes; give the place of a hole still open, such as a vulnerability, only to whoever asked and those who close it.
- Ask for a change in the report of another party only on the ground of the request, the evidence, an agreement or a rule that party follows, and set mere suggestions apart.
- Where you answer a report, form only the answer to each finding: what is accepted or why not, what is done, by whom, by when.
- You should let the owner of what was evaluated correct the facts before the issue.

Where you change a report not yet issued:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a report already issued only by the transitions Correct and Update of `references/states.md`.

Where you judge a report made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name the gravest finding.
2. Take out what whoever asked, or the owner, cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. See that each criterion has a result, and that each finding names one that asks for what is missing.
4. Look at each finding again at the place it names, and count each figure again.
5. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the report; what the user has to know of that goes into the reply.
