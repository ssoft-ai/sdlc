---
name: review-minutes
description: Forms and keeps the review minutes - the record of a review held, such as a technical review, a management review, a joint review, an inspection, a walk-through or a code review -, what they hold, their states from draft through approval and distribution to closure, how they are checked, and a typical form of them. Use when the minutes, notes or record of a review or a review meeting are written, approved, corrected or distributed; when the findings, decisions or action items of a review are recorded or their status is updated; when what the minutes must hold or their state is in question. Not for holding the review, evaluating what it reviews, deciding its outcome or carrying out its action items.
metadata:
  sdlc-refines: verification
  sdlc-level: work-product
---

# Review minutes

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `verification` for its work product, the review minutes - "the minutes" below: the record of a review held, of whatever kind, such as a technical review, a management review, an inspection or a code review.
The record of a meeting that reviews nothing is another work product.

## Purpose

They take the form the project keeps the records of its reviews in, such as a document or the threads and approvals of a merge request.
Whoever was not there goes on with the work by them, and whoever was there finds in them what was agreed and nothing else.
They serve the outcomes technical reviews held and evidence provided, and the outcomes of the process holding the review where another process holds it.

## Before the work

1. Where the rules of `verification` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, such as the material presented, or you review minutes | `references/elements.md` |
| the work itself approves, issues, replaces or ends minutes, or changes minutes already approved, the state of a finding included | `references/states.md` |
| a change in the minutes reaches another document, or a change elsewhere reaches the minutes | `references/relations.md` |
| you form minutes and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form or keeps the findings in threads: then the threads are the rows.

| Part | Holds |
|---|---|
| Title | the review and what it reviews, with the number the project gives it |
| Outcome, a few lines | the version reviewed and the day; whether it can be used, and what must be done first; that nothing was found, where so; who agreed to that; what of it nobody able to judge it has examined |
| Findings, a single table | a row for each finding: where; what is wrong, against what, how grave as the review judged it, and what comes of it; what was agreed; who does it by when, and what closes it; its state |
| Present, a line | who took part, and who was gone when the outcome was agreed |

- Give a decision, a task and an open question no list of their own: each is a row of the table, an open one with who settles it and by when, or that the review named nobody.
- Name a finding in the outcome by its number alone.
- Put first what matters most, and gather trifles in a single row.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the minutes by the workflow of `verification`, and of the process holding the review where another holds it; the rules below add what it takes to write the minutes well.

- Keep the minutes where the project keeps the records of its reviews, such as with what was reviewed or in the merge request.
- Write as agreed only what was agreed, as open only what the review left to be settled, and leave out an idea nobody took up.
- Close a finding by the check that shows it corrected, not by the word of whoever corrected it; one corrected in part is open, with what is missing.
- Give what became known after the review with its own day, apart from what the review knew.
- Give a finding the review rejected a short row with the reason; leave out one its author took back as a mistake of their own.
- Tell no course of the talk, and name who said something only where an objection hangs on it.

Where you change minutes not yet approved:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into them, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change approved minutes only by the transitions Update and Correct of `references/states.md`.

Where you judge minutes made by somebody else:

- Say first whether they can be used as they are, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell them: whoever asked has them before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name what matters most.
2. Take out what whoever works by the minutes cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Hold the minutes against what the review left behind: every finding not taken back, every decision and every task stands in them as it was made, and nothing else does.
4. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the minutes; what the user has to know of that goes into the reply.
