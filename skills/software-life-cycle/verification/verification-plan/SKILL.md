---
name: verification-plan
description: Forms and keeps the verification plan - what is verified against what, by which reviews, analyses and tests, by whom, when, in which environment and until which criteria are met -, a test plan and a regression plan included, what it holds, its states from draft through approval to completion, how it is checked, and a typical form of it. Use when the testing or other verification of a product, a release, a feature or a change is planned, estimated, scheduled or changed; when it is asked what has to be tested, how much testing is enough or what to repeat after a change; when a test strategy or a test plan is written or judged. Not for a plan of reviews alone, planning acceptance or trials with users, the instructions of a test, or reporting its results.
metadata:
  sdlc-refines: verification
  sdlc-level: work-product
---

# Verification plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `verification` for its work product, the verification plan - "the plan" below: how the verification of what it covers is carried out.
It takes the form the project plans its verification in, such as a section of the project plan or of the rules for contributors, a test plan, a page, or a list in the request for a change.
A test plan of any level, such as a unit, an integration or a system test plan, and a regression test plan are this work product for their scope.
The verification strategy may stand in the plan or apart from it.
The software test procedure, the verification report, the validation plan, the acceptance plan, the integration plan and the review plan are other work products.
The terms and the tasks of `verification` apply to the plan; the rules below add what concerns the plan itself, in whatever form it takes.

## Before the work

1. Where the rules of `verification` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

| Situation | File | Enters at |
|---|---|---|
| a verification action the plan covers is a test | `references/testing.md` | Content; Work; Checks |

## Purpose

The plan has the verification find what matters before the product is relied on, with the effort its risks justify, and lets everyone see what will not be verified.
It serves the outcome approach defined.
It is read by those who verify, by those whose work is verified, by those who decide on the release and by the acquirer.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
An element may stand as a reference to where the project holds it, such as the rules for contributors, the configuration of the pipeline or the verification strategy.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what the plan is for, its version with its date, and who keeps it |
| Scope | always | each product, part or activity verified, by its version once fixed; and what is left out, with the reason |
| Criteria | always | for each part of the scope, what it is verified against, such as the requirements, the design or a standard, and the goal of its verification |
| Risks of the product | always | what can go wrong in what is verified and how much harm it does, as the ground for how deeply each part is verified |
| Integrity levels | the project gives its software integrity levels | the level of each part verified, and the scheme the levels come from |
| Known shortcomings | a shortcoming or a limit of what is verified is known | each, with its effect on the verification and the improvement recommended, where there is one |
| Approach | more than one way of verifying was open, such as by another method or to another depth | the ways weighed, by which criteria, such as cost, time and risk in their order, and why this one |
| Actions | always | each action, with its method, such as a test, a review or an analysis, what it covers, and how and where its result is recorded so that it shows whether each criterion is met |
| Completion | always | when the verification counts as done, such as each requirement of the scope verified and no defect above an agreed severity open |
| Independence | an action needs someone who did not make the product | the actions concerned, who performs them, and how far they are independent of those who made the product |
| Duties | always | who performs each action, who decides on its results, and the part of a supplier where one takes part |
| Other duties | someone manages the verification, evaluates its results, or sees to its quality assurance or its configuration management | who, with the organization and the place where they are not plain |
| Schedule | always | the date or the event of each action, and what it waits for |
| Effort | the plan is estimated or has to fit a time or a budget | the effort of each action, and what the estimate rests on |
| Resources | the verification needs tools, environments, people or training the project does not already hold for it | each, by when it is needed, and who provides it |
| Repetition | what is verified can change after its verification | which actions are repeated after which change |
| Reporting | always | who reports the results, to whom, when and by what; and the measures the readers need, such as the requirements verified, where they need any |
| Assumptions and risks of the plan | the plan rests on an assumption, or something can keep the verification from being done as planned | each such assumption, constraint and risk, with its response |
| Departures | the plan departs from a rule or a strategy set for the project | each departure, with its reason |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Approved: Approve
    Approved --> Approved: Revise
    Approved --> Completed: Complete
    Draft --> Dropped: Drop
    Approved --> Dropped: Drop
    Completed --> [*]
    Dropped --> [*]
```

| State | The plan |
|---|---|
| Draft | is being formed |
| Approved | is what the verification is carried out by |
| Completed | is finished, and is kept with its results |
| Dropped | is no longer carried out, and is kept with the reason |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or verification is needed whose actions nothing in force sets, such as a plan, the project's rules or the request | a draft holding each element whose condition holds |
| Approve | the party that decides on the verification of the project; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, and those with a duty in the plan informed |
| Revise | the party that decides on the verification of the project; the agent, who records the decision | a change of the approved plan passes the checks below and is presented for the decision, such as where the scope or a risk changes | the change recorded with its reason and the decision, the earlier text retrievable, and those with a duty in the plan informed |
| Complete | the agent | the completion criteria are met, or a decision ends the verification without them | the results referred to, and each action not performed named with its reason |
| Drop | the party that decides on the verification of the project; the agent, who records the decision | a decision ends the need for the verification | the decision recorded with its reason |

## Work

Do the work on the plan by the tasks of `verification`; the steps below add what forming and keeping the plan need.

| Step | What the agent does |
|---|---|
| Existing means | Establish first which tests, checks and reviews the project already performs |
| Building on them | Take them into the plan by reference, and add what they leave open |
| Depth by risk | Give the most thorough verification to the parts where a defect does the most harm or is most likely, such as new, complex or often corrected parts |
| Early | Place each action at the earliest point where its object exists |
| Cheapest that shows it | You should choose, of the methods that can show a criterion met, the one that costs least to perform and to repeat |
| Left out | Name what the plan leaves unverified to the party that decides, before the decision on the plan |
| Effort that does not fit | Where the time or the people given do not suffice for the plan, present what would be left out and its risk |
| Detail added | You may add a detail the plan left open, such as the date of an action, without a revision |
| Extent | You should give the plan the extent the work needs, such as a few lines in the request for a small change |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, as Content requires |
| Covered | Check that each criterion and each risk the plan names has an action that can show whether it is met or occurs, or is named as left out |
| Practicable | Check that each action can be performed with the people, the environments and the time the plan names |
| Decidable | Check that whether the completion criteria are met can be told from the results |

## Relations

| Work product | Relation to the plan |
|---|---|
| the verification strategy | sets the approach the plan carries out, where it stands apart |
| the regression strategy | sets what Repetition holds, where it stands apart |
| the system requirements specification; the software requirements specification; the software design description | are what the plan has verified, or what it is verified against |
| the software test procedure; the system test procedure; the test case specification | hold the tests the plan names |
| the verification report; the test log | record what was performed and found |
| the project plan; the release plan | set the dates the schedule fits, and take the completion as a condition |
| the validation plan | plans the evidence that the product serves its use, where the plan covers that it meets its requirements |
| the review plan | plans a technical review the plan names |

## Example

Where you form the plan or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
