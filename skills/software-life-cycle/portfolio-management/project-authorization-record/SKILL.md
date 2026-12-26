---
name: project-authorization-record
description: Forms and keeps the project authorization record - that a project may begin, for how long and up to which point, who leads it and what they may decide, what it is to bring, with which people and how much money, and what has to be reported -, also called a project charter, mandate or kick-off sheet, what it holds, its states, how it is checked, and an example. Use when a project, a pilot or a new repository is given the go-ahead; when someone is made its lead; when it is asked who started a project, whether it may go on or spend more, or what its lead may decide; when work has begun without anyone's word; when a project gets another lead, more money or less scope. Not for tasks, dates and estimates, for which project is worth it, for asking for people or money, for hours lent by another team, for a contract with a customer, for why a design was chosen, nor for the approval of a release.
metadata:
  sdlc-refines: portfolio-management
  sdlc-level: work-product
---

# Project authorization record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `portfolio-management` for its work product, the project authorization record - "the authorization" below: the word by which the organization lets a project begin, and what it gives it.
It takes the form the organization defines, such as a page signed by the one who decides, a chapter at the top of the project plan, or a comment with a yes on an issue.
The portfolio record, the project plan, the commitment record and the contract are other work products.
The terms and the tasks of `portfolio-management` apply to it; the rules below add what concerns the authorization itself.

## Before the work

1. Where the rules of `portfolio-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The authorization lets whoever leads a project act without asking for each step, and tells them and everyone else where that ends.
It serves the outcomes opportunities qualified, projects defined, resources allocated and authority defined.
It is read by the one who leads the project, those who work in it, those who give people or money to it, and whoever has to tell whether it may go on.

## Content

Hold in the authorization each element below whose condition holds, complete as its last column states.
For a small project of a single person, a few lines on what is to come out, how much it may take and who said yes are enough.
What stands in a plan, a contract or an assessment already agreed needs only a reference.
Answer a question on what a project may do from the authorization in force, its changes included.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the name of the project, the organization that answers for it, its version or its date, and its state |
| Reason | always | which need or which goal of the organization it serves, with the reference to where it was chosen |
| Description | always | what the project is, and what will be different when it has succeeded |
| Scope | always | what belongs to it, and what someone could expect of it and does not |
| Results | always | what is to come out or to be handed over, to whom, and by what one tells that it is reached |
| Requirements to meet | those the project is for have stated what they need | which of these it is to meet, or where they stand |
| Period | always | from when it holds, and until when or up to which event |
| Lead | always | who leads it, and what that person answers for |
| Authority | always | what the lead may decide alone, such as on money, people, content and dates, and what is left to whom |
| Team | others than the lead work in it | the roles it needs, with what each answers for and may decide, who takes them, and which are still open |
| Means | always | how much money and how many days, from where, what else it gets, and what gives way for it, or that it gets none |
| Limits | something binds the project from outside | each, such as a day, a contract, a law, a system it has to fit or something it must not touch |
| Dependencies | it needs another project or another project needs it | which, for what and by when |
| Risks taken | it was started with a risk known | which, and what is to be done when it comes true |
| Reporting | someone else than the lead wants to know how it stands | what is told, to whom, and when, also at once |
| Milestones | the project is not over within a few weeks | each with its day or its event, what has to be there by then, and who decides what follows |
| Authorized | always | what is allowed now, such as to plan, or to carry out a plan named by its version, up to which point, and what needs a further authorization |
| Authorized by | always | who gave the word, when and where, and that they may give it |
| Changes | it was changed after it began | each with its day, its reason and who decided it |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> InForce: Enter afterwards
    Draft --> Draft: Ask again
    Draft --> InForce: Authorize
    Draft --> Refused: Refuse
    Draft --> Refused: Withdraw
    Refused --> Draft: Take up again
    InForce --> InForce: Extend
    InForce --> InForce: Change
    InForce --> Suspended: Suspend
    InForce --> Lapsed: Lapse
    Suspended --> InForce: Resume
    Suspended --> Ended: End
    Lapsed --> InForce: Extend
    Lapsed --> Ended: End
    InForce --> Ended: End
    Ended --> [*]
    Refused --> [*]
    InForce: In force
```

| State | The authorization |
|---|---|
| Draft | is written and not decided on, and nothing is spent or promised by it but what it takes to write it |
| In force | is what the project works by, up to the point it names |
| Refused | was not given, and is kept with the reason |
| Suspended | rests by a decision; what is needed to keep the results safe goes on, and nothing else |
| Lapsed | has run out by its day, its event or its money while the project is not finished, and no new work is begun by it |
| Ended | gives no authority any more, and is kept as long as someone may ask by what right the project acted |

## Transitions

Move the authorization between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent, for whoever proposes the project or is to lead it | a project was chosen, or someone is asked to begin with something that takes more than their own time | a draft with what is known, what is open marked, and the lead asked whether they take it on |
| Ask again | the agent | no answer has come by the day the work would have to begin | the one who decides told what the waiting costs, or the day of the project moved |
| Authorize | whoever may start projects; the agent, who records it | the draft passes the checks below, the one who is to lead it and those who give people or money have agreed, and it is presented for the decision | the decision recorded, the lead, the team and those who give something told, and the project entered as under way where the projects are listed |
| Refuse | whoever may start projects; the agent, who records it | the project is not wanted, or not now | the reason and what would change it recorded, and those who counted on it told |
| Withdraw | whoever proposed the project; the agent, who records it | it is no longer wanted by those who asked for it | the reason recorded, and what was held free for it given back |
| Take up again | the agent, for whoever proposes it | what stood against it has changed | a draft that says what is different now |
| Enter afterwards | whoever may start projects; the agent, who records it | work is found under way that nobody has authorized, and it is to go on | what was done and spent so far written down, and the authorization given from that day on; until then the work rests or goes on by the word of someone who may give it |
| Extend | whoever authorized it; the agent, who records it | the point it names is reached or near, and the project is still worth it | the next point, the means for it and the day recorded, and the team told |
| Change | whoever authorized it; the agent, who records it | the lead, the means, the scope, the period or a condition changes, or the lead leaves | the change with its reason and its day, those who plan by it told, and the plan brought in line |
| Suspend | whoever authorized it; the agent, who records it | something else needs its people, or it is doubtful whether it is to go on | until when or until what it rests, what is kept safe meanwhile, and who tells those who wait for its results |
| Resume | whoever authorized it; the agent, who records it | the reason for the pause is gone | what still holds of means, period and people, and what changes |
| Lapse | the agent | the day, the event or the money it goes to is reached without a new word | the lead and the one who authorized it told, with what is unfinished and what it takes |
| End | whoever authorized it; the agent, who records it | the results are accepted, the project is stopped, or it rested or lapsed and is not taken up again | the day recorded, what is left of the means given back, the rights given for it taken away, and the lead released |

## Work

Do the work on the authorization by the tasks of `portfolio-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Name a person | Name a single person as the lead, and have their yes before the word is given |
| Enough to act | Give the lead the authority that fits what they answer for |
| A figure for the money | Say up to how much the lead may order alone, and to whom they turn above that |
| Results, not tasks | Say what is to be reached, and leave the way to it to the plan |
| Part by part | You should authorize a project whose outcome is uncertain up to the point where one knows more, and not as a whole |
| What gives way | Say what those who work in it leave undone for that time |
| Not beyond the word | Begin nothing that goes beyond what is authorized, and ask as soon as you see that it will be needed |
| Conditions with a check | Give each condition a day and someone who says whether it is met |
| Whoever comes after | Where the one who authorized the project is gone, take the word of whoever may start projects now |
| Silence is no yes | Do not take a missing answer for an authorization |

## Checks

Check the authorization by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the authorization, complete as Content states |
| May they | Check that the one who gave the word may do so for this much money and these people |
| Can be led by it | Go through a few things that are likely to come up, such as an order, someone ill or a wish for more, and check that the lead can tell whether they may decide |
| Agreed by those who give | Check that each one whose time or money it names has said yes |
| End to be seen | Check that one can tell when the project has reached what it is for |
| Adds up | Check that the means cover the results, by the plan or by an estimate |
| Agrees | Check it against the portfolio record, the project plan and the contract |
| Still covered | For a project under way, check that what it does now lies within the period, the scope and the money |

## Relations

| Work product | Relation to the authorization |
|---|---|
| the portfolio record | holds why the project was chosen, its place among the others, and the decisions on it |
| the organization strategy | gives the goal the project serves |
| the project plan | says how, by whom and by when the results are reached, within what the authorization gives |
| the commitment record | holds what a person or another team has promised to the project |
| the resource request | asks for more than the authorization gives |
| the contract | binds the project towards a customer or a supplier |
| the decision record | holds a decision taken within the project, such as on its design |
| the stakeholder requirements | are what the project is to meet |
| the organizational structure description | says who may start projects, and what a role may do beyond this project |
| the human resource management plan | finds people for the roles still open |
| the progress report | is what the reporting asks for |
| the communication record | shows that the lead was told of the authorization and its changes |

## Example

Where you form the authorization and the project sets no form of its own, read `references/example.md` and follow its form.
