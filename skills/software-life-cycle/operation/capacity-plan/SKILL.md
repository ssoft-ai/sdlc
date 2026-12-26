---
name: capacity-plan
description: Forms and keeps the capacity plan - what load a service has to carry now and later, what it can carry, where it reaches a limit, and what is added when and at what cost -, such as a scaling plan, a forecast of storage, a capacity management procedure or the preparation for a season or a campaign, what it holds, its states, how it is checked, and an example. Use when it is asked whether a service will hold more users, data or requests; when servers, storage or limits of a cloud account are sized; when a growth, a peak or a cost of running is planned for; when a limit is near. Not for making the code faster, a load experiment itself, handling an overload now, nor for the capacity of a team.
metadata:
  sdlc-refines: operation
  sdlc-level: work-product
---

# Capacity plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `operation` for its work product, the capacity plan - "the plan" below: how a service keeps enough capacity for the load it is to carry, without paying for much more.
It takes the form the project plans in, such as a page or a section of the service management plan.
A capacity management procedure, by which the capacity is watched and forecast again and again, is a part of the plan.
An answer to a question takes the rules below without becoming an output of the project.
The service management plan, the infrastructure requirements, the service report and the product operation guide are other work products.
The terms and the tasks of `operation` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `operation` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan lets the project add capacity before it is short, and see what growth costs.
It serves the outcomes constraints identified, enabling systems available and services delivered.
It is read by the operators, by those who decide on the money, and by the infrastructure management process.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
In the answer to a question, hold only what the question needs.
An element recorded elsewhere, such as in the settings of the platform, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | the plan is kept | the service, the period planned for, the version or the date of the plan, its state, and who decides on it |
| Conclusion | always | in the first lines, until when the capacity holds, and what is to be done or decided |
| Requirements | always | what the service has to keep under load, such as a time of answer or an availability, with its source, or that none is set |
| Load now | always | how much the service is used, at its peak too, with where the numbers come from; for a service not yet in use, the load assumed |
| Load expected | always | the load for the period planned, with what it rests on and what can change it or the capacity, such as a trend, a contract, a change of the law or of an organization, a new release, or another platform or way of working, and how sure it is |
| Forecasting | the load is forecast again and again | which data of the monitoring are taken, such as the use of each part, how often and by whom they are analysed, and how the load to come is worked out from them |
| Basis of the steps | the plan holds thresholds or steps | how the thresholds, the times and the costs are worked out |
| Capacity now | always | what each part that can become short can carry, measured or estimated, and which becomes short first |
| Thresholds | the load can reach a limit within the period planned | for each part that can reach its limit, the use at which something is done, early enough for it to take effect |
| Steps | the capacity will not hold for the period planned | what is added or changed, at which threshold or date, how long it takes, by whom, and what it costs |
| Means | the watching or a step needs a tool, an access or a skill not at hand | each, with who provides it or teaches it |
| Failure | the service has to go on when a part of it fails | what the remaining parts can carry |
| Beyond the plan | the load can come sooner or higher than expected | what is done then, such as a limit on requests |
| Risks | something other than the load can upset the plan, such as a step that takes longer or a price that rises | each, with what is done about it |
| Less load | capacity paid for can be given back | when, and how |
| Outside limits | a service of others or an account sets a limit | the limit, and how long it takes to have it raised |
| Review | the plan is kept | when the plan is compared with the load that came, and when it is made anew, at least once a year |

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
| Draft | is being formed, and no money is spent by it |
| In force | is what the project adds capacity by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer applies, and is kept as a record |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or the user agrees to form one where a limit comes within reach | a draft holding the elements known |
| Put in force | the party that decides on the cost of the service; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, the thresholds watched, and those who carry the steps out informed |
| Revise | the party that decides on the cost of the service; the agent, who records the decision | the load, the service or a price departs from the plan so that a step or its time changes, and the change is presented for the decision | the change recorded with its reason and the decision, the earlier text retrievable |
| Drop | the agent, on the decision that drops it | the plan is no longer wanted | the reason recorded |
| End | the agent; where the plan ends before its period, on the decision that ends it | the period planned for ends, the service ends, or another plan takes the place of this one | the end recorded with its date |

## Work

Do the work on the plan by the tasks of `operation`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Measure before planning | Take the load and the capacity from measurements where there are any |
| Estimates marked | Mark what is estimated |
| What is short first | Plan by the part that becomes short first |
| Peak, not average | Plan by the peak the service has to carry, not by the average |
| In the units of the business | You should tie the load to something the project can foresee, such as customers or bookings |
| Less before more | You should look first whether the load itself can be made smaller, such as by keeping data for a shorter time |
| Time to act | Set each threshold so that the step is done before the limit is reached at the growth expected |
| Room kept | You should state the reserve kept, and why it is that high |
| Range | Where the growth is not sure, give a lower and an upper figure |
| Extent | You should give the plan the extent its reader needs, such as a few lines for a small service |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Sums right | Check that the capacity after each step covers the load expected until the next one |
| In time | Check that each threshold leaves the time its step takes |
| Measured or marked | Check that each figure has its source or is marked as an estimate |
| Watched | Check that each threshold is watched by something that tells someone |

## Relations

| Work product | Relation to the plan |
|---|---|
| the service management plan | holds the operation strategy, which sets the limits of the performance parameters the plan keeps |
| the infrastructure requirements | pass on what the plan asks of the infrastructure |
| the field measure | gives the load that came |
| the analysis report | gives the capacity a load experiment found |
| the system analysis strategy | says when that experiment is repeated, and in which way |
| the product operation guide | holds the steps of adding capacity by hand, and what to do in an overload |
| the service report | shows the trend of the use |
| the risk record | holds the risk that the capacity does not suffice |

## Example

Where you form a plan that is kept or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
