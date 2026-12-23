---
name: quality-management-policy-and-procedure
description: Forms and keeps the quality management policy and procedure - what quality an organization owes its customers, how its goals are set, and how everyone's work reaches them -, such as a quality policy, a quality manual, the principles of quality of a team or the quality chapter of a company handbook, what it holds, its states, how it is checked, and an example. Use when it is written down or changed what quality means for all products or projects of an organization, who answers for it, how goals are set and reviewed, or what happens when one is missed; when a customer or an auditor asks for a quality policy or manual. Not for how a certain project assures its quality, for a certain check or threshold, or for the result of an evaluation.
metadata:
  sdlc-refines: quality-management
  sdlc-level: work-product
---

# Quality management policy and procedure

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `quality-management` for its work product, the quality management policy and procedure - "the policy" below: what the organization wants of the quality of its products and services, and the way it gets there.
It takes the form the organization keeps its rules in, such as a page, a chapter of a handbook or a policy with procedures beside it; a quality manual is a form of it.
The quality plan, the life cycle policy and procedure, the problem management plan and the evaluation report are other work products.
The terms and the tasks of `quality-management` apply to it; the rules below add what concerns the policy itself.

## Before the work

1. Where the rules of `quality-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The policy lets everyone in the organization decide in a case no rule foresees what quality comes first, and lets a customer see what they can rely on.
It serves the outcomes quality policy implemented, evaluation criteria established, resources provided and results analysed.
It is read by everyone whose work bears on the quality, by those who write the quality plans of the projects, and by customers and auditors.

## Content

Hold in the policy each element below whose condition holds, complete as its last column states.
For a small organization, a page is enough.
Where only a part is asked for, such as who answers for quality, hold the elements that part needs.
For a project that stands by itself, you may hold the policy in the quality plan.
An element recorded elsewhere, such as in the problem management plan, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | whose policy it is, its version, when it was issued, from when it holds, its state, and who approved it |
| Commitment | always | what the organization owes its customers in quality, and that it keeps the requirements it has accepted and goes on improving |
| Grounds | always | why this quality matters, by the goals of the organization and by what its customers ask for and take for granted |
| Reach | always | which products, services and parts of the organization it binds, and which it leaves out and why |
| What comes first | qualities can stand against each other or against time and cost | which gives way, and who decides in a case of doubt |
| Goals | always | the goals for the products, for the work, for the satisfaction of the customers and for that of the people who do the work, or by what rules they are set, for whom, and how often they are reviewed |
| Criteria | always | by which standards, references or measures it is told whether a goal is reached, or where they stand |
| Everyone's part | always | what each person or role adds to the quality by their own work |
| Duties | always | who answers for quality, who checks independently of those who made the product, who sees that the policy is followed, and who decides when a goal is missed |
| Procedures | always | how quality is cared for from the first agreement to the use, such as by the review of what is promised, the planning of the tests, inspections, analyses and tests, each with what it starts from, who does it, when, and what it leaves, and how they work together, or the reference to where this is told |
| Projects | the organization has more than one project | what each project has to have, such as a quality plan, and what it may set differently |
| Problems | always | how a fault found is reported, what happens to it, and how its cause is removed |
| Goal missed | always | what is done when a goal is missed or at risk, and who is told |
| Improvement | always | how the quality, the way of working and these rules are made better, and by which reports |
| Means | the policy asks for people, time or tools | that they are provided, and by whom |
| Outside rules | the organization follows a standard or an agreement on quality | which, how far, and where it departs from it |
| Terms | a term can be misunderstood | its meaning |
| Changes | the policy has an earlier version | what changed from it, and why |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> InForce: Put in force
    Draft --> Dropped: Drop
    InForce --> Superseded: Supersede
    InForce --> Ended: End
    Dropped --> [*]
    Superseded --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The policy |
|---|---|
| Draft | is being formed, and binds no one |
| In force | is what the work follows |
| Dropped | was given up before it came into force, and is kept with the reason |
| Superseded | is replaced by a later version, and is kept as a record |
| Ended | no longer applies, with no policy in its place, and is kept as a record |

## Transitions

Move a version of the policy between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a policy is asked for, or the user agrees to form one where the organization has none | a draft holding the elements known |
| Revise | the agent | a review of the quality calls for a correction, or what the customers need or the organization wants has changed | a new version in Draft; the version in force stays so until the new one takes its place |
| Put in force | whoever leads the organization; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, the policy made known to everyone it binds, and those with a quality plan told what is different |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Supersede | the agent | a later version comes into force | the earlier version marked and retrievable |
| End | the agent, on the decision that ends it | the policy is given up, such as where the organization or the products it was for are no longer there | the end recorded with its date |

## Work

Do the work on the policy by the tasks of `quality-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the customers | You should begin with what customers have praised, complained of and left for |
| Kept, not wished | Promise only what the organization is going to do, and has the means for |
| Plain words | You should write so that everyone can tell what it means for their own work |
| Tried on a case | You should show by a case that has happened what the policy asks for |
| Not a second plan | Leave checks, thresholds and dates of a certain project to its quality plan |

## Checks

Check the policy by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the policy, complete as Content states |
| It decides | Check with a case of doubt from the past that the policy tells what comes first |
| Fits the organization | Check that the policy serves the goals of the organization and that the organization has the means for it |
| Goals can fail | Check that of each goal it can be told whether it is reached |
| Someone for each | Check that each duty has someone who holds it, and that no one alone checks what they made where the policy asks for another |
| Fits the plans | Check the policy against the quality plans and the agreements in force |
| Known | Check that everyone it binds can find it |

## Relations

| Work product | Relation to the policy |
|---|---|
| the quality plan | carries the policy into a project, with its checks, points and dates |
| the quality goals; the quality criteria | are set within the frame of the policy, where they stand apart |
| the life cycle policy and procedure | tells how work goes; the policy says what quality it is to reach |
| the problem management plan | tells the way of a problem |
| the evaluation report; the process improvement report; the customer satisfaction survey | show whether the goals are reached |
| the corrective action register | holds what is done when a goal is missed |

## Example

Where you form the policy and the project sets no form of its own, read `references/example.md` and follow its form.
