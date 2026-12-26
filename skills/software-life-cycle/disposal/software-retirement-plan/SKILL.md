---
name: software-retirement-plan
description: Forms and keeps the software retirement plan - how a product, a service, a version or a part of it is taken out of use, until when it is supported, what takes its place, who is told, what becomes of the data and the documents, and in which steps it is shut down -, such as a sunset plan or a decommissioning checklist, what it holds, its states, how it is checked, and an example. Use when software is to be shut down for good, withdrawn, archived or replaced for good; when it is asked what has to be done before a server, a service or a repository can go; when such a plan is reviewed, approved or called off. Not for deciding whether to retire it, moving it to a new platform, removing code inside a product that lives on, nor for the message to the users.
metadata:
  sdlc-refines: disposal
  sdlc-level: work-product
---

# Software retirement plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `disposal` for its work product, the software retirement plan - "the plan" below: how software is brought to its end without harm to those who relied on it; also called a disposal plan or a decommissioning plan.
It takes the form the project plans in, such as an issue with a checklist, a page or a document for the acquirer.
The disposal strategy may stand in the plan or apart from it.
The retirement request, the user notification, the installation plan of a new system and the maintenance strategy are other work products.
The terms and the tasks of `disposal` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `disposal` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan lets everyone who relies on the software leave it in time, and lets it go without leaving behind data, accesses or costs no one looks after.
It serves the outcomes constraints provided and elements disposed.
It is read by those who carry it out, by the operators, by the users and the acquirer, and by those who bring the replacement into use.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
An element recorded elsewhere, such as in the installation plan of the replacement, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what is retired, down to its version or its parts, and what is not; the version or the date of the plan, its state, and who decides on it |
| Reason | the reader does not know it | why it is retired, with the decision that opens the retirement |
| Users | always | who relies on it, other systems included, and how this was found out, or that no one does |
| Replacement | something takes its place | what, from when, how the users and their data get there, and how long both run |
| Dates | always | each that applies: when new use ends, when the support ends or shrinks, when it is shut down |
| Notification | always | who is told what, when and by which way, or that no one is |
| Data | it holds data | for each kind, whether it is moved, kept or destroyed, by which rule on its retention, and how |
| Archive | something is kept | what is kept of the software, its documents and its data, where, how long, who can reach it, and how one reads it later |
| Confidential content | what is kept holds something confidential | what it is, and whether it is removed or guarded |
| Steps | always | each step in its order, done or to be done, with who does it, what it needs, such as a tool, an access or an archive, and how one sees that it is done, the shutdown among them where the software runs |
| Means | the retirement needs something not at hand, such as a system, a storage place, people or a skill | each, with what it has to be fit for, who provides it and by when |
| Traces elsewhere | other places know of it or hold something it leaves | what is removed there, such as accesses, keys, entries in networks, jobs, licences, contracts, build artifacts and test environments |
| Way back | it may be needed again after the shutdown | how it is brought back, how long that takes, and until when it is possible |
| Conditions | a step may be taken only when something holds | what has to hold, such as no use for a time, and who decides where it does not |
| Risks | something can keep the retirement from its dates or do harm on the way | each, with what is done about it |
| Left over | something of its support goes on | what, who does it, and until when |
| Equipment | hardware or media go with it | what becomes of them and of the waste they leave, and how the data on them is destroyed |
| Further use | the software or a part of it is to serve on, such as in a changed form, at another place or with another owner | what is passed on, to whom, and in which state |
| End state | what remains can harm people, their data or the environment later, or a rule the records name asks for a certain state | the state each thing is brought to, by which rule, and what keeps harm from arising afterwards |
| Following | someone who does not carry out the steps has to know how far they are | when the state of the steps is looked at, by whom, and who is told |
| Cost | someone decides on it | what the retirement costs, and what is saved |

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
| Draft | is being formed, and nothing is shut down by it |
| Approved | is what the retirement is carried out by |
| Completed | has each step done, and is kept as a record |
| Dropped | was given up, and is kept with the reason |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or the retirement takes steps, such as a shutdown or a move of the users | a draft holding the elements known |
| Approve | the party that decides on the software; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, and those with a step in the plan informed |
| Revise | the party that decides on the software; the agent, who records the decision | a user, a date or a condition turns out otherwise, and the change passes the checks below and is presented for the decision | the change recorded with its reason and the decision, the earlier text retrievable, and those told whom the change concerns |
| Complete | the agent | the last step is done | the result of each step recorded, and what goes on afterwards passed to those who do it |
| Drop | the agent, on the decision that drops it | the software stays in use | the reason recorded, and those told who were told of the retirement |

## Work

Do the work on the plan by the tasks of `disposal`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Who still uses it | Where its use can be measured, such as by its log, find out from that who uses it, not only from who is known |
| Switched off before deleted | Where someone may still rely on it, put a time in which it is switched off but can be brought back before the first step that cannot be undone |
| Undone or not | Mark each step that cannot be undone |
| Archive read | Have the plan include reading something back from the archive before the original is destroyed |
| Quiet users | You should plan a short switching off, announced before, to find those who did not answer |
| Extent | You should give the plan the extent the retirement needs, such as a few lines for a tool of a small team |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| No one forgotten | Check that each user and each system found has a way to go or is to be told that there is none |
| Data accounted for | Check that each kind of data has its fate, and that none is destroyed before its retention ends or before its copy was read |
| Order | Check that nothing is removed that a later step or the way back still needs |
| Dates agree | Check the dates against the agreements, the support promised and the replacement |

## Relations

| Work product | Relation to the plan |
|---|---|
| the retirement request | opens the retirement, and names what and why |
| the disposal strategy | sets the approach of the plan, where it stands apart |
| the maintenance strategy; the product release information | tell the end of support, which the plan has to agree with |
| the user notification | tells the users of the retirement |
| the installation plan | brings the replacement into use |
| the disposal record | records what was done with each thing, what shows it, and what is left |
| the acceptance record | records that the retirement was accepted |

## Example

Where you form the plan or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
