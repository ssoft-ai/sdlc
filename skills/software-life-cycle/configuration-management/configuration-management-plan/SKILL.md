---
name: configuration-management-plan
description: Forms and keeps the configuration management plan, a change management plan, policy or procedure included - the rules a project sets for its configuration items, branches, versions, commits, merges, change control and releases -, what it holds, its states from draft through approval to replacement, how it is checked, and a typical form of it. Use when the rules for branches, their names, tags, versions, commits, merges or releases are written, changed or found missing, such as in a contributing guide; when a branch builds on an unmerged branch or a published branch is to be rewritten and the project has no rule on it; when what the plan must hold or its state is in question. Not for making a commit, a branch or a merge under the rules in force, nor for the plan of a release.
metadata:
  sdlc-refines: configuration-management
  sdlc-level: work-product
---

# Configuration management plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `configuration-management` for its work product, the configuration management plan - "the plan" below: the rules by which a project identifies its configuration items, controls their changes, records their status and audits them, with those responsible for it.
It takes the form the project keeps its rules in, such as a document, a section of the project plan, or the guide for contributors with the settings of the version control system and its host.
A change management plan, a policy and a procedure of configuration or change management are parts or forms of it.
The terms and the tasks of `configuration-management` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `configuration-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan lets everyone who changes the project identify, change, combine and release its items alike, so that each version can be traced and restored.
It serves the outcomes items managed, baselines established and requirements distributed.
It is read by everyone who changes a configuration item, the agent included, by those who approve changes and releases, and by the suppliers whose items the product holds.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
An element another plan or a procedure works out needs only a reference to it.

| Element | Required where | Complete when it holds |
|---|---|---|
| Scope | always | the product and the items the plan covers, and what is kept out of configuration management |
| Responsibility | always | who approves a change, a baseline and a release, who grants access to the items, who sees that the plan is followed, and how they relate to the others who work on the items, such as the suppliers |
| Board | a board or another group decides on changes | its purpose, its members and how they join it, what it may decide, how it works, and by which steps it accepts or refuses a request |
| Identification | always | how each kind of item, version, baseline and release is named, such as the scheme of version numbers and tags |
| Classes of items | items are handled differently by their kind | each class, what belongs to it, and how it is handled, such as by change control, by the rules of a release or by storage alone |
| Lines of development | the project develops in more than a line | each kind of line with its purpose, the line it starts from and the line it enters; how a line is named; and when it is deleted |
| Dependent lines | the project lets a line start from a line not yet merged | how such a line is moved once the line below it changes or is merged, and in which order the lines are merged |
| Rewriting | the means of version control can rewrite the history of a published line | which lines may be rewritten after publication, by whom and until when; for a baseline, that it is never rewritten without a decision |
| Baselines | always | each baseline the project establishes, the event or the criteria that establish it, and who is told when it is established or changed |
| Change control | always | how a change is requested, recorded, analysed for what it affects and approved; the checks that verify and validate it before it enters a baseline; and how it is combined with the baseline, such as by a merge commit |
| Substantial changes | changes go different ways by their weight | by what a change counts as substantial, and which way the changes of each weight go |
| Urgent changes | the project admits a change outside the regular control | what counts as urgent, who authorizes it, and what is made up for afterwards |
| Failed changes | always | how a change that fails once it is made is taken back or corrected, and who decides on it |
| Change records | always | the form of the record of a change, such as that of a commit message, how the record refers to the request, and how the configuration data are brought up to date once the change is made |
| Releases | the project makes releases | the criteria a release meets, the steps that make it, and who performs and who approves each; and where the product release information is kept, such as in a changelog |
| Activities | always | the activities and the procedures of configuration management, each with the time or the event it is performed at, what it starts from and what it leaves |
| Status accounting | always | where the status of the items and their changes is kept, how a change is followed from its request to its closure, and the reports of the status |
| Measures | the project follows how its configuration management goes | each measure that shows the state of its activities, with how it is obtained |
| Audits | always | the audits or other evaluations of the configuration, with their time or event, the criteria they are held against, and how a deficiency is recorded, reported and corrected; or the finding that none is needed |
| Storage | always | where and with which tool the items are kept, and how they are backed up, archived, retrieved and deleted, or a reference to the guide that holds it |
| Suppliers | the product holds items of suppliers | how their items and their changes are identified and taken over |
| Means | the work by the plan needs something not at hand, such as money, a tool or a skill | each, with what it costs and who provides it, training included |

## States

The states below belong to a version of the plan.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Approved: Approve
    Draft --> Withdrawn: Withdraw
    Approved --> Superseded: Supersede
    Approved --> Withdrawn: Withdraw
    Superseded --> [*]
    Withdrawn --> [*]
```

| State | The version of the plan |
|---|---|
| Draft | is being formed or changed and binds no work |
| Approved | is in force |
| Superseded | is replaced by a later approved version, and kept as a record |
| Withdrawn | is no longer proposed or in force, with no version in its place, and kept as a record |

## Transitions

Move a version of the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the user asks for the plan, or agrees to form it where the project has none | a draft in the place the project keeps its rules |
| Revise | the agent | a rule of the plan in force is missing, wrong or to be changed | a draft taken from the version in force, naming the change and its reason |
| Approve | the party that decides on the rules of the project; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, the version in force, and those it binds informed |
| Supersede | the agent | a later version is approved | the earlier version retrievable |
| Withdraw | the party that decides on the rules of the project; the agent, who records the decision | a decision drops the draft, or ends the plan, such as on the retirement of the product | the decision recorded, the version retrievable |

## Work

Do the work on the plan by the tasks of `configuration-management`; the steps below add what forming and keeping the plan need.

| Step | What the agent does |
|---|---|
| Practice | Before writing a rule, establish the practice the project already follows from its history, its settings and its other rules |
| No plan | Where the work meets a question the plan has to answer and the project has no plan, propose the rule for the case at hand, and the forming of the plan |
| Undecided | Mark as a proposal what the practice leaves open, and present it for the decision |
| State | Where the means the project keeps the plan in do not show the state of a version, record the state with it |
| Extent | You should give the plan the extent the project needs, such as a few lines for a project of a few people |
| Enforced rules | You should have a tool check or enforce a rule where a tool can, such as a protected branch |
| Named tool | You should name in the plan the tool that enforces a rule |
| Line names | You should name a line by the result of its work, with the request it serves where there is one |
| Work under way | State in a changed rule what holds for what was begun or named before it, such as open lines, open requests and existing tags |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Agreement | Check that the plan agrees with the settings of the tools that carry it out and with the other rules of the project |
| Sufficiency | Check that a newcomer can take a change from its start to a release by the plan alone |

## Relations

| Work product | Relation to the plan |
|---|---|
| the project plan | sets the schedule and the resources the plan follows, or holds the plan as a part |
| the configuration item; the product configuration | are identified by the rules of the plan |
| the change request | is evaluated, approved and completed as the plan provides |
| the configuration record | is kept in the form and the place the plan sets |
| the configuration status report | reports the status as the plan provides |
| the release plan | schedules the releases made by the rules of the plan |
| the handling and storage guide | holds the storage, the backup and the recovery, where the plan refers to it |
| the contract; the agreement with a supplier | sets requirements on configuration management the plan meets or passes on |
| the decision record | holds the decision that approves, changes or withdraws the plan, where the project records it apart |

## Example

Where you form the plan or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
