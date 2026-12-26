---
name: organizational-structure-description
description: Forms and keeps the organizational structure description - which units, teams and roles an organization or a project has, who leads whom, what each role answers for and may decide, and how they work together -, such as an organization chart, a who does what page, a responsibility matrix, a team charter, a governance page or a list of maintainers with their areas, what it holds, its states, how it is checked, and an example. Use when a team or a role is set up, split, merged or given up, or a role gets another holder; when it is asked who leads, who answers for a part, whom to turn to or who stands in; when duties overlap or nobody has one. Not for the steps of a process, for which people are still missing, for the data of a single person, for access rights, nor for the structure of the software.
metadata:
  sdlc-refines: human-resource-management
  sdlc-level: work-product
---

# Organizational structure description

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `human-resource-management` for its work product, the organizational structure description - "the description" below: how the people of an organization or a project are put together, and which role answers for what.
It takes the form the project keeps such things in, such as a page in the handbook, a section of the rules for contributors or a chart with a table.
The human resource management plan, the personnel record, the project plan and the process description are other work products.
The terms and the tasks of `human-resource-management` apply to it; the rules below add what concerns the description itself.

## Before the work

1. Where the rules of `human-resource-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The description lets anyone find the one who decides or helps without asking around, and lets everyone know what is theirs.
It serves the outcomes people provided and workforce sustained.
It is read by everyone who works in the organization, by those who join, by partners as far as it concerns them, and by the project planning process.

## Content

Hold in the description each element below whose condition holds, complete as its last column states.
For a small project, a table of the roles is enough.
Where only a part is asked for, such as the charter of a team, hold the elements that part needs.
An element recorded elsewhere, such as in the project plan, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | which organization or project it describes, from when it holds, its version or its date, its state, who decides on it, and what changed since the version before |
| Units | there is more than a single team | each unit and team, what it is there for, and to which it belongs; a chart where words do not show it at once |
| Who leads whom | always | for each person or team who leads it, and to whom it reports; or that nobody leads and how it is decided |
| Roles | always | each role, with what it answers for |
| Authority | always | what each role may decide, spend, approve or stop without asking |
| Holders | always | who holds each role; a role nobody holds is marked, with who acts until then |
| Standing in | the absence of a holder stops something | who acts in their place, and for what |
| Shared decisions | a decision concerns several roles or units | who decides, who is asked before and who is told after, and what is done where they do not agree |
| Kept apart | the same person is not to do two things, such as to make and to approve | which |
| Make-up of the teams | there are teams | for each team who belongs to it, and which skills it has to have |
| Rules of the teams | there are teams | the rules each team works by, or where they stand |
| Working together | several teams depend on each other | what each gets from the other, how they share what they know, how they talk and how often |
| Groups across | people of several units work on something together | each group, its task, its members, what it may decide, and how long it exists |
| Backing | a project depends on support of those who lead the organization | who backs it, and what they have promised |
| Parties outside | someone outside has a part in the work | who speaks with whom, and on what |
| Reasons | the structure is new or was changed | why it is so, and what else was weighed |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Change a holder
    InForce --> InForce: Restructure
    Draft --> Dropped: Drop
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The description |
|---|---|
| Draft | is being formed; the duties stay where they are |
| In force | is what people turn to, decide and stand in by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | describes something that no longer exists, and is kept as a record of who answered for what |

## Transitions

Move the description between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the description is asked for, or it is not clear who decides or answers for something | a draft of how it is today, and, where a change is wanted, of how it is to be |
| Put in force | the party that leads the organization or the project; the agent, who records the decision | the draft passes the checks below, everyone named has agreed to their role, and it is presented for the decision | the decision recorded with the date from which it holds, everyone concerned told, and what repeats it changed with it, such as approval rules, contact lists and duty rosters |
| Change a holder | whoever may give the role; the agent, who records it | someone takes or gives up a role | the new holder or the gap entered with its date, the open matters handed over, what repeats it changed with it, and those who turn to the role told |
| Restructure | the party that leads the organization or the project; the agent, who records the decision | a change of units, roles or authority passes the checks below and is presented for the decision, such as where work waits between teams | the change recorded with its reason, the earlier version retrievable, each duty of a unit or role given up passed on, everyone whose duties change told before the others, and what repeats it changed with it |
| Drop | the agent, on the decision that drops it | the change is no longer wanted | the reason recorded, and those told who knew of the draft |
| End | the agent, on the decision that ends it | the organization or the project ends or becomes part of another | the end recorded with its date, and each duty that lives on passed to someone who has agreed |

## Work

Do the work on the description by the tasks of `human-resource-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| As it is | Write down who decides today, by the last decisions and not by the titles, and name where this differs from what is meant |
| From questions | You should begin with the questions people really ask, such as who may approve a release or whom to call at night |
| Role before person | Describe the role first and enter its holder after, so that the description holds when the person changes |
| A single one answers | Let a single role answer for each duty; where several do the work, name the one who answers |
| Work without waiting | You should cut teams so that each can finish its work without waiting for another |
| Several roles | Where a person holds several roles, enter each by itself |
| No more than this | Enter of a person the name, the role and how to reach them at work, and leave out pay, grade, evaluation, home and reasons for absence |
| Public page | Where the description is open to the public, name a person there only with their agreement |
| Once | Refer to a place that already says who does something, such as a duty roster, and do not repeat it |

## Checks

Check the description by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the description, complete as Content states |
| No gap | Check that each product, service and duty the organization has leads to a role, and each role to a holder or a mark that there is none |
| No overlap | Check that no duty is answered for by two roles |
| Duty and power | Check that each role may decide what it needs for what it answers for |
| Stand-in | Check that no one stands in for a role they would then have to check |
| Answers questions | Take some questions a newcomer would ask, and check that the description answers each |
| True | Check the description against the last decisions and against the places that repeat it, such as the approval rules of the repository |
| Agrees with the others | Check it against the plans that name duties, such as the project plan and the quality plan |

## Relations

| Work product | Relation to the description |
|---|---|
| the human resource management plan | says which roles are to be filled and how, and by which principles teams are put together |
| the personnel record | holds the assignments of a single person, with their time and their terms |
| the project plan | says who does which task of a project, and refers to the description for the duties that last |
| the process description; the life cycle policy and procedure | say in which step which role acts |
| the decision making strategy | says which kind of question goes to which role, and how it is answered |
| the communication record | holds what teams agreed on how they work together, which the description sums up or refers to |
| the information security plan | says who may reach what |
| the architecture description | shows the structure of the system, which the cut of the teams often follows |
| the personnel evaluation record | takes the expectations of a role from what the role answers for |

## Example

Where you form the description or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
