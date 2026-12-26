---
name: installation-plan
description: Forms and keeps the installation plan - how a system is brought into a particular environment and into use, when, by whom, in which steps, with what is moved from the system in place, how it is shown to work and how one goes back -, what it holds, its states, how it is checked, and an example. Use when a system is to go live for the first time, to replace another, or to be installed at a customer's or in the environment it moves to; when data has to be taken over at a cutover, or users have to be told of an interruption; when such a plan or a transition strategy is written, reviewed, approved, revised or dropped. Not for the instructions of installing a product anywhere, planning what a release holds, nor for the record of an installation done.
metadata:
  sdlc-refines: transition
  sdlc-level: work-product
---

# Installation plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `transition` for its work product, the installation plan - "the plan" below: how a system is installed in a particular environment, put into operation and, where something is in its place, takes over from it.
It takes the form the project keeps its plans in, such as an issue, a page or a document with a checklist.
The transition strategy, the approach by which the system passes from its delivery into service, may stand in the plan or apart from it.
The plan of moving software in use to another environment is such a plan too.
The installation guide, the release plan and the installation record are other work products.
The terms and the tasks of `transition` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `transition` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan lets everyone concerned know what happens when, lets the installation be stopped or taken back before harm is done, and leaves nothing to be remembered on the day.
It serves the outcome installed and capable.
It is read by those who carry the installation out, those who decide on it, those who use or operate the system, and by the maintenance process.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
An element recorded elsewhere, such as in the installation guide or the release plan, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what is installed, in which version and where, the kind of installation, such as a new one, a conversion of the system in place or a servicing, the version or the date of the plan, its state, and who decides on it |
| Components | always | each thing installed or needed for it, with its version, such as the software and its medium, corrections, supporting software, hardware and documents |
| Settings | the installation takes values of its environment | each value, or where it stands |
| Delivery | something has to be brought to the place of the installation | the way it takes, who sends and who receives it, where it is kept meanwhile, and how its integrity is kept and checked |
| Preparation | always | what has to be ready before the first step, such as the environment, the facilities, the accesses, the package, the people and the money, with who provides it and by when |
| Steps | always | each step in its order, with who performs it, when, and how one tells that it is done |
| Start and stop | an application or a database is put into operation | how each is initialized, run and stopped |
| Data | data is taken over from the system in place | which data, how it is converted, how it is shown to be complete and right, and what happens to the entries made meanwhile |
| Interruption | the installation interrupts or slows a service in use | from when to when, for whom, and who has agreed to it |
| Parallel operation | the old and the new system run side by side | for how long, which of them holds the truth, and what ends it |
| Go or no-go | a step is hard to undo, or the readiness for operation is reviewed | what has to hold before that step or before the operation begins, the review that shows it where one is held, and who decides |
| Way back | always | how the state before is restored, on which signs, up to which step and in what time; or the finding that it cannot be, with what is done in its place |
| Proof | always | how the installed system is shown to work, by which criteria the installation counts as successful, what an acquirer requires for the acceptance where there is one, and who accepts it |
| Protection | the installation opens the system, moves secrets or carries personal data | how each is protected on the way and after it |
| Communication | someone outside those who install is affected | who is told what, when and by whom, and where they turn for help |
| Help | those who install may need more than the plan holds | whom to ask about the installation, its material and what concerns safety, security and confidentiality, and where the supporting material is |
| Training | someone has to learn something to use or operate the system | who, what, by what means and by when |
| Known problems | the version resolves a problem of the one in place, or a problem known to remain affects the installation or its first use | each problem resolved, and each that remains, with its workaround |
| Risks | something can keep the installation from going as planned | each risk with its response |
| Afterwards | something remains to be done after the system is in use, such as watching it, servicing it or removing the old one | each such thing, with who does it and when or how often |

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
| Draft | is being formed, and nothing in the environment in use is changed by it |
| Approved | is what the installation is carried out by |
| Completed | is finished, and is kept with the record of the installation |
| Dropped | is no longer carried out, and is kept with the reason |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or no plan in force, such as the release plan, holds the steps of an installation that interrupts a service in use, takes data over or cannot be taken back | a draft holding the elements known |
| Approve | the party that decides on the installation; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, and those with a duty in the plan informed |
| Revise | the party that decides on the installation; the agent, who records the decision | a change of the approved plan passes the checks below and is presented for the decision | the change recorded with its reason and the decision, the earlier text retrievable, and those with a duty in the plan informed |
| Complete | the agent | the system is accepted in its environment, or the way back is completed, and what remains is passed on | the plan referring to the installation record |
| Drop | the agent, on the decision that drops it | the installation is no longer to be carried out by the plan | the reason recorded, and those informed who were told of the installation |

## Work

Do the work on the plan by the tasks of `transition`; the steps below add what forming and keeping the plan need.

| Step | What the agent does |
|---|---|
| What is in place | Establish first what runs in the environment now, who uses it and what depends on it |
| Time measured | You should take the time of a long step from a trial, such as of the conversion on a copy of the data |
| Rehearsal | You should carry the plan out once in an environment like the one in use before the day |
| Hard to undo late | You should place the step that is hard to undo as late as the order allows |
| Time to go back | Where the installation interrupts a service, set the go or no-go early enough for the way back to end within the interruption agreed |
| Real names | Name a person or a role in office at the time for each step and each decision |
| Backup checked | Before the plan counts on a backup, have one made the same way restored somewhere and checked |
| On the day | You may adjust a time or the order of independent steps on the day, telling those concerned, without a revision |
| Extent | You should give the plan the extent the installation needs, such as a few lines for a small one |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Order | Check that no step needs what a later step brings |
| Going back | Check that the way back can be carried out from each step before the point it names |
| Data | Check that the plan says how each kind of data in the system in place is taken over, archived or left |
| Everyone told | Check that the plan has everyone the interruption or the change of the system affects told before it |
| Agreement | Check the plan against the agreement, where there is one, and against the release plan and the project plan for the dates |

## Relations

| Work product | Relation to the plan |
|---|---|
| the installation guide | holds the steps of installing the product, which the plan refers to |
| the release plan | says what the release holds and when it is approved; for a routine release it holds the steps of the installation too |
| the transition strategy | sets the approach of the plan, where it stands apart |
| the infrastructure plan | sets up what the work on the product is done with; the installation plan brings the product into use |
| the project plan; the contract | hold the dates and the duties the plan has to fit |
| the test procedure of the installation | holds how the installed system is shown to work, where the plan does not hold it |
| the installation record | holds what happened, with the checklist of the steps completed |
| the acceptance record | records that the system was accepted |
| the user notification | tells the users of the installation, and of the retirement of the system replaced |
| the maintenance strategy; the maintenance procedure | hold the servicing of the system once in use, where Afterwards does not |

## Example

Where you form a plan that is kept or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
