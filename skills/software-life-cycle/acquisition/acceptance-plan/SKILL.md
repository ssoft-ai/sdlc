---
name: acceptance-plan
description: Forms and keeps the acceptance plan - how it is found out whether something delivered is accepted, by which criteria, how each is checked, by whom, with what and by when -, such as an acceptance test plan, a user acceptance test (UAT) plan, an acceptance procedure or a sign-off checklist for a delivery, what it holds, its states, how it is checked, and an example. Use when the acceptance of an order, a release or a migration is prepared; when acceptance criteria are turned into checks; when it is laid down who signs off. Not for finding out whether users can or will use something, for the result of the acceptance, for the steps by which a system with its devices is tested, for a project's own tests before it delivers, or for the acceptance criteria of a single issue.
metadata:
  sdlc-refines: acquisition
  sdlc-level: work-product
---

# Acceptance plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `acquisition` for its work product, the acceptance plan - "the plan" below: how the party that receives something finds out whether to accept it.
It takes the form the parties use, such as a table, a list of test cases or a part of the contract.
An acceptance test plan is such a plan whose checks are tests.
An acceptance procedure is such a plan that holds the steps of the checks too.
Where another process receives the thing, such as a release taken into use, the tasks of that process hold in place of those of the acquisition process.
The acceptance record, the verification plan, the validation plan and the software test procedure are other work products.
The terms and the tasks of `acquisition` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `acquisition` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan lets both sides know beforehand what will be looked at and what counts as met, so that the acceptance holds no surprise.
It serves the outcome product accepted.
It is read by those who check, by the supplier, and by whoever decides on the acceptance.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
For something small, a list of the criteria with a check for each is enough.
Where only a part is asked for, such as the check of a single criterion, hold the elements that part needs.
An element that stands in the contract or another document needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what is to be accepted, with its version where it is known, the version or the date of the plan, its state, and who has agreed to it |
| Basis | always | the agreement or the decision by which it is accepted |
| Criteria | always | each that has to be met, in a form that is either met or not |
| Checks | always | for each criterion, the way it is checked, such as a test, a demonstration, an analysis or an inspection, with its steps or a reference to them, and the result expected |
| Common rules | a rule holds for every check | each, such as what is recorded of a run, what may not change while the checks go on, and who works out the results and how |
| Documents and other things | something is delivered beside the product | how each is checked, such as a guide, source code or an account |
| Environment | a check needs one | the system, its configuration and the data on which it is checked, what its installation asks for, and how one tells that it was installed rightly |
| Those who check | always | who does each check, and who decides |
| Part of the supplier | always | what the supplier does, such as preparing, showing or being at hand, or that it takes no part |
| Working together | the parties act together in the acceptance | who is in touch with whom, which messages and documents pass between them, and which meetings and joint reviews are held |
| Dates | always | when it begins and ends, and by when the decision is due |
| Beginning | the acceptance can begin only under conditions | what has to be there |
| Failed check | always | how it is recorded and reported, who corrects it by when, and what is checked again |
| Decision | always | what leads to acceptance, to acceptance with exceptions and to refusal |
| After the acceptance | always | what happens then, such as payment, going live or the handover to those who run it |
| Tools and methods | a technical way, a tool or a method is needed to accept | which |
| Means | the acceptance needs something not at hand, such as money, a device or a skill | each, with what it costs, who provides it and by when, the training of those who check included |
| Quality plan | a quality plan bears on what is accepted | the reference to it, and which of its checks the acceptance relies on |
| Changes | the plan has an earlier version | what changed from it, and why |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Revise
    Draft --> Dropped: Drop
    InForce --> Completed: Complete
    InForce --> Stopped: Stop
    Dropped --> [*]
    Completed --> [*]
    Stopped --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed or agreed |
| In force | is what the acceptance goes by |
| Dropped | was given up before it came into force |
| Completed | has been carried out, and the acceptance is decided |
| Stopped | is no longer needed, as nothing is accepted by it any more, and is kept with the reason |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | something is to be delivered whose acceptance needs more than a look | a draft holding the elements known |
| Put in force | whoever decides on the acceptance; the agent, who records the decision | the draft passes the checks below, and the supplier has agreed where the agreement asks for it | the decision recorded, and those who check and the supplier told |
| Revise | whoever put the plan in force; the agent, who records the decision | a criterion or a date has changed, or a check cannot be done as planned | the change recorded with its reason, the supplier told, and the earlier text retrievable |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Complete | the agent | the acceptance is decided, and no further delivery is checked by the plan | the acceptance record concluded |
| Stop | the agent, on the decision that stops it | the delivery or its acceptance is given up | the reason recorded, and those who check told |

## Work

Do the work on the plan by the tasks of `acquisition`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the criteria | Take the criteria from the agreement, or from the requirements agreed where there is none, and add none they do not know |
| Missing criterion | Name to the user a need no criterion covers; it is met by a change of the agreement or the requirements and not by the plan |
| As it will be used | You should check where and how the product will be used, with those who will use it |
| What fails early | You should begin with what stops everything else where it fails |
| Otherwise too | Check also what happens where something goes otherwise, such as a lost network or a wrong entry, where a criterion speaks of it |
| Repeatable | Describe a check so that someone else comes to the same result |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Every criterion | Check that each criterion of the agreement or the requirements has a check, and each check a criterion |
| Decidable | Check that each expected result can be told as met or not without a discussion |
| Time | Check that the checks, a correction and a second check fit into the time given, or that the plan says what then moves |
| Means | Check that the people, the devices and the data are there on the dates |

## Relations

| Work product | Relation to the plan |
|---|---|
| the contract | sets the criteria and the way of the acceptance |
| the acquisition plan | says in general how what is obtained is accepted |
| the acceptance record | holds what came of the checks, and the decision |
| the software test procedure; the system test procedure | hold the steps of a test the plan refers to |
| the quality plan of the supplier | says which checks were done before the delivery, to which the plan can refer |
| the verification plan; the validation plan | hold what the side that builds does before it delivers |
| the installation plan | says when the product is where it is checked |

## Example

Where you form the plan and the project sets no form of its own, read `references/example.md` and follow its form.
