---
name: recovery-plan
description: Forms and keeps the recovery plan, also called a disaster recovery, contingency, continuity or availability plan - how a service or data is brought back after a failure the usual means do not mend, how fast and with what loss, who decides and calls whom, and how people work meanwhile -, what it holds, its states, how it is checked and tried, and an example. Use when recovery from a lost server, data centre, database or supplier is planned; when it is asked how long bringing the service back takes or how much data may be lost; when it is to be tried whether a lost service or its data can be brought back. Not for the everyday steps of operation, nor for the report of an incident.
metadata:
  sdlc-refines: risk-management
  sdlc-level: work-product
---

# Recovery plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `risk-management` for its work product, the recovery plan - "the plan" below: how a service or data is brought back after a failure that the usual means of operation do not mend, and how the work goes on until then; also called a continuity plan, a service continuity and availability plan or a disaster recovery plan.
The strategy and the policy of the continuity and the availability of the service may be a part of it.
It takes the form those who carry it out can reach in the failure, such as a page with a printed copy.
The product operation guide, the problem management plan, the incident report and the risk record are other work products.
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

The plan lets people who are tired, few and under pressure bring the service back in the order that matters, and lets those who depend on it know beforehand what they can count on.
It serves the outcomes risks analysed, responses selected and responses implemented.
It is read by those who recover the service, by those who decide in a failure, by the operation and the maintenance processes, and by the users the loss would hit.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
Where only a part is asked for, such as the restoring of a database, hold the elements that part needs.
Steps the product operation guide holds need only a reference, provided the guide can be reached in the failure too.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the version of the plan or its date, its state, who decides on it, and what changed since the version before |
| Scope | always | the services and the data the plan covers, the failures it is for, and those it is not |
| Targets | always | for each service or data, who has to have access to it and how far it has to be available to them from end to end, how soon it is back and how much of the latest data may be lost, with the source, such as the agreement |
| Normal running | the plan is to keep the service available too, and not only to bring it back | the principle by which the service is kept available, such as a spare instance or another supplier, and how it is provided while nothing has failed |
| Harm by time | always | what a failure means to the users after an hour, a day or longer, and what comes back first for that reason |
| Start | always | what one sees when the plan applies, who decides to use it, and who does where they cannot be reached |
| People | always | who does what, a stand-in for each, and how they and the help from outside are reached when the usual ways do not work |
| Working meanwhile | people have to go on without the service | how, such as on paper, and how what they did is entered afterwards |
| Steps | always | the steps in their order, with what each needs first, how one sees that it worked, how long it takes, and what to do where it does not work |
| Needs | always | the equipment, the access, the software, the documents and the special materials the recovery takes, and where each is |
| Backups | data is brought back | which exist, how often they are made, where they are kept and for how long, and how they are reached |
| Another place | the service can be brought back elsewhere | where, what stands ready there, and what differs |
| Telling | always | who is told, by whom, by which way and when, that the service is back included |
| Back to normal | always | how one checks that the service and the data are right, what was lost, and how the usual way of working is resumed |
| Preparation | always | what has to be done beforehand and regularly for the plan to work, with who does it, such as backups in another place, an arrangement with a supplier or the training of those the plan names |
| Trying it | always | how the plan is tried, how often, and the result of the last time |
| Agreements | an agreement bears on the recovery, such as with the users or a supplier | which, and where a copy of it lies with a copy of the plan |
| Reach | always | where the plan can be read when the service, the network or the building is gone, and who has a copy |
| Costs | the recovery or its preparation costs money | how much, and who may spend it in the failure |
| Limits | always | what the plan cannot bring back, and what is not tried |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Revise
    Draft --> Draft: Try
    InForce --> InForce: Try
    Draft --> Dropped: Drop
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed, and cannot be counted on |
| In force | is what a failure is met with |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer applies, and is kept as a record |

## Transitions

Move a plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or a response to a risk needs one | a draft holding the elements known, what is not tried marked |
| Put in force | the party that answers for the service; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, those named in the plan informed, and the copies where Reach says |
| Revise | the party that answers for the service; the agent, who records the decision | a try, an incident or a change of the system shows the plan wrong or incomplete, and the change is presented for the decision | the change recorded with its reason and the decision, the copies replaced, and those it concerns informed |
| Try | those the plan names | the plan is to be put in force, the time Trying it sets has come, or something the plan rests on has changed | the result recorded with its date, the times taken and what did not work |
| Drop | the agent, on the decision that drops it | the plan is no longer wanted | the reason recorded |
| End | the agent, on the decision that ends it | the service ends, or another plan takes the place of this one | the copies withdrawn |

## Work

Do the work on the plan by the tasks of `risk-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the harm | Take the targets from what a failure does to the users, not from what the present backup allows |
| Gap named | Where the means at hand do not reach a target, present the gap to the stakeholders who decide on risks, with what would reach it |
| What else is gone | Go through what the plan itself needs, such as the sign-in, the network, the tracker or a person, and see that it does not fail together with the service |
| Loss named before | Mark each step that loses or overwrites data, and who agrees to it |
| No secrets in it | Say where a password or a key is kept, not what it is |
| Try without harm | Try a step only where it cannot harm the running service or its data, or on the word of the party that answers for the service |
| Backup that restores | Count on a backup only after something was restored from it |
| Changed with the system | Change the plan in the same change as what it rests on |
| Extent | You should give the plan the extent the harm calls for, such as a page for a small service |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Targets reached | Check that the times of the steps together and the age of the backups keep to the targets, by the last try where there was one |
| Reachable | Check that the plan, the access and the backups can be reached with the service, its network and its place gone |
| People there | Check that no step rests on a person without a stand-in |
| No dead end | Check that each step that can fail says what to do then |
| Agrees with the system | Check the names, the commands and the places against the system as it is now |

## Relations

| Work product | Relation to the plan |
|---|---|
| the risk record | holds the risk the plan answers |
| the risk management plan | says which services need a recovery plan |
| the product operation guide | holds the everyday steps, a restore included, the plan refers to |
| the handling and storage guide | says where the copies are that the plan brings back, and how a part is got back without it |
| the problem management plan | says how an incident is handled until the plan is called for |
| the backup record | shows which copies there are to restore from |
| the incident report | tells how a failure went, and what the plan lacked |
| the contract; the service level agreement | hold what is promised to the users |
| the capacity plan | holds the capacity another place has to bear |

## Example

Where you form the plan or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
