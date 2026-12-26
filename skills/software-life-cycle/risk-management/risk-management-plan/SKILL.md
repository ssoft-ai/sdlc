---
name: risk-management-plan
description: Forms and keeps the risk management plan - how a project finds, grades, decides on and follows its risks, which risks it may live with and who decides -, such as a page on risks in the rules of a project or a plan for a customer, what it holds, its states, how it is checked, and an example. Use when a project is to say how it handles risks; when the scale, the acceptable level, the categories or the duties for risks are set or changed; when it is asked who may accept a risk. Not for a single risk or the register itself.
metadata:
  sdlc-refines: risk-management
  sdlc-level: work-product
---

# Risk management plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `risk-management` for its work product, the risk management plan - "the plan" below: the rules by which a project handles its risks.
It takes the form the project keeps its rules in, such as a page, a section of the project plan or a document for the acquirer.
The risk record, the recovery plan, the problem management plan and the quality plan are other work products.
The terms and the tasks of `risk-management` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `risk-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan has the project agree beforehand which risks it lives with and who decides on the others, so that this is not argued anew for each.
It serves every outcome of `risk-management`.
It is read by everyone who may find a risk, by the stakeholders who decide on risks, and by the acquirer and the suppliers where they share them.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
Where only a part is asked for, such as an acceptable level, hold the elements that part needs.
An element recorded elsewhere, such as in the project plan or a rule of the organization, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the version of the plan or its date, its state, who decides on it, and what changed since the version before |
| Scope | always | the work, the product and the time the plan covers, and what it leaves to others |
| What is at stake | always | the goals, the constraints and the assumptions the risks bear on, and whose view of them counts |
| Policy | the organization or the project follows a principle in dealing with risks | the principle, or the reference to it |
| Categories | the project sorts its risks | each category, so that a risk finds its place |
| Finding | always | when and where risks are looked for, and that anyone may name one |
| Scale | always | the grades of likelihood and of consequences, each told by something one can recognize |
| Acceptable level | always | which risks the project lives with, which it acts on, and under what conditions a risk above the level may be accepted |
| Responses | always | which kinds of response are used, such as avoiding a risk, making it less likely or less harmful, or preparing for it, and when each is chosen |
| Decisions | always | who decides on a response and on accepting a risk, by the grade of the risk where this differs, and how they are asked |
| Register | always | where the risks are recorded, who can read it, and how the picture of all risks together, the risk profile, is formed from it and kept up to date |
| Following | always | when the risks are looked at again and by whom, by which measures, and when a response that falls behind calls for more |
| Duties | always | who keeps the register, and what is expected of the owner of a risk |
| Unforeseen | always | what is held back for risks not foreseen, such as time or money, or that nothing is, and who may use it |
| Failures | the project answers for a service or data | which of them need a recovery plan |
| Suppliers | a supplier or another team bears a part of the risks | what they tell the project, when and to whom, and how their risks enter the register |
| Reporting | someone outside those who follow the risks has to know of them | who learns what, and when |
| Means | handling the risks needs something not at hand, such as time, a tool or a skill | each, with who provides it, when and at what cost |
| Improvement | always | how the plan itself is looked at, such as after a risk came true unforeseen, and where the lessons go |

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
| Draft | is being formed, and binds no one |
| In force | is what the project handles its risks by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer binds, and is kept as a record |

## Transitions

Move a plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or the user agrees to form one where the project has none | a draft holding the elements known |
| Put in force | the stakeholders who decide on risks; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, with the acquirer's agreement where the plan is agreed with it, and those with a duty in the plan informed |
| Revise | the stakeholders who decide on risks; the agent, who records the decision | a change of the plan passes the checks below and is presented for the decision, such as where a risk came true that the plan let pass | the change recorded with its reason and the decision, the earlier text retrievable, and those with a duty in the plan informed |
| Drop | the agent, on the decision that drops it | the plan is no longer wanted | the reason recorded |
| End | the agent, on the decision that ends it | the project ends, or another plan takes the place of this one | the end recorded with its date, and the open risks passed on |

## Work

Do the work on the plan by the tasks of `risk-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From what happened | You should take the scale and the levels from what has gone wrong before and what it cost |
| Few grades | You should use as few grades as the decisions need |
| Same grade, same reader | Word each grade so that different people grade the same risk alike |
| Tried on real risks | Try the scale and the level on risks the project has, and correct them where the result surprises those who decide |
| Kept in practice | Write only what the project is going to do |
| Where the level moves | Look through the register for the risks a changed level concerns |
| Extent | You should give the plan the extent the project needs, such as half a page for a small one |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Each grade leads somewhere | Check that for each combination of the grades the plan says what is done |
| Someone decides | Check that for each risk above the acceptable level the plan names who decides, a stand-in included where a decision cannot wait |
| Agreement | Check the plan against the rules of the organization, the agreement and the other plans it touches |
| Register agrees | Where the project has a register, check that its risks are graded and decided on as the plan says |

## Relations

| Work product | Relation to the plan |
|---|---|
| the risk record | holds a risk graded and followed by the plan |
| the recovery plan | holds what the plan asks for on a failure |
| the project plan | holds the goals, the reserve and the dates the plan refers to, or holds the plan as a part |
| the problem management plan | takes over when a risk has come true |
| the quality plan | says which checks keep risks of the product small |

## Example

Where you form the plan or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
