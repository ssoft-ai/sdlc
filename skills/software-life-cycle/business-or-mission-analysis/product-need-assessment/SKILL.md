---
name: product-need-assessment
description: Forms and keeps the product need assessment - the record of a problem or an opportunity, the kinds of solution weighed for it and the one recommended -, such as a product brief, a business case, a feature proposal or an issue that asks whether something should be built, what it holds, its states, how it is checked, and an example. Use when a case for or against building, buying or changing a product is written, presented, decided on or reopened; when it is asked what a proposal has to say. Not for how a decided change is built, for its requirements, or for the choice between designs.
metadata:
  sdlc-refines: business-or-mission-analysis
  sdlc-level: work-product
---

# Product need assessment

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `business-or-mission-analysis` for its work product, the product need assessment - "the assessment" below: what is wrong or could be gained, what could be done about it, and what is recommended.
It takes the form the project brings such questions to those who decide in, such as an issue, a page or a report.
The decision record, the modification request, the stakeholder requirements, the operational concept and the project plan are other work products.
The terms and the tasks of `business-or-mission-analysis` apply to it; the rules below add what concerns the assessment itself.

## Before the work

1. Where the rules of `business-or-mission-analysis` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The assessment lets those who pay for a solution, those who would build it and those who would use it agree on whether it is wanted, before work goes into it.
It serves every outcome of `business-or-mission-analysis`.
It is read by those who decide, and later by whoever asks why the product has a function, or why it has not.

## Content

Hold in the assessment each element below whose condition holds, complete as its last column states.
Where the solution is decided already, hold the problem, the solution and the decision, and leave out the elements that weigh others.
An element recorded elsewhere, such as in a decision record or an analysis report, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | a title that names the problem, the date or the version, the state, who contributed to it, and who decides |
| Problem | always | what is wrong or could be gained, who has it, how often and what it costs them, and what they do about it today, with no solution in it |
| Goal | always | which goal of the organization or the product the problem bears on, and by what one will see that it is resolved |
| Basis | always | what the statements on the problem rest on, such as figures, requests, talks with users or the tools used, and which of them are assumptions |
| Stakeholders | more than one group is concerned | the groups, and what each needs or stands to lose |
| Surroundings | the solution has to work with systems or procedures that exist or are planned | which ones, and what they ask of it |
| Limits | something bounds the solutions | what it is, such as a date, a sum, an agreement, a rule the project has to keep, equipment or support needed beside the solution, an effect on the running operation, or a patent, a copyright or a licence of others |
| Solutions | always | each kind of solution weighed, in a sentence or two on what it is and how it would be used, leaving things as they are included |
| Evaluation | more than one solution is weighed | each solution, the one asked for included, by the same criteria, what it costs and what it brings among them, and what the values rest on, such as a calculation, an offer or a guess; the cost is counted with installation, conversion and upkeep |
| Time | what a solution brings depends on when it is there | by when it has to be there, such as while a market is open |
| Studies | the case rests on a study of its own, such as of the market, the strategy, the money or whether it can be built | the studies, or references to them |
| Recommendation | always | the solution recommended, or that none is, with the reason, and what is given up by it |
| Use | the recommended solution changes how people work | who would use it, for what, and how the work would go |
| Over its life | the recommended solution would be obtained, supported or retired in another way than the product is now | how, in outline |
| Agreement | the recommended solution would come from a supplier | the kind of agreement expected |
| Known already | something of the solution is known | it, such as first requirements or a prototype, marked as preliminary |
| Duties | others than those who decide would have to do something | who, and what, now and once the solution is in use |
| Risks | the solution can fail, do harm or come too late | each risk with what would be done about it, or the reference to its risk record |
| Decision | the decision is taken | what was selected or declined, by whom, when and why, or the reference to its decision record |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Presented: Present
    Presented --> Draft: Return
    Presented --> Decided: Decide
    Draft --> Decided: Decide
    Draft --> Dropped: Drop
    Presented --> Dropped: Drop
    Decided --> Draft: Reopen
    Dropped --> [*]
    Decided --> [*]
```

| State | The assessment |
|---|---|
| Draft | is being worked out |
| Presented | waits for the decision |
| Decided | holds the solution selected, or that none was |
| Dropped | was given up before the decision, and is kept with the reason |

## Transitions

Move an assessment between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | an assessment is asked for, or an analysis by `business-or-mission-analysis` has results to record | a draft holding the elements known |
| Present | the agent | the draft passes the checks below | the assessment before those who decide, with the recommendation |
| Return | those who decide | they need to know more, or ask for another solution to be weighed | what is asked recorded, and the assessment in Draft |
| Decide | those who decide; the agent, who records the decision | the assessment is presented, or the decision was taken before it | the decision recorded, and those who take the work on, or who asked for it, told |
| Drop | the agent, on the word of those who asked for the assessment | the question is no longer open, such as when the problem has gone | the reason recorded |
| Reopen | the agent | what the decision rests on has changed | what has changed recorded, the earlier text and decision retrievable |

## Work

Do the work on the assessment by the tasks of `business-or-mission-analysis`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Problem first | Work out the problem and what it rests on before you weigh solutions |
| Words of the users | You should show the problem by a case of someone who has it |
| Range for a guess | You should give a value that is a guess as a range |
| Short | You should keep the assessment as short as the decision allows |
| Try first | Where a value that decides the matter can be found out cheaply, you should propose to try it first |

## Checks

Check the assessment by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the assessment, complete as Content states |
| No solution in the problem | Check that the problem could be resolved in another way than the one recommended |
| Follows | Check that the recommendation follows from the evaluation |
| Figures | Check each figure against its source, and each sum by calculating it |
| Limits kept | Check that the recommended solution keeps to the limits |
| Can be decided | Check that those who decide find what they are asked, what it costs and what follows if they say no |

## Relations

| Work product | Relation to the assessment |
|---|---|
| the organization strategy | gives the goals and the criteria |
| the market analysis report; the analysis report | hold studies the assessment refers to |
| the decision record | holds the decision, where the project keeps decisions apart |
| the portfolio record | holds the decision that starts or declines a project on the assessment |
| the operational concept; the stakeholder requirements | work out the use and the needs of the solution selected |
| the request for proposal; the acquisition plan | rest on it where the solution is bought |
| the modification request | asks for a change to a product in use, and refers to the assessment where its need was in question |

## Example

Where you form the assessment and the project sets no form of its own, read `references/example.md` and follow its form.
