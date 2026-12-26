---
name: verification-report
description: Forms and keeps the verification report - what was verified, against what, with what result, what failed, what was not verified and what follows from it -, a test report included, what it holds, its states from draft through issue to correction, how it is checked, and a typical form of it. Use when the results of tests, reviews, analyses or other checks are summed up, reported or judged; when it is asked whether something passed, whether it meets its requirements, what was tested or what remains untested; when a test summary for a change or a release is written; when a trial of the continuity or the availability of a service is reported. Not for the log of a run, the report of a defect, the checks of an AI model in use, nor the minutes of a review.
metadata:
  sdlc-refines: verification
  sdlc-level: work-product
---

# Verification report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `verification` for its work product, the verification report - "the report" below: the results of verification with the conclusion drawn from them.
It takes the form its receivers need, such as an answer to the user after a change, a section in the request for a change, a summary produced by the pipeline or a document for the acquirer.
An answer to a question takes the rules below without becoming an output of the project.
A test report of any level, such as a unit, an integration or a system test report, and the report of a trial of the continuity or the availability of a service are this work product for what they cover.
The verification plan, the test log, the test incident report, the problem report, the review minutes, the progress report, the validation report and the acceptance record are other work products.
The terms and the tasks of `verification` apply to the report; the rules below add what concerns the report itself, in whatever form it takes.

## Before the work

1. Where the rules of `verification` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The report lets its reader decide whether to rely on what was verified, knowing what the results show and what they do not.
It serves the outcomes element verified, readiness confirmed, report made and evidence provided.
It is read by those who decide on the change or the release, by those who made what was verified, by the acquirer and by the quality assurance process.

## Content

Hold in the report each element below whose condition holds, complete as its last column states.
In the answer to a question, hold the conclusion with the state it holds for, Not verified and Problems where their conditions hold, and of the rest what the question needs.
An element may stand as a reference to where the project holds it, such as the results of the pipeline for that state.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what was verified, with what it is for where the reader does not know it; in which exact state, such as a version, or a commit with the changes not yet committed, and with which hardware and manual operations where any took part; when, and by whom; and, for a report that is kept, who issued it and to whom |
| Conclusion | always | in the first lines, whether what was verified meets its criteria, or that the actions performed do not show it |
| Readiness | readiness for delivery is asked for | whether it is ready, with each condition left to acceptance |
| Operation and maintenance | the whole product or system was qualified | whether it can be operated and maintained |
| Criteria | always | what it was verified against, such as the requirements or the verification plan, by version |
| Results | always | each action performed, a test by its identifier, with its result and where its record is kept; and, where requirements were verified, each requirement as met, not met or not verified; and, where elements were integrated, those that enter the next baseline |
| Problems | an action did not pass, or an anomaly was met | each, with its effect, its state and its problem report or test incident report where there is one |
| Not verified | a part the plan or the request names, one left out included, was not verified, or its verification stopped before its end | each such part, with the reason and the risk it leaves |
| Limits | something limits what the results show, such as the environment, the data, the method or an assumption | each limit, with what cannot be concluded because of it |
| Course | the verification departed from its plan, was held up, or a decision was taken on it | each, with its reason, its effect and its solution |
| Completion | the plan sets completion criteria | each criterion, with whether it is met, and the reason where it is not |
| Measures | the readers steer the verification or the product by measures | the measures asked for, such as the coverage, the number of defects by severity or the effort |
| Remaining risks | a risk is left after the verification | each, with what it can cause |
| Proposals | the results call for something to be done | what is proposed, such as a correction, a repetition, an acceptance with a limit or a change of how verification is done |
| Reusable means | something made for the verification is kept for later, such as test data or an environment | what it is and where it is kept |
| Sign-off | someone has to confirm the results | who confirmed them, in which role and when, with the signature where one is required |
| Corrections | the report is corrected | each correction, with its reason and date |

## States

A report holds the results for the state it names.
A verification of a later state takes a report of its own.

```mermaid
stateDiagram-v2
    [*] --> Draft: Prepare
    Draft --> Issued: Issue
    Issued --> Corrected: Correct
    Corrected --> Corrected: Correct
    Issued --> [*]
    Corrected --> [*]
```

| State | The report |
|---|---|
| Draft | is being formed from the results |
| Issued | was given to its receivers |
| Corrected | was found wrong after its issue and given to its receivers anew |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Prepare | the agent, or the tool that produces the report | verification ends or is stopped, or its results so far are asked for | a draft holding each element whose condition holds |
| Issue | the agent, or the tool that produces the report | the draft passes the checks below | the report given to those the plan names or who asked for it |
| Correct | the agent | an issued report is found wrong, such as in a result or in its conclusion | the corrected report, passing the checks below, given with what was wrong to those the first one reached |

## Work

Do the work on the report by the tasks of `verification`; the steps below add what forming and keeping the report need.

| Step | What the agent does |
|---|---|
| Source | Take each result from the record of the action, not from what the action was expected to give |
| Bad news first | Put what failed or was not verified before the details of what passed |
| Passed on repetition | Where an action passed only when repeated, report each result and not the last alone |
| Failure not of the product | Where an action failed for a reason outside what was verified, such as the environment, say on what ground this is known |
| Failure present before | Where a failure was there before the change verified, say so and how this was established |
| Decision apart | Keep the results apart from what is proposed, so that the reader can decide otherwise |
| Extent | You should give the report the extent its reader needs, such as a few sentences for a small change |

## Checks

Check the report by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the report, as Content requires |
| Complete | Check that each action of the plan or the request stands in the report, as performed or as not verified |
| True | Check each result stated against its record |
| Same state | Check that each result comes from the state the report names, or stands with its own state and the ground on which it still holds |

## Relations

| Work product | Relation to the report |
|---|---|
| the verification plan | sets what is verified, the completion criteria and who receives the report |
| the test log; the review minutes | are the records the report sums up |
| the test incident report; the problem report; the defect report | hold each problem the report names |
| the traceability record | takes from the results which requirement is shown met by what |
| the product release approval record | takes the report as the evidence of its criteria |
| the AI model description | says what the results of a model mean for its use, and takes them from the report |
| the progress report | states the progress of the work and may refer to the report |
| the communication record | records what was made available, to whom and when |

## Example

Where you form a report that is kept or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
