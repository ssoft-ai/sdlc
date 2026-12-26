---
name: reuse-evaluation-report
description: Forms and keeps the reuse evaluation report - what the reuse of shared libraries, components, templates and other parts across products has brought and cost, how far its goals are reached and what comes next - and the asset use data it rests on, that is which product uses which shared part in which version and since when, what it holds, its states, how it is checked, and an example. Use when a reuse or inner source program or a shared library is reviewed; when it is asked whether sharing pays off, which parts nobody uses, what is lacking or where more could be shared; when the use of a shared part is recorded or counted. Not for judging a part for a single product, for whether an improvement of the way of working has helped, nor for the audience figures of a product.
metadata:
  sdlc-refines: knowledge-management
  sdlc-level: work-product
---

# Reuse evaluation report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `knowledge-management` for its work product, the reuse evaluation report - "the report" below: where the reuse of assets stands, what it has brought and what should follow.
It takes the form the organization keeps its reports in, such as a page beside the reuse plan or an answer in an issue.
The asset use data, which record each use of an asset, are the part of it that is kept all the time, such as in a table or in what a tool gathers from the products.
The process assessment report on how ready the organization is to reuse, the progress report and the process improvement report are other work products.
The terms and the tasks of `knowledge-management` apply to it; the rules below add what concerns the report itself.

## Before the work

1. Where the rules of `knowledge-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The report lets those who pay for reuse decide whether to go on, to change it or to end it, by what it does and not by what was hoped.
It serves the outcomes knowledge developed, knowledge available and use analysed.
It is read by those who steer the reuse, by the managers concerned, and by those who make and keep the assets.

## Content

Hold in the report each element below whose condition holds, complete as its last column states.
In the answer to a question, such as who uses a library, hold the element asked for and where it comes from.
An element recorded elsewhere, such as in a list a job keeps, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the program or the assets judged, the period, the date, the state, who judged and for whom |
| Answer | always | in the first lines, how far reuse does what it is to do, and what is to be decided |
| State of the plan | always | what of the reuse plan is done, what is late or left out, and why; or that there is no plan |
| Goals | always | each goal with what was found and whether it is reached; or that none was set |
| Use | always | each asset by its name or identifier with a short description, which product used which version, from when to when or for how long, and how it went; the assets nobody used; or the reference to the asset use data |
| Assets | always | which were taken in, certified, changed or retired, and which no longer meet the criteria or are not worth their upkeep |
| Investment | always | what reuse has cost in time and money, beside what was planned, and what going on will cost |
| Benefit | always | what it has saved or bettered, whose estimate that is, and how it compares with the cost |
| Opportunities | always | where more could be reused, such as something made more than once, and what this could bring; or that none was found |
| Skills and experience | always | what those who make, keep and use the assets are able to do now, and what they lack |
| Infrastructure | always | the store, the tools and the support that are in place, how well they do, and what is missing |
| Voices | always | what the users of the assets and the others who take part say of them |
| Problems | something went wrong with the program | each problem or departure from the plan, with its state |
| Fit | always | whether the goals and the plan still suit what the organization needs |
| Lessons | something was learned that others can use | each, or the reference to its record |
| Earlier report | there was an earlier one | what has changed since, and what became of its recommendations |
| Method | always | where the figures come from, what is estimated and by whom, and what is not known |
| Recommendations | always | what should go on, change or end, each with its reason |
| Decision | those who steer the reuse have answered | what they decided, by whom and when it is done |
| Corrections | the report was corrected after its issue | what, when and why |

## States

The use data are kept while reuse goes on; the states below belong to the report of a period.

```mermaid
stateDiagram-v2
    [*] --> Gathering: Begin
    Gathering --> Gathering: Record
    Gathering --> Draft: Evaluate
    Draft --> Issued: Issue
    Issued --> Issued: Correct
    Issued --> Answered: Answer
    Answered --> Answered: Correct
    Gathering --> Dropped: Drop
    Draft --> Dropped: Drop
    Issued --> [*]
    Answered --> [*]
    Dropped --> [*]
```

| State | The report |
|---|---|
| Gathering | is not written yet; the use, the cost and what users say are recorded for it |
| Draft | is being formed from what was gathered |
| Issued | is with those who steer the reuse |
| Answered | holds what they decided, and is kept to compare the next with |
| Dropped | was given up, as nobody is going to decide by it; the use data are kept |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | the agent | assets begin to be reused, or the former report is written | it is settled what is recorded, by whom or by which tool, and when the report is due |
| Record | the agent, or a tool | a product takes in an asset, changes its version or stops using it, or a user tells how it went | the use entered with the asset, the product, the version and the date |
| Evaluate | the agent | the report is due, or a decision on the reuse or an asset waits for it | a draft holding the elements known |
| Issue | the agent | the draft passes the checks below, and those whose estimates it gives have seen them | the report with those who steer the reuse and the managers concerned |
| Correct | the agent | an error is found after the issue | the correction noted, and those who have decided by the report told what it changes |
| Answer | those who steer the reuse; the agent, who records the answer | they have the report | the decision recorded with who carries it out, the reuse plan and the work on the assets changed by it, and the makers and users of the assets told what concerns them |
| Drop | the agent, on the decision that drops it | the program ended and nobody asks for the result | the reason recorded, and the use data kept with the assets still in use |

## Work

Do the work on the report by the tasks of `knowledge-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Use from its source | Take the use from what the products name, such as their lists of dependencies, before you ask people |
| Used, not fetched | Do not take a download, a copy or a visit for a use |
| Saved against what | Estimate what was saved against what the product would have done otherwise, with those who would have done it |
| Whole cost | Count as cost also the making fit for others, the moving of products and the answers to questions |
| Unused too | Name the assets nobody uses, and ask why |
| Reuse, not people | Judge the assets and the way of sharing them, and not the teams |
| Same measure | You should use the measures of the report before, so that the reports can be compared |

## Checks

Check the report by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the report, complete as Content states |
| Each goal | Check that each goal of the reuse plan has a result, one that is missed included |
| Use is true | Compare the use given with what some of the products really contain |
| Adds up | Check that the parts of the cost and of the benefit add up |
| Grounds | Check that each saving says whose estimate it is and what it is compared with |
| Follows | Check that each recommendation follows from something the report has found |

## Relations

| Work product | Relation to the report |
|---|---|
| the reuse plan | holds the goals the report judges by, and is changed by the decision on it |
| the asset management plan | says how the use is recorded, and by which criteria an asset is retired |
| the asset specification | describes an asset the report judges |
| the reuse proposal | tells what was expected of a reuse; the report tells what came of it |
| the process assessment report | tells how ready the organization is to reuse, often before a program begins |
| the progress report | tells what the reuse in a project has cost and saved, which the report draws on |
| the measurement plan | says how a figure is measured, where the project keeps one |
| the knowledge management record | holds a lesson the report names |

## Example

Where you form the report and the project sets no form of its own, read `references/example.md` and follow its form.
