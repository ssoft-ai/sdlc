---
name: validation-plan
description: Forms and keeps the validation plan - with whom, on what tasks, under which conditions and by what measure it is shown that a product serves its use -, a plan of a beta, a pilot or a usability trial included, what it holds, its states, how it is checked, and an example. Use when a prototype, a feature, a release or a system is to be tried with its users or in their work; when it is asked how to find out whether users can or will use something, whom to try it with or how many; when the plan of an acceptance trial, a beta or a pilot is prepared, changed or judged. Not for planning tests against requirements, the script of a session with users, nor for reporting what a trial showed.
metadata:
  sdlc-refines: validation
  sdlc-level: work-product
---

# Validation plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `validation` for its work product, the validation plan - "the plan" below: how it is shown that what it covers serves its intended use.
It takes the form the project keeps its plans in, such as a page, an issue or a section of the project plan.
A plan of any trial with users, such as a beta or a pilot, is this work product for its scope.
The validation strategy may stand in the plan or apart from it.
The verification plan, the validation procedure, the validation report and the acceptance test plan are other work products.
The terms and the tasks of `validation` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `validation` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan has the product tried by those it is for, early enough for the result to change it, and settles before the trial what result will count as success.
It serves the outcomes validation performed and criteria defined.
It is read by those who carry the validation out, by those who take part in it, by those who decide on its result and by the project planning process.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
An element recorded elsewhere, such as in the validation strategy or the stakeholder requirements, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what the plan is for, its version or its date, its state, and who decides on it |
| Items | always | what is validated, in which version or form, such as a sketch, a prototype or a release, and who made it where that is not the project |
| Source of the items | an item or its environment is kept under configuration management | the place each is taken from |
| Use | always | who uses it, for what, and in which circumstances |
| Question | always | what the validation is to show, with the needs or the requirements it concerns |
| Criteria | always | for each question, the result that counts as success, in a form that can be observed |
| Integrity levels | the project gives its software integrity levels | the level of each item, and the scheme the levels come from |
| Approach | more than one way of validating was open, such as by another method or with other participants | the ways weighed, by which criteria, such as cost, time and what each can show, and why this one |
| Actions | always | each action with its method, the question it answers, the validation procedure it follows, where there is one, and how and where its results are recorded |
| Participants | people take part | whom they stand for, how many, how they are found, and what they are given or told |
| Conditions | always | where and with what the actions are performed, and in what this differs from the real use |
| Means | an action needs something the project does not hold ready, such as an environment, a device, a skill or money | each, how much where it is money, with who provides it and by when |
| Duties | always | who performs each action, who observes, and the part of the customer or a supplier where one takes part |
| Independence | an action needs someone who did not make the product | the action, and how far those who perform it are independent |
| Schedule | always | the date or the event of each action, and by when its result is needed to change something |
| End | always | when the validation counts as done, and when it is stopped before |
| Consequence | always | what follows from success and from failure, and who decides |
| Effect on people | the validation touches something of those who take part or of others, such as their work, their data or their money | what is done so that they come to no harm, and what they are asked to agree to, where anything |
| Reporting | always | who receives the results and the problems met, when and by what way |
| Audit | the validation itself is audited | when, by whom and against what |
| Left out | a use or a group of users is not covered | each, with the reason and what stays unknown |
| Constraints and risks | something limits the validation, or can keep it from giving an answer | each constraint and each risk, with its response |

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
| Approved | is what the validation is carried out by |
| Completed | is finished, and is kept with its results |
| Dropped | is no longer carried out, and is kept with the reason |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or a validation is needed whose actions nothing in force sets, such as a plan or the request | a draft holding the elements known |
| Approve | the party that decides on the validation; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, and those with a duty in the plan informed |
| Revise | the party that decides on the validation; the agent, who records the decision | a change of the approved plan passes the checks below and is presented for the decision | the change recorded with its reason and the decision, the earlier text retrievable, and those with a duty in the plan informed |
| Complete | the agent | the validation is done or stopped | the plan referring to the results, with each action not performed named |
| Drop | the party that decides on the validation; the agent, who records the decision | the answer is no longer needed, or can no longer change anything | the reason recorded, and those informed who agreed to take part |

## Work

Do the work on the plan by the tasks of `validation`; the steps below add what forming and keeping the plan need.

| Step | What the agent does |
|---|---|
| Question first | Establish what decision the result is to serve before you choose a method |
| Cheapest answer | You should choose the cheapest form of the product that can answer the question, such as a sketch where the question is whether the order of the steps is understood |
| Real users | Name the participants by what they do and know, and not by who is at hand |
| Stand-ins | Where the participants only stand for the users, such as colleagues or an agent, state in the plan what they cannot show |
| Success set before | Set each criterion before the first result is known |
| What people do | You should rest a criterion on what the participants do rather than on what they say they would do |
| Number | Give the ground for the number of participants |
| Criterion changed later | Where a criterion is changed after a result is known, say so in the plan |
| Detail added | You may add a detail the plan left open, such as the hour of a session, without a revision |
| Extent | You should give the plan the extent the trial needs, such as a few lines for a sketch shown to a colleague |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Answers | Check that the actions, whatever their result, answer each question |
| Decidable | Check that different people would judge alike from the results whether a criterion is met |
| In time | Check that the result comes while what it concerns can still be changed |
| Like the use | Check that no difference from the real use named under Conditions takes away the answer |

## Relations

| Work product | Relation to the plan |
|---|---|
| the validation strategy | sets the approach of the plan, where it stands apart |
| the stakeholder requirements; the acceptance criteria | are what the criteria are taken from |
| the verification plan | plans the evidence that the product meets its requirements |
| the validation procedure | says how an action of the plan is performed |
| the validation report | tells what the actions showed |
| the project plan; the release plan | set the dates the schedule fits, and take the result as a condition |
| the acceptance test plan | sets the tests by which a party, such as the acquirer, accepts the product |

## Example

Where you form a plan that is kept or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
