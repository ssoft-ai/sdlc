---
name: service-management-plan
description: Forms and keeps the service management plan - how a service in use is run, watched, supported and improved as a whole, towards which goals, by whom and with what -, such as an operations plan, an operation strategy, a service management policy, the page of a team on how it runs its service, or the plan by which a new or changed service is brought into use (service plan), what it holds, its states, how it is checked, and an example. Use when it is settled how a service is operated, who is on duty, what comes first and at which limits someone acts; when a service is to be started, taken over from a project or changed so that its running, its support or its agreements change; when nobody is sure who answers for a part of the running. Not for the steps an operator takes, the levels promised to customers, the way users get help or problems are handled, the load a service can carry, nor the plan of a release, of an installation or of building the product.
metadata:
  sdlc-refines: operation
  sdlc-level: work-product
---

# Service management plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `operation` for its work product, the service management plan - "the plan" below: how a service is run, measured and improved as a whole.
It takes the form the project keeps its plans in, such as a page those who run the service share.
The operation strategy and the service management policy are parts of it, and may stand apart from it.
The plan of a new or changed service, also called a service plan, is this work product too.
The service level agreement, the service catalog, the product operation guide, the customer support procedure, the capacity plan, the release plan and the project plan are other work products.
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

The plan lets those who run a service know what they are to reach, what falls to each and with what, so that the running does not hang on what someone remembers.
It serves the outcomes services delivered, performance monitored and customer supported.
It is read by those who run, support and change the service, and by those who answer and pay for it.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
Where only a part is asked for, such as the operation strategy or the policy, hold the elements that part needs.
An element recorded elsewhere, such as in the agreement or the runbook, needs only a reference.
For a small service, a page is enough.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | which service the plan is for, its version or its date, its state, who decides on it, and what changed since the version before |
| Scope | always | which services it covers, for whom, in which environments they run, and what others run or is left out |
| Policy | always | the principles the service is run by, such as what comes first where two goals stand against each other, whom they bind, and who answers for their being kept |
| Goals | always | what those who use the service need of it, what is to be reached, and by what one tells of each goal whether it is reached |
| Approach | another way of running the service was open, such as by a provider | the ways weighed, what they were judged by, and why this one was taken |
| Constraints | something limits how the service can be run | each limit, such as money, working hours, an agreement, the platform or a rule the service has to keep to, with what follows from it |
| Activities | always | each activity the running consists of, such as watching, backup, incidents, changes, requests and capacity, with who answers for it, what sets it off, what it leaves, and where its procedure and its records are |
| Roles | always | who decides on the service and on the plan, who designs, builds, brings into use, runs, supports and improves the service, which suppliers and customers take part, and how they work together |
| Hours | always | when the service runs, when someone attends it, and who is on duty when |
| Means | always | the people with what they have to be able to do, the equipment and the software, the information, the money and whatever else the running needs, with who provides each |
| Stand-ins | always | how the running goes on when a person, a supplier or a part of the equipment is missing |
| Limits | always | each value watched, such as errors, the time of an answer or the space left, with the limit at which someone acts |
| Modes | the service can run otherwise than normally | each mode, such as closed for maintenance or on a spare site, with when it is entered and left, and who decides on it |
| Changes | always | by which criteria and at which times a change is taken into the service, and when none is |
| Interfaces | the service and another service or team rely on each other | what passes between them, who speaks with whom, who is told of what, and how services that run beside each other or take over from each other are coordinated |
| Safety and surroundings | the running can harm people or the environment | what is done so that it does not |
| Protection | always | what the service is protected against, and how news of a threat reaches those who act |
| Risks | always | what can keep the service from its goals, for a new or changed service also what it can do to the services in use, and what is done about each |
| Reports | always | who hears what about the service, when and in which form, its customers included |
| Improvement | always | how it is found out whether the service and the way it is run still suit those who use it, by whom and how often, and how a change comes of it |
| New or changed service | the plan brings in a service or changes one | what it does and for whom, its requirements, the result expected of it, how that will be measured, and what those who use the service now will notice |
| Steps | the plan brings in a service or changes one | each step until it is in use, with who takes it and by when, the learning it needs included; and where it takes the place of another service, how that one ends |
| Acceptance | the plan brings in a service or changes one | by which tests and criteria it is taken into use, who decides, and what is done where they are not met |
| Documents to change | the plan brings in a service or changes one | each plan, agreement, catalog, procedure or guide that has to change, with who changes it and by when; or that none has to |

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
| In force | is what the service is run by, or brought into use by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | has done its work or was replaced, and is kept as a record |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the user asks for a plan, or agrees to one where a service is run without one or is about to be brought into use; or `operation` has the operation strategy recorded | a draft holding the elements known, and what nobody answers for marked |
| Put in force | the party that answers for the service; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision and the means granted recorded, and everyone with a duty in the plan told |
| Revise | the party that answers for the service; the agent, who records the decision | a change of the plan passes the checks below and is presented for the decision, such as after a failure, a new promise to the customers or a change among those on duty | the change recorded with its reason and the decision, the earlier text retrievable, and those whose duty changes told before it does |
| Drop | the agent, on the decision that drops it | the service is not brought in, or the plan is no longer wanted | the reason recorded, and those who had agreed to a duty told |
| End | the agent, on the decision that ends it | the service it covers ends, another plan takes its place, or the service it brings in is accepted and in use | the end recorded with its date, and what goes on taken into the plan the service is then run by |

## Work

Do the work on the plan by the tasks of `operation`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| As it runs today | Start from how the service is run now and what has gone wrong with it |
| From the promise | Take the goals from what the customers were promised and need, and set each limit so that someone acts before the promise is broken |
| Agreed | Give a duty only to someone who has agreed to it |
| Enough people | Set no hours that the people named cannot cover when one of them is away |
| Told once | Refer to the procedure, the guide or the agreement that holds a thing, and do not write it anew |
| Before it is offered | Settle who runs and supports a new service, and with what time and money, before customers are told of it |
| Cost of running | Give what a new service costs month after month beside what it costs to bring in |
| What falls away | For a changed service, name what those who use it lose or have to do |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Nothing without someone | Check that each activity has someone who answers for it, and someone who stands in |
| Promises covered | Check the goals, the limits and the hours against each agreement on the service |
| Hours can be kept | Check that the people named can cover the hours, with a person away |
| Goals can fail | Check that of each goal it can be told whether it is reached |
| References hold | Check that each document referred to exists and says what the plan takes from it |
| Ready in time | For a new or changed service, check that each document to change and everything to be learned has a date before the service is offered |

## Relations

| Work product | Relation to the plan |
|---|---|
| the service level agreement; the contract | hold what was promised of the service; the plan says how it is kept |
| the service catalog | tells customers what is offered; the plan tells those who run it how |
| the product operation guide; the customer support procedure; the problem management plan | hold the steps of the activities the plan names |
| the capacity plan; the recovery plan; the information security plan | detail the plan for load, loss and protection |
| the operational concept | says how the system is to be used and run, before it exists |
| the project plan | holds the work of building a new service; the plan takes over where the service is used |
| the organizational structure description | says who holds which role in the organization; the plan says who does what for this service |
| the release plan; the installation plan | bring a release into the service |
| the service level measure; the service report | tell whether the goals are reached |
| the configuration item | is the plan itself, where it stands in a baseline |

## Example

Where you form the plan or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
