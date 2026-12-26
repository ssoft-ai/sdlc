---
name: verification-report
description: Forms and keeps the verification report - what was verified, against what, with what result, what failed, what was not verified and what follows from it -, a test report included, what it holds, its states from draft through issue to correction, how it is checked, and a typical form of it. Use when the results of tests, reviews, analyses or other checks are summed up, reported or judged; when it is asked whether something passed, whether it meets its requirements, what was tested or what remains untested; when a test summary for a change or a release is written; when a trial of the continuity or the availability of a service is reported. Not for the log of a run, the report of a defect, the checks of an AI model in use, nor the minutes of a review.
metadata:
  sdlc-refines: verification
  sdlc-level: work-product
---

# Verification report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `verification` for its work product, the verification report - "the report" below: whether something meets its requirements, by what was checked and what was not.

## Purpose

It takes the form its receivers need, such as an answer after a change, which becomes no output of the project, a section in the request for it, a summary of the pipeline, a test report of any level or a document for the acquirer.
By it whoever decides knows whether to rely on what was checked, and those who made it what to correct.
It serves the outcomes element verified, readiness confirmed, report made and evidence provided.

## Before the work

1. Where the rules of `verification` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a report | `references/elements.md` |
| the work itself issues a report, or changes one already issued | `references/states.md` |
| a change in the report reaches another document, or a change elsewhere reaches the report | `references/relations.md` |
| you form a report and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the plan or the receiver sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | what was checked, in which exact state, such as a commit; against what; when, and by whom |
| Opening, a few lines | whether it meets its requirements, does not, or that this is not shown; what stands in the way; what is proposed for the whole, and what waiting would mean where that is known |
| What failed, a table | for each failure, the gravest first: what goes wrong for whom; its state, with its report; what is proposed |
| Not shown | each part not checked, or checked otherwise than it is used: why, and what can happen because of it |
| What was checked, a table | for each check: the requirements it covers; its result; where the record lies |

- Where a question is asked, answer with the opening, what failed and what is not shown; of the rest give only what the asker needs.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the report by the tasks of `verification`; the rules below add what it takes to write the report well.

- Take each result from the record of the run, never from what was to be expected.
- Hold the number of checks that ran against the number there are: one skipped, not found or broken off has not passed, though the run is green.
- Report a requirement as met only where a check of it ran that would have failed without it.
- See that each result comes from the state the report names; give one from an earlier state with that state, and say why it still holds.
- Where a check passed only when repeated, give each result, and the cause as far as it is known.
- Where a failure lies outside what was checked, such as in the environment, or was there before the change, say by what you know it.
- Say so where a test or what it expects was changed to make it pass.
- Word a failure by what a user or the operation meets, not by the name of the test; put failures of the same cause together.
- Give no share of passed checks as the result: it hides which failed.
- Where nothing failed, say in the opening "no fault was found by these checks", not "there are no faults".
- Keep what is proposed apart from what was found, so that the reader can decide otherwise.
- Where the reader is outside the project, leave out what is internal, such as who said what or what another customer told you, and tell the user.

Where you change a report not yet issued:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Correct a report already issued by the transition Correct of `references/states.md`; a later state of the product gets a report of its own.

Where you judge a report made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name what stands in the way.
2. Take out what those who decide or correct cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Hold each result against its record, and each check of the plan or the request against the report: it stands there as done or as not done.
4. See that somebody who reads only the opening decides as somebody who has read it all.
5. Where the plan says when it is enough, see that the opening agrees with it.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the report; what the user has to know of that goes into the reply.
