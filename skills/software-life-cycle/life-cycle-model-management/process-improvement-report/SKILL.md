---
name: process-improvement-report
description: Forms the report on how a way of working has done and what improving it has brought - results against the goal, what to keep, change or take back -, such as an analysis of process data, a report on an improvement or what the figures of the work show, what it holds, its states, how it is checked, and an example. Use when it is asked whether a change of the way of working has helped, what slows the work down or where it goes wrong, or what should change in it next. Not for planning the improvement, for the progress of a project against its plan, or for an audit against set criteria.
metadata:
  sdlc-refines: life-cycle-model-management
  sdlc-level: work-product
---

# Process improvement report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `life-cycle-model-management` for its work product, the process improvement report - "the report" below: what the data and the experience of past work say about how it is done, and what follows from it.
It takes the form its readers use, such as a page, a comment on the improvement plan or an answer to a question.
The improvement plan, the progress report, the evaluation report and the incident report are other work products.
The terms and the tasks of `life-cycle-model-management` apply to it; the rules below add what concerns the report itself.

## Before the work

1. Where the rules of `life-cycle-model-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The report lets those who set the rules decide which to keep, to change or to give up by what happened rather than by impression.
It serves the outcomes processes maintained and improvements implemented.
It is read by the party that sets the project rules, by those who do the work, and by the project planning and quality management processes.

## Content

Hold in the report each element below whose condition holds, complete as its last column states.
For an answer to a question, hold the answer, what it rests on, and what it does not show.
An element recorded elsewhere, such as in the improvement plan, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | the report is kept | what it is about, its date, its state, who wrote it and who took part |
| Answer | always | in the first lines, whether the improvement has helped, or what the analysis has found, and what is proposed |
| Reach | always | which processes, which work and which time it covers, and which it leaves out |
| Basis | always | the data and the accounts it rests on, where they are, and how they were obtained and analysed |
| Results | an improvement was carried out | for each, what was done, and the values before and after against the goal |
| Side effects | an improvement was carried out | what else became better or worse, or that nothing was found, and where one looked |
| Strengths and weaknesses | the way of working itself is looked at | what works well and what does not, with cases or figures, and the cause as far as it is known |
| Cost of quality | what it costs to prevent, find and correct faults, or to improve the way of working, is known | how much of each, and what this says about the improvement |
| Limits | something weakens the conclusions, or they rest on an assumption | what, and what cannot be concluded because of it |
| Recommendations | always | what to keep, to change or to take back, each with the reason, or that nothing is to change |
| Technology | a new tool or technology would remove a weakness | which need it answers, and what is known of it |
| Lessons for others | what was learned can serve another project or process | what, and for whom |
| Terms | a term can be misunderstood | its meaning |
| Decisions | something was decided on the report | what, by whom and when |
| Corrections | the report is corrected | each correction, with its reason and date |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Prepare
    Draft --> Issued: Issue
    Issued --> Issued: Record a decision
    Issued --> Corrected: Correct
    Corrected --> Corrected: Correct
    Corrected --> Corrected: Record a decision
    Issued --> [*]
    Corrected --> [*]
```

| State | The report |
|---|---|
| Draft | is being formed from the data |
| Issued | was given to its readers |
| Corrected | was found wrong after its issue and given to its readers anew |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Prepare | the agent | an improvement has run its time, a point of review is reached, or an analysis is asked for | a draft holding each element whose condition holds |
| Issue | the agent | the draft passes the checks below | the report given to the party that sets the project rules and to those whose work it is about, or an answer to whoever asked |
| Record a decision | the agent | something is decided on the report | the decision recorded, and nothing else changed |
| Correct | the agent | an issued report is found wrong | the corrected report, passing the checks below, given with what was wrong to those the first one reached |

## Work

Do the work on the report by the tasks of `life-cycle-model-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| The question first | Establish what is to be decided by the report before you collect data |
| Figures and voices | You should set what those who do the work say beside the figures, and name where they differ |
| Like with like | Compare only values obtained in the same way, and name what else changed in the meantime |
| No more than shown | Call an improvement the cause of a change only where nothing else explains it as well |
| The work, not the person | Do not judge people by the data of a process, and leave out names where they are not needed |
| Failure is a result | Report an improvement that did not help as plainly as any other |

## Checks

Check the report by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the report, complete as Content states |
| Every goal | Check that each goal and each value watched in the improvement plan has its result, or is said not to be known |
| Figures traced | Check each figure against the data it comes from |
| Conclusions grounded | Check that each conclusion and each recommendation follows from what the report shows |
| Chance | Check that a difference is not called an effect where it is within what varies anyway |
| Something follows | Check that the reader can tell from each recommendation what to decide |

## Relations

| Work product | Relation to the report |
|---|---|
| the measurement report | gives the values the report judges by |
| the improvement plan | holds the goals the report measures against; its recommendations lead to the next plan |
| the progress report | tells how a project stands against its plan, not how its way of working does |
| the process assessment report | rates by a scale how well processes are carried out |
| the evaluation report | says whether a process or a product meets set criteria |
| the incident report; the problem report | give cases the report draws on |
| the process description; the life cycle policy and procedure | are changed by what is decided on the report |
| the change request | asks for a change the report recommends, where the project keeps such requests |

## Example

Where you form a report that is kept and the project sets no form of its own, read `references/example.md` and follow its form.
