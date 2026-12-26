---
name: product-operation-guide
description: Forms and keeps the product operation guide - the instructions by which a running system is watched, started, stopped, backed up, restored and brought back after a failure -, such as a runbook, an operations manual or the steps of an alarm, what it holds, its states, how it is checked, and an example. Use when it is written down how a service is operated or what to do at an alarm; when someone on call needs steps for a failure; when a change of the system adds an alarm, a job or an action by hand, or makes a step wrong; when such steps are tried or retired. Not for installing the system, how its users work with it, who is called and how fast, nor for reporting what happened in an incident.
metadata:
  sdlc-refines: operation
  sdlc-level: work-product
---

# Product operation guide

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `operation` for its work product, the product operation guide - "the guide" below: the instructions by which the operators keep a system running and bring it back when it fails; also called a runbook.
It takes the form its operators use, such as a file in the repository, a page or a document.
The instructions it holds for a case of operation are operating procedures.
A script or a job that carries out a step is a part of the guide.
The installation guide, the user documentation, the problem management plan, the customer support procedure, the recovery plan and the incident report are other work products.
The terms and the tasks of `operation` apply to it; the rules below add what concerns the guide itself.

## Before the work

1. Where the rules of `operation` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The guide lets someone who did not make the system keep it in use, and do the right thing under pressure.
It serves the outcomes services delivered, performance monitored and customer supported.
It is read by the operators, by the users who run the system themselves, by those on call, by the maintenance process and, for the criteria for operational use, by the transition process.

## Content

Hold in the guide each element below whose condition holds, complete as its last column states.
In the answer to a question, hold only what the question needs.
Where only a part is asked for, such as the steps for an alarm, hold the elements that part needs.
An element recorded elsewhere, such as in the installation guide or the settings of the monitoring, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | the guide is kept | its version, as the means the project keeps it in identifies it, such as a revision of its version control, and who approves it where an approval is required |
| Scope | always | the system and its versions the guide is for, and the environments it covers |
| Overview | the operator has to know how the system is built to act on it | its parts, what each depends on, and where each runs |
| Environment | the system needs something of the place it runs in | what has to be there, such as hardware, a platform, a network or a condition of the room |
| Access | a step needs an access, a right or a tool | which, and how it is obtained, never the secret itself |
| Criteria for operational use | releases are admitted to operation by them | each criterion, and how one tells that it is met |
| Putting into operation | the operator puts the system into operation | what is prepared, the steps in their order, and how one tells that the operation can begin |
| Normal state | always | how one tells that the system works, with the values expected |
| Watching | the system is monitored | what is watched and where it is seen, and the limits at which an alarm is raised |
| Regular work | something has to be done at intervals or on an occasion, such as renewing a certificate | each such work, with when it is done, its steps and how one tells that it is done |
| Start and stop | an operator starts, stops or restarts the system or a part of it | the steps, their order, and what the users notice |
| Failures | always | for each failure known or alarm raised: how it shows itself, the steps, how one tells that it is over, and what to do where the steps do not help |
| Backup and restore | the system holds data that cannot be made again | what is saved, when and where to, the steps of restoring it, how long that takes, and what is lost |
| Modes | the system can run with a part switched off or in a special way | each mode, when it is chosen, how it is entered and left, and what does not work in it |
| Dangers | a step can destroy data, interrupt the service or harm someone | at that step, what can happen, and who has to agree where someone has to |
| Contacts | the operator may need more than the guide holds | who is asked or what is read, such as the answers to frequent questions, for what, and how it is reached |
| Conditions | a warranty, a certification or a safety norm the records name bears on the operation | what the operator keeps to, and how a part is replaced |

## States

The states below belong to a version of the guide.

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

| State | The version of the guide |
|---|---|
| Draft | is being formed or changed |
| In force | is what the operators work by |
| Dropped | was given up before it came into force |
| Superseded | is replaced by a later version, and is kept as a record |
| Ended | no longer applies, as the system is no longer operated by it, and is kept as a record |

## Transitions

Move a version of the guide between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a guide is asked for, or the user agrees to form one where those who operate the system have none | a draft holding the elements known |
| Revise | the agent | a change is asked for, a change of the system alters what the guide says, or a step is found wrong or missing, such as in an incident | a new version in Draft; the version in force stays so until the new one takes its place |
| Put in force | the party that answers for the operation; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, the version where the operators find it, and the operators informed |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Supersede | the agent | a later version is put in force | the version retrievable as a record |
| End | the agent, on the decision that ends it | the system is retired, or is operated in another way | the version marked as no longer applying |

## Work

Do the work on the guide by the tasks of `operation`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Reader under pressure | Write each step so that someone called at night can follow it without asking |
| From the symptom | Name each failure by what the operator sees, not by its cause |
| Commands as run | Where you ran a command, give it as it was run |
| Values to replace | Mark each value the reader has to replace |
| Tried | You should try each step you can try without harm, such as on staging |
| Not tried | Name to the user each step you did not try |
| First what restores | You should put what restores the service before what finds the cause |
| Reachable | You should keep the guide where it can be read while the system it describes does not work |
| By a machine | You should propose to automate a step done often |
| Changed with the system | Change the guide in the same change as what it describes, such as an alarm, a job or a setting |

## Checks

Check the guide by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the guide, complete as Content states |
| Each alarm covered | Check that each alarm the guide is to cover leads to a place in it |
| No dead end | Check that each failure ends with the system working, or with whom or what to turn to next |
| Agrees with the system | Check that the names, the commands and the limits are those of the version the guide is for |
| Restore tried | Where the guide holds a restore, check that it was tried or is named as not tried |

## Relations

| Work product | Relation to the guide |
|---|---|
| the installation guide | ends where the product works; the guide refers to it for installing and upgrading |
| the user documentation | tells how the product is used |
| the maintenance procedure | holds the steps of recurring work the guide does not hold itself |
| the problem management plan | says who is called, how fast and who decides |
| the service management plan | holds the operation strategy, which sets the duties of the operators and the limits of the performance parameters |
| the handling and storage guide | says where code, builds, backups and devices are kept, how long, and how they are got back |
| the recovery plan | says how the service is brought back after a disaster, and refers to the guide for the steps |
| the customer support procedure | says how users and operators get help |
| the incident report | shows which steps helped, and which were wrong or missing |
| the acceptance record | records whether a release met the criteria for operational use |

## Example

Where you form the guide or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
