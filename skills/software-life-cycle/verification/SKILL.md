---
name: verification
description: Checks by objective evidence that a work product or the software is built to its specified requirements, architecture and design - by test, inspection, analysis, demonstration, technical review or qualification testing - and reports each check failed or not run as such. Use when code, a design, requirements or documents are tested, reviewed or analysed against their specification; when a pull request, a change or a document is reviewed and its findings are written; when test cases and their expected results are chosen; when a test or its expected result would be skipped, removed or changed; when a software item or the system is qualification-tested or declared ready for delivery; when a technical review is held. Not for fitness for the intended use, combining parts, or assuring with independence that the work follows the project's rules.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Verification

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for showing that the software and what is written about it are as required: it tells how tests are made and how a review is carried out.

## Purpose

Find what is wrong before those who rely on the work do, and leave evidence of what holds.

## Before the work

1. Where the rules of `software-life-cycle` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, read the file before going on.

| Condition | File |
|---|---|
| a piece of work or a change of it is reviewed | `references/reviews.md` |
| test cases are thought out, or the expected result of one is set or changed | `references/test-cases.md` |
| several parties hold a review together, on an agenda and criteria they agree | `references/technical-reviews.md` |
| the user, an agreement or the project asks for a strategy or a plan of this work | `references/preparation.md` |
| a finished software item or system is tested for release or delivery | `references/qualification.md` |
| the work is done for an acquirer under an agreement, or a part comes from a supplier | `references/agreement.md` |
| the system uses or contains a machine learning model | `references/ai-system.md` |
| an agreement, a standard or the user asks for the tasks, the criteria or the outcomes of the process, it is assessed, or a rule names a step of it | `references/process.md`, `references/criteria.md` |
| the source of an input or the receiver of an output is asked for | `references/work-products.md` |

## Workflow

1. **What would be bad.**
   Read the need and the requirements before you look at the work itself.
   Write down what would do most harm if it were wrong: something lost or falsified, somebody let in who may not, a rule passed by, a use that cannot be finished.
2. **What shows it.**
   Choose for each requirement what would tell met from missed: a test, a trial with users, a measurement, or reading.
   Spend the effort by the harm, not evenly.
3. **Try to break it.**
   Do what the requirements forbid, in every way that is open to somebody who uses the software, and what they promise at its limits.
   Look for what is not there, such as a use without an answer, before you judge what is.
4. **Conclude.**
   Take as shown only what was seen on the version at hand.
   Settle by the requirement which is wrong where the work and the check disagree.
5. **Report.**
   Say first whether the work can be relied on, then what stands against it, by what it does to those who use or maintain it, the gravest first.
   Name what was not checked, with the reason and, where a command does it, the command.
6. **After a correction.**
   Repeat what the correction can have changed, and the check that found the fault.

## Checks

1. Each requirement has something that would have failed were it missed, or stands among what was not checked.
2. No result is taken from the work that is checked, such as an expected value computed by its own rule.
3. Each fault told was seen: by a run, by the path that leads to it, or by a quotation.
4. Nothing was made to pass by weakening, skipping or removing a check.
5. Whoever corrects can begin with the first point and stop where the rest no longer matters.
