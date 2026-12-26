---
name: measurement-plan
description: Forms and keeps the measurement plan - which values a project collects, for which decision, how each is obtained, checked, kept and reported, and by whom -, such as a page on the figures a team watches, the definition behind a dashboard or a measurement plan for a customer, what it holds, its states, how it is checked, and an example. Use when it is decided what a project, a team or a service measures; when a measure, a target or a dashboard is defined, changed or ended; when people read the same figure differently. Not for measuring or reporting a single value, nor for what has to pass before a merge or a release.
metadata:
  sdlc-refines: measurement
  sdlc-level: work-product
---

# Measurement plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `measurement` for its work product, the measurement plan - "the plan" below: what the project measures again and again, for whom and how.
It takes the form the project keeps its rules in, such as a page or the description of a dashboard, or a document for the acquirer.
The evaluation report, the service report, the progress report, the quality plan and the project plan are other work products.
The terms and the tasks of `measurement` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `measurement` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan lets everyone who reads a figure know what it says, and keeps the project from collecting figures nobody decides by.
It serves every outcome of `measurement`.
It is read by those who decide by the figures, by those whose work gives the data, and by those who build and keep the collection.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
Where only a part is asked for, such as the definition of a measure, hold the elements that part needs.
An element recorded elsewhere, such as in the quality plan or the settings of the collection, needs only a reference.
The elements from Measures to Collection may stand in a table with a line for each measure.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the version of the plan or its date, its state, who decides on it, and what changed since the version before |
| Scope | always | the project, the product or the service the plan covers, and what is measured by others |
| Needs | always | each question the measures answer, such as on the goals of the service, the satisfaction of customers, the use of resources or major problems, who asks it and what they decide by the answer, in the order of priority |
| Measures | always | each measure with its name, its unit, the need it answers and how its value is worked out, so that different people arrive at the same one |
| Reading | always | what a high and a low value mean, and what the measure does not show |
| Limits | a value calls for action | the value, the action and who takes it, and what the limit rests on |
| What moves a value | a measure watches something that has to be brought up to date as its surroundings change, such as a model in use | the factors that can affect it, such as data or work processes that change or the time since the last update, and by which of them an update is decided |
| Collection | always | where the data come from, how often, by which means and by whom |
| Check | always | how one notices that the data are missing or wrong |
| Keeping | always | where the data and the results are kept and for how long, so that an earlier value can still be explained |
| Reporting | always | who gives which result to whom, when and in what form |
| Access | the data tell of persons or are not for everyone | who may see what, and what the data are not used for |
| Changes of a measure | always | what is done when a measure is changed, so that its old and its new values are not compared unawares |
| Means | the measuring needs a tool, a service, money, a skill or time the project does not have at hand | each, with who provides it and by when |
| Risks | something can keep the measures from serving the needs | each, with what is done about it |
| Worth | always | by what the project tells whether the measures are of use, when it looks at that, and what came of it the last time |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Revise
    Draft --> Dropped: Drop
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed, and no value is collected by it but to try it |
| In force | is what the project measures by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer applies, and is kept with the values collected by it |

## Transitions

Move a plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or a measure is to be collected again and again and no plan covers it | a draft holding the elements known |
| Put in force | the party that decides on the project's rules; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, with the acquirer's agreement where the plan is agreed with it, and those whose work gives the data informed |
| Revise | the party that decides on the project's rules; the agent, who records the decision | a change of the plan passes the checks below and is presented for the decision, such as a new need or a measure nobody decides by | the change recorded with its reason and the decision, the earlier text retrievable, and those it concerns informed |
| Drop | the agent, on the decision that drops it | the plan is no longer wanted | the reason recorded |
| End | the agent, on the decision that ends it | the project ends, or another plan takes the place of this one | the collection stopped where no other plan takes it over, and the values kept as Keeping says |

## Work

Do the work on the plan by the tasks of `measurement`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Worked through | Work out each measure for data the project has, before you present the plan |
| Limit from data | You should take a limit from an agreement, a requirement or the values seen so far |
| No ranking of persons | Do not propose a measure that ranks persons |
| Several sides | Where a measure can be improved at the cost of something else, such as speed at the cost of errors, you should put a measure of that beside it |
| Defined at the collection | You should keep the definition of a measure beside what collects it, and refer to it |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Fits the work | Check that the measuring fits the way of working, the life cycle model and the organization, and does not hinder the work |
| Need for each | Check that each measure answers a need, and that each need has a measure or a word on why not |
| Same value | Where the collection already runs, check that a measure worked out by its definition gives the value the collection shows |
| Decision for each | Check that for each need someone is named who decides by the answer |
| Obligations | Check that what the agreement, the requirements or the quality plan ask to be measured stands in the plan |
| Agrees with the others | Check the limits and the times against the other plans of the project |

## Relations

| Work product | Relation to the plan |
|---|---|
| the process control plan | tells by limits worked out from the values whether a process runs as it usually does |
| the quality plan | sets the quality goals some measures show |
| the project plan; the risk record | name values watched for a date or a risk |
| the service level agreement; the contract | set values promised to the acquirer |
| the measurement report | holds the values collected by the plan, and what they say |
| the validation log | holds the checks of an AI model in use, and what came of each deviation |
| the service report; the progress report | give the values to their readers |
| the capacity plan | uses the values of load and their limits |
| the system analysis strategy | says what is found out for a decision, by an analysis of its own |
| the customer satisfaction survey | collects what customers say, for a measure of it |
| the evaluation report | holds what an evaluation of the measuring found |

## Example

Where you form the plan or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
