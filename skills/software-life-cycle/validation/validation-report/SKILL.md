---
name: validation-report
description: Forms and keeps the validation report - whether a product, tried with its users or in their work, serves its use, on what evidence, what failed and what follows -, such as the findings of a usability session, the result of a beta or a pilot, or a summary of users' feedback on a trial, what it holds, its states, how it is checked, and an example. Use when notes, recordings, answers or figures of a trial with users are summed up; when it is asked whether the users coped, whether a feature is ready for them or what a beta showed; when such a result is presented for acceptance. Not for the results of tests against requirements, the checks of an AI model in use, planning a trial, nor for the report of a defect.
metadata:
  sdlc-refines: validation
  sdlc-level: work-product
---

# Validation report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `validation` for its work product, the validation report - "the report" below: the validation results with the conclusion drawn from them.
It takes the form its receivers need, such as an answer to the user, a page, or a document for the acquirer.
An answer to a question takes the rules below without becoming an output of the project.
The validation plan, the verification report, the problem report and the acceptance record are other work products.
The terms and the tasks of `validation` apply to it; the rules below add what concerns the report itself.

## Before the work

1. Where the rules of `validation` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The report lets its reader decide whether the product goes to its users, goes back to work or is tried again, and see how far the evidence carries the decision.
It serves the outcomes validation performed, suitability confirmed, results recorded and evidence provided.
It is read by the stakeholders who accept the product, by those who made it and by those who decide on its release.

## Content

Hold in the report each element below whose condition holds, complete as its last column states.
In the answer to a question, hold the conclusion with what it rests on, Problems, Not shown and Limits where their conditions hold, and of the rest what the question needs.
An element recorded elsewhere, such as in the validation plan, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what was validated, with what it is for where the reader does not know it, in which version or form, when and for how long, where and by whom; and, for a report that is kept, who issued it, when and to whom |
| Conclusion | always | in the first lines, whether the item serves the use it was tried for, does not serve it, or that the evidence does not show it |
| Reason for the pilot | the item was a pilot release | why it was given to a part of its users before its general use |
| Criteria | always | what counted as success, with the needs or the requirements it concerns, when it was set, and each change of it since |
| Basis | always | the actions performed, with the version of the validation procedure they followed; the participants, where people took part, by number and by whom they stand for; the means used, such as a checklist or a tool; and the conditions |
| Results | always | for each criterion, what was observed, with the figures, and whether it is met |
| Problems | a participant or the item failed at something | each, with what happened, to how many, its effect on the use and its problem report where there is one |
| Not shown | an action was not performed or not finished, or a use or a group was left out | each, with the reason and what stays unknown |
| Limits | something weakens the evidence, such as few participants, help given or a difference from the real use | each limit, with what cannot be concluded because of it |
| Risks | the item may be used with a problem or a gap left | what can happen, and to whom |
| Proposals | the results call for something to be done | what is proposed, apart from the results |
| Decision | the result is presented for acceptance | who is to decide, and their decision once it is given |
| Sign-off | someone has to confirm the results | who confirmed them, in which role and when, with the signature where one is required |
| Corrections | the report is corrected | each correction, with its reason and date |

## States

A trial of a later version takes a report of its own.

```mermaid
stateDiagram-v2
    [*] --> Draft: Prepare
    Draft --> Issued: Issue
    Issued --> Decided: Decide
    Issued --> Corrected: Correct
    Corrected --> Corrected: Correct
    Corrected --> Decided: Decide
    Decided --> Corrected: Correct
    Issued --> [*]
    Corrected --> [*]
    Decided --> [*]
```

| State | The report |
|---|---|
| Draft | is being formed from the results |
| Issued | was given to its receivers |
| Corrected | was found wrong after its issue and given to its receivers anew |
| Decided | holds the decision of the party its result was presented to |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Prepare | the agent | a validation ends or is stopped, or its results so far are asked for | a draft holding each element whose condition holds |
| Issue | the agent | the draft passes the checks below | the report given to those the plan names or who asked for it |
| Decide | the party the result was presented to; the agent, who records the decision | the party accepts the result or refuses it | the decision recorded in the report, with who gave it and when |
| Correct | the agent | an issued report is found wrong | the corrected report, passing the checks below, given with what was wrong to those the first one reached |

## Work

Do the work on the report by the tasks of `validation`; the steps below add what forming and keeping the report need.

| Step | What the agent does |
|---|---|
| From the notes | Take each result from the record of the action, and refer to it |
| Numbers as they are | Give a result of a few participants as a count, such as 4 of 6, and not as a share |
| Seen apart from said | Keep what the participants did apart from what they said |
| Contrary evidence | Report the observations that speak against the conclusion |
| Helped | Count a task done with help as the procedure states |
| Help told | Say how often help was given |
| Names left out | You should leave out the names of the participants |
| Weight of a problem | Order the problems by their effect on the use, and not by how often they were mentioned |
| Extent | You should give the report the extent its reader needs, such as a few sentences after a short session |

## Checks

Check the report by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the report, complete as Content states |
| True | Check each result stated against its record |
| Criteria unchanged | Check the criteria against those set before the validation |
| No further than shown | Check that the conclusion claims nothing for users, uses or versions the results do not cover |

## Relations

| Work product | Relation to the report |
|---|---|
| the validation plan | sets the questions, the criteria and who receives the report |
| the validation procedure | was followed, and tells how the results came about |
| the verification report | tells whether the product meets its requirements |
| the problem report | holds each defect the report names |
| the change request | asks for the change of an accepted output the results call for |
| the traceability record | takes from the results which requirement is shown met by what |
| the product release approval record | takes the report as the evidence of its criteria |
| the acceptance record | records the acceptance of a delivered product, and may give the results of acceptance tests as evidence |

## Example

Where you form a report that is kept or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
