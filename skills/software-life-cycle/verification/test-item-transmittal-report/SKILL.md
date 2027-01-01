---
name: test-item-transmittal-report
description: Forms and keeps the test item transmittal report - the handover of a build, a release candidate, a document or a whole system to those who test it, with which version it is, where it lies, what state it is in, what is new, what is known not to work and who agreed to hand it over -, such as the message that a candidate is ready for testing, a build handover note or the slip with a device sent to a test lab, what it holds, its states, how it is checked, and an example. Use when something is given to testers or taken in by them; when testers ask what exactly they have, what is new in it or what is not to be tested yet; when an item in test is taken back, refused or replaced by a newer build; when a template for such a handover is made. Not for a delivery to a customer, for the approval or the notes of a release, for asking for the review of a change, for the results of the tests, nor for passing unfinished work to a colleague.
metadata:
  sdlc-refines: verification
  sdlc-level: work-product
---

# Test item transmittal report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `verification` for its work product, the test item transmittal report - "the report" below: what those who test are told about the item they are given.

## Purpose

It takes the form the project defines, such as a comment in the issue of the release, a message to the testers, a page the pipeline fills in or a slip that goes with a device.
The testers see in it that they have the right item and where to look first; whoever reads a result later, what it was about.
It serves the outcome element verified.

## Before the work

1. Where the rules of `verification` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a report | `references/elements.md` |
| the work itself hands an item over, takes it in, refuses, replaces or withdraws it, or changes a report already handed over | `references/states.md` |
| a change in the report reaches another document, or a change elsewhere reaches the report | `references/relations.md` |
| you form a report and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form; leave out what the place shows, such as sender and date.

| Part | Holds |
|---|---|
| Title | the item with its exact version, for which tests, where it is |
| Opening, a few lines | how one sees that it is the right one; what it is tested against; where settled, by when, and by whose word or which rule it is handed over |
| New | each change since the version tested last or in use, by its issue, with what it can have touched; what was expected and is missing |
| How far it is | what was tested and reviewed, with what result; what was not; where you expect faults |
| Known not to work, a list | each by its problem report; whether to leave it out |
| To begin | access, data, tools; what may not be done with it; whom to ask |

- What the testers answer, such as refused or done, goes below.
- For a build a team tests itself, a few lines are enough.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the report by the workflow of `verification`; the rules below add what it takes to write the report well.

- Hand over a version that no longer changes, and name it by what cannot move, such as a commit, a digest, a serial number or the edition of a document, never "latest" or a branch.
- See for yourself that the item is where the report says and answers with its version, before you tell the testers. Where you cannot look, have somebody do it, and say who did.
- Take the changes from the history between the two versions, not from memory, and name also those nobody sees, such as a setting, a library or a column.
- Say of a check that passed on an earlier version that it did, and what has changed since.
- Where the place of the tests differs from the real use, such as in a switch, the data or a neighbour replaced by a stand-in, say so.
- Keep the item unchanged until its tests have ended, and say who frees the place.
- Never exchange the item under a report; give a corrected one a report of its own, with what is to be tested again.
- Say where a password or a key is found, and keep it out of the report.
- Where a thing travels, say what goes with it, in which state it left, how it is packed, and where and when it goes back.
- You should let the pipeline fill in what it knows, such as the version and the changes.
- Where a tester asks about the item, give its version with the answer.

Where you change a report not yet handed over:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change one already handed over by the transition Correct of `references/states.md`; a newer item goes by Replace.

Where you judge a report made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the title and the opening are read alone at first.
2. Take out what those who test cannot use: a person who has no part in it, how the item was built, a story of the past beyond the few words a rule needs as its reason.
3. Hold the version in the report against the one found at its place, and against the one the approval was given for.
4. See that each difference from the earlier version stands under New.
5. Go through the first test in thought: it can begin without a question.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the report; what the user has to know of that goes into the reply.
