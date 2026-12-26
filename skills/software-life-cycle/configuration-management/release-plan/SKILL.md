---
name: release-plan
description: Forms and keeps the release plan - which releases of a product are made, what each holds, when, by what criteria and by whom, how a release reaches its environment and how it is taken back -, what it holds, its states from draft through approval to completion, how it is checked, and a typical form of it. Use when a release, a rollout or a deployment is planned, scheduled, moved or changed; when a release strategy is chosen; when a plan to take back a failed release is asked for; when changes are assigned to releases, such as in a roadmap or by milestones; when what the release plan must hold or its state is in question. Not for a first installation or one replacing another system, for the rules of versions, tags and branches, nor for the changelog or for carrying the release out.
metadata:
  sdlc-refines: configuration-management
  sdlc-level: work-product
---

# Release plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `configuration-management` for its work product, the release plan - "the plan" below: the releases of a product with their content and their dates, and for each release how it is prepared, brought into its environment, accepted and, where it fails, taken back.
It takes the form the project plans its releases in, such as the milestones of the tracker with their descriptions, a roadmap, a page for each rollout, a document or a section of the project plan.
A deployment plan and a rollout plan of a release are this work product under other names.
The product release strategy, which says why the releases are made in this way, is a part of it or stands apart.
The configuration management plan, the project plan, the installation plan, the transition strategy, the product release approval record and the configuration status report are other work products.
The terms and the tasks of `configuration-management` apply to the plan; the rules below add what concerns the plan itself, in whatever form it takes.

## Before the work

1. Where the rules of `configuration-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

| Situation | File | Enters at |
|---|---|---|
| a release changes what is already in use, such as a version in operation, stored data or an interface others rely on | `references/change-in-use.md` | Content; Work; Checks |

## Purpose

The plan lets everyone a release concerns know what it brings, when, and what they have to do for it, and lets the release be approved against criteria set before it and taken back without improvising where it fails.
It serves the outcomes items managed, status maintained and releases approved.
It is read by those who build, verify, approve, install, operate and support the release, by the stakeholders waiting for its content, and by the configuration management and maintenance processes.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
An element may stand as a reference to where the project holds it, such as the tracker, the configuration management plan or the product operation guide.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the product and the releases the plan covers; the version of the plan with its date and what changed in it; and who keeps it |
| Releases | always | each release planned, by the identifier the project's scheme gives it, with its kind, such as major, feature, corrective or emergency, its purpose, and the state of its plan, with the decision where one set it |
| Release content | always | for each release, the functions it brings, changes or removes; the configuration items it holds, with their versions once fixed; each request or report it answers, such as a change request, a modification request or a problem report; and each requirement it satisfies |
| Known errors | an error or a problem known in the release will remain in it | each, with its effect on the users and its workaround where there is one |
| Associated elements | the release needs or changes an element beside its software, such as hardware, another system, the user documentation, an operating procedure or a service level agreement | each such element, what changes in it, and by when it is ready |
| Dates | always | the date or the event each release is due at; the steps that lead to it, with their dates, their order and what each depends on; and each period in which no release is made, where there is one |
| Release criteria | always | the criteria the release meets before it is approved, such as the presence of its required elements, the completeness of the product and its documentation, the adequacy, the coverage and the results of the tests, the limit of open defects, the state of the changes it holds, the version stated in the files of the product and the monitoring in place for what it changes; or a reference to the product release criteria |
| Duties | always | who prepares the release, who approves it, who carries out each step, and who decides to stop it or to take it back |
| Resources | the release needs people, tools, environments or a budget the project does not already hold for it | each such resource, by when it is needed, and who provides it |
| Provision | always | how the release is built, packaged and provided to those it is for, such as through a package registry, a deployment to an environment or a delivery to the acquirer, and to whom it goes at first where not to everyone at once |
| Verification and acceptance | always | how it is established, once the release is provided, that it is complete and works, and who accepts it |
| Taking back | always | how an unsuccessful release is taken back or corrected, on which signs, within what time and up to which step; or the finding that it cannot be taken back, with what is done in place of it |
| Risks | always | each risk and potential problem of the release, with its response; or the finding that none is found |
| Communication | always | who is informed of the release, when and by what, such as the users, the customer and the support personnel, and the training they need; or the finding that nobody beyond the team is concerned |
| Tracking | always | where the state of the release is kept, and how it is coordinated with the changes still under way |
| Release strategy | more than a release is planned, and no strategy stands apart | the needs and the goals the releases serve; the ways weighed, such as few large releases or many small ones, with the criteria; the way chosen, and why; and each constraint or risk of it, with what is done about it |
| Release rules | the plan is where the project sets the rules for its releases | how often releases are made and of which kinds, with what each kind is, the emergency ones included; who may release into each environment; how changes are grouped into a release; which steps are automated; and how a release is verified and accepted |

## States

The states below belong to the plan of a release; a plan covering several releases holds the state of each under Releases.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Approved: Approve
    Draft --> Dropped: Drop
    Approved --> Approved: Revise
    Approved --> Completed: Complete
    Approved --> Dropped: Drop
    Completed --> [*]
    Dropped --> [*]
```

| State | The plan of the release |
|---|---|
| Draft | is being formed, and nothing is released by it |
| Approved | is what the release is prepared by and, once the release is approved, carried out by |
| Completed | records a release delivered, or a failed one with what was done about it, and is kept as a record |
| Dropped | belongs to a release that will not be made, and is kept as a record with the reason |

## Transitions

Move the plan of a release between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a release is asked for or scheduled, or a change is assigned to a release that has no plan | a draft in the place the project plans its releases in |
| Approve | the party that decides on the releases of the project; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, and those with a duty in the plan informed |
| Revise | the party that decides on the releases of the project; the agent, who records the decision | a change of the approved plan passes the checks below and is presented for the decision, such as where a change is not ready by its date | the change recorded with its reason and the decision, the earlier text retrievable, and those with a duty in the plan informed |
| Complete | the agent | the release is accepted where it was provided, or what the plan provides for a failed release is done | the outcome recorded with its date: what was delivered to whom, or what failed and what was done; and each content item not delivered assigned to another release or returned to the tracker |
| Drop | the party that decides on the releases of the project; the agent, who records the decision | a decision ends the release | the decision recorded with its reason, and each content item assigned to another release or returned to the tracker |

## Work

Do the work on the plan by the tasks of `configuration-management`; the steps below add what forming and keeping the plan need.

| Step | What the agent does |
|---|---|
| Project's rules | Establish first what the project already sets for its releases, such as its maintenance strategy, its calendar, its product operation guide and the plans of its earlier releases |
| Difference | Before the release is approved, name each change the baseline holds since the release before it and the plan does not, and each the plan holds and the baseline does not |
| Date | Check the date asked for against the calendar of the project, the dependencies and the time the steps take |
| Date that does not hold | Where the date asked for does not hold, present what stands against it and the nearest date that holds |
| Order | Order the steps so that each finds in place what it depends on |
| Irreversible step | Mark the step after which the release can no longer be taken back |
| Checks before it | Place before that step every check that can be made before it |
| Signs of failure | State the signs on which the release is taken back |
| Time to decide | State the time within which the decision to take the release back is taken |
| Extent | You should give the plan the extent the release needs, such as a few lines for a corrective release of a library |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Agreement | Check that the content, the versions and the dates agree with the tracker, the project plan and the rules of the project |
| Practicable | Check that a person who did not write the plan can carry out each step by it: the step names who, what, where and the result that shows it done |
| Way back tried | You should have the way back tried before the release, in an environment like the one the release goes to |

## Relations

| Work product | Relation to the plan |
|---|---|
| the configuration management plan | sets the scheme of versions, the criteria and the steps of a release that the plan follows |
| the project plan; the product release strategy, where it stands apart | set the dates of delivery and the order of the releases the plan details |
| the maintenance strategy | says which versions receive corrections |
| the change request; the problem report; the modification request | are assigned to a release the plan holds, referred to under Release content |
| the product release criteria | are met before the release is approved, referred to under Release criteria |
| the product release approval record | records the approval of the release prepared by the plan |
| the transition strategy; the installation plan | set how the release is installed and put into operation, referred to where they hold a step of the plan |
| the delivery instructions | say how the release reaches those who receive it |
| the configuration record; the delivery record | record the release and its delivery once made |
| the configuration status report | states what the release holds against the releases before it |
| the product release information | tells the readers of the release what it changes for them, from the content and the known errors of the plan |

## Example

Where you form the plan or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
