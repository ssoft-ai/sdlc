---
name: improvement-plan
description: Forms and keeps the plan for improving how work is done - what is to become better, why, what is changed and how one will tell that it helped -, such as a process improvement plan, the actions of a retrospective, a plan for shorter waiting times or for following a standard, what it holds, its states, how it is checked, and an example. Use when improvements of a way of working, a process or a service are put in order, planned, tried or followed; when the changes of the way of working that a retrospective, an audit or an assessment calls for are to be carried out. Not for raising or judging a single idea, for new functions of a product, for correcting a fault or following the actions against it, or for reporting what an improvement brought.
metadata:
  sdlc-refines: life-cycle-model-management
  sdlc-level: work-product
---

# Improvement plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `life-cycle-model-management` for its work product, the improvement plan - "the plan" below: how a way of working, or a service given to others, is to become better.
It takes the form the project keeps its plans in, such as a page, a list of actions in the tracker or a chapter of another plan.
The list of the improvements selected, with the reasons and the risks of the selection, is a part of it.
The process improvement report, the quality plan, the change request and the project plan are other work products.
The terms and the tasks of `life-cycle-model-management` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `life-cycle-model-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan lets those concerned see why something changes and take part in it, and lets it be told in the end whether the change has helped.
It serves the outcome improvements implemented.
It is read by those whose work changes, by those who provide the people and the money, and by the project planning and quality management processes.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
For the actions of a retrospective, hold for each what changes, why, who does it, and how it will show that it helped.
An element recorded elsewhere, such as in the life cycle policy, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what the plan is for, its version or date, its state, and who decides on it |
| Goal | always | what is to become better, from which value or state to which, and which goal of the organization this serves |
| Reach | always | which processes, teams or services it concerns, and which it leaves out |
| Today | always | how the work goes now, by data or cases, and the causes of what is wrong with it |
| Improvements | always | each with what is changed, the cause it answers, what it is expected to bring, what that does for the goals of the organization, and what is lost without it |
| Order | there is more than one improvement | which comes first, and why |
| Not taken | an improvement was proposed and is not planned | it, with the reason |
| Work | always | what is done, by whom and by when, trials included |
| Rules to change | always | which descriptions, policies, plans, templates or settings are brought in line, or that none is |
| Means | the work needs people, time, tools, an environment or money of its own | how much, from where, and who has agreed to it |
| People | others have to work in another way | who, how they take part and learn it, and what may stand in the way |
| Roles | always | who leads the improvement, and who decides on its course |
| Points of review | the improvement takes longer than its readers can keep in mind | when it is looked at, by whom, and to whom it is reported |
| Proof | always | by what one will tell that it helped, measured how and when, compared with what, and what must not become worse |
| Way back | always | by what one will tell that it does not help, and what is done then |
| Risks | something may keep it from its goal, or the change may touch safety, security or the environment | each, with what is done about it |
| Standing rules | improvement is to go on beyond this plan | what improvement is to serve, how the ways of working are looked at, how improvements are found, recorded, judged, decided, taken into the plans, carried out, measured and made known, and by whom |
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
| Draft | is being formed, and changes nothing yet |
| In force | is being carried out |
| Dropped | was given up before it came into force, and is kept with the reason |
| Completed | has been carried out, and what it brought is known |
| Stopped | was given up on the way, and is kept with the reason |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | an improvement is asked for, or the user agrees to plan what a review or an assessment calls for | a draft holding the elements known |
| Put in force | the party that sets the project rules, and whoever provides the means; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, the value from before the change recorded, and those concerned informed |
| Revise | the party that sets the project rules; the agent, who records the decision | the plan has to change, such as after a point of review, after a trial or on request | the change recorded with its reason, the earlier text retrievable, and those concerned informed |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Complete | the agent | the work is done and Proof has been measured | the results reported, each improvement kept, corrected or taken back, and the rules in line with that |
| Stop | the agent, on the decision that stops it | the way back is taken, or the means are gone | the reason recorded, and the rules in line with how the work goes from now on |

## Work

Do the work on the plan by the tasks of `life-cycle-model-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| With those who do it | You should form the plan with those who do the work, who know the causes best |
| Causes before cures | Establish the cause before you propose a change, and mark a cause you only suppose |
| Few at a time | You should plan no more changes at the same time than can be told apart in their effect |
| Before | Measure what is to become better before anything is changed |
| Small trial | You should try a change on a small part of the work where it can do harm or is disputed |
| Nothing to add | You should look first for what can be left out or made simpler |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Cause answered | Check that each improvement answers a cause named, and each important cause has an improvement or a reason for none |
| Told apart | Check that Proof can fail, and does not only say that the work was done |
| No price unseen | Check that what the change may worsen is watched as well |
| In reach | Check that those who are to do the work have the time for it and have agreed |
| Lasting | Check that the change will stand in the rules or the tools, not only in the memory of those concerned |

## Relations

| Work product | Relation to the plan |
|---|---|
| the process improvement report | tells what the plan has brought |
| the improvement proposal | puts a single improvement before those who decide; the plan takes up those accepted |
| the process assessment report; the evaluation report; the incident report; the problem report | show what calls for an improvement |
| the life cycle policy and procedure; the process description | are changed by the improvement |
| the measurement plan | holds the measures followed beyond the plan |
| the quality plan | holds the evaluations of a project; the plan changes how they are done |
| the corrective action register | follows the actions against a problem, which need no plan of their own |
| the project plan | takes in the work of a larger improvement |

## Example

Where you form the plan and the project sets no form of its own, read `references/example.md` and follow its form.
