---
name: information-item-register
description: Forms and keeps the information item register - the list of the documents a project has, each with its version, its state, when it was reviewed and approved, where it is, who may read it and who has received a copy -, such as a document register, a master document list, a list of deliverables with their approvals, or a distribution list, what it holds, its states, how it is checked, and an example. Use when someone asks which version of a document is in force, who approved it, when it was last looked through or where it lies; when the documents of a project are listed or looked through; when it is to be told who holds a copy and who has to get the new version; when a document is archived or withdrawn. Not for writing a document, for deciding which documents a project keeps and how, for the versions of code and builds, nor for a note of what was said to someone.
metadata:
  sdlc-refines: information-management
  sdlc-level: work-product
---

# Information item register

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `information-management` for its work product, the information item register - "the register" below: the state of each document and other information item a project keeps, and who has received it.
It takes the form the project keeps such lists in, such as a table, a view of a document store, or a page a tool makes from the documents.
The distribution register, the list of work products and the archive list are parts of it, and may stand apart from it.
The information management plan, the configuration status report and the communication record are other work products.
The terms and the tasks of `information-management` apply to it; the rules below add what concerns the register itself.

## Before the work

1. Where the rules of `information-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The register lets anyone tell in a moment which version of a document counts, and who works by an older one.
It serves the outcomes status recorded and information available.
It is read by those who use a document, by those who keep one, by whoever has to bring out a change, and by an auditor.

## Content

Hold in the register each element below whose condition holds, complete as its last column states.
Identification concerns the register as a whole, and every other element each item in it.
What the place of an item shows by itself, such as the history of a repository, needs no entry of its own; the register then says where it is seen.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | which items the register covers and which not, who keeps it or which tool makes it, and as of when it holds |
| Name | always | the name of the item, and the identifier where the project gives one |
| Kind | the items are treated by kind | which kind, such as a plan, a record or a manual |
| Version | always | the version in force and the day since when, what it changed, and a version waiting for its approval |
| State | always | which of the states below the item is in |
| Kept true by | always | the person or the role that sees that it holds |
| Reviewed | always | when someone last looked whether it still holds, and when or on which occasion the next look is due |
| Approval | the item needs one | who approved the version in force, when, and where that is seen |
| Place | always | where the version in force is found, and where the earlier ones are |
| Who may read it | always | the class of the item where the project has classes, or who may read it |
| Receivers | copies of the item are out of reach of its place, such as on paper or with a customer | each receiver, with the address or the place, the medium, the version they have, and since when |
| Taken out | the item is archived or removed | when, by whose decision, what replaces it, and, for an archived one, where it is and how long it is kept |

## States

The states are those of an item. The register itself is kept as long as the project has items.

```mermaid
stateDiagram-v2
    [*] --> Planned: Enter
    [*] --> InForce: Enter
    Planned --> InForce: Bring in
    Planned --> Removed: Take out
    InForce --> InForce: Update
    InForce --> InForce: Hand out
    InForce --> InDoubt: Question
    InDoubt --> InForce: Settle
    InForce --> Archived: Take out
    InForce --> Removed: Take out
    InDoubt --> Archived: Take out
    InDoubt --> Removed: Take out
    Archived --> Removed: Take out
    Removed --> [*]
    InForce: In force
    InDoubt: In doubt
```

| State | The item |
|---|---|
| Planned | is to be written, or has no approved version yet, and nobody works by it |
| In force | is what those concerned go by |
| In doubt | may no longer hold, and whoever opens it is told so |
| Archived | is no longer in force, and is kept so that it can be read |
| Removed | is no longer kept; its entry stays as long as someone may ask for it |

## Transitions

Move an item between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Enter | the agent | the information management plan or an agreement calls for an item, or one is found that nobody has listed | the item with each element known on that day |
| Bring in | the agent | the first version of the item is approved, or is put in its place where it needs no approval | the version, its day, its approval and its place |
| Update | the agent, or the tool that makes the register | a new version comes into force, a review was held, or the keeper or the place changes | the entry right on the same day, and those who hold a copy of the earlier version named to whoever hands out the new one |
| Hand out | whoever gives out the copy; the agent, who records it | a receiver gets a copy, or gives back or destroys one | the receiver with the version, the medium and the day, or the receiver taken off |
| Question | the agent | a review is overdue, or something shows that the item no longer holds | the reason in the entry, a mark at the item itself, and its keeper told |
| Settle | whoever keeps the item true | the item was looked at, and corrected where it was wrong | the day of the look, and the mark taken away |
| Take out | the agent, on the decision of the one the information management plan names | the item is no longer needed, or the time it has to be kept is over | the day, the decision and what replaces the item, those who hold a copy told, and no link left that leads nowhere |

## Work

Do the work on the register by the tasks of `information-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Made, not typed | Let a tool make the register from the items wherever it can, and keep by hand only what no item shows |
| The item counts | Where the register and the item differ, find out which is right and correct the other one at once |
| Look, do not assume | Enter a review only when someone has compared the item with what it describes |
| Copies out there | Note each copy that does not change by itself, such as a printed one, before the next version comes |
| In doubt is a state | Mark an item nobody can vouch for, and do not leave it in force until someone has time |
| Nothing that betrays | Leave out of the register a name or a place that those who read it may not know |
| Unread ones | You should propose to take out an item nobody reads and nothing asks for |
| Small project | You should keep no register where the place of the items shows all of this, and say in the information management plan where it is seen |

## Checks

Check the register by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands for each item, complete as Content states |
| Against the place | Compare the versions, the days and the places with the items themselves |
| All of them | Look through the places of the project for an item the register does not have, and in the register for one that is gone |
| The copies | Check that each receiver has the version in force, or is named as still to get it |
| Nothing overdue | Check that no review is past its day without a mark |
| Approved | Check that the approval of each item that needs one can be opened, and is that of the version in force |

## Relations

| Work product | Relation to the register |
|---|---|
| the information management plan | says which items there are, for whom, and how they are approved, reviewed and kept; the register tells how each stands |
| the configuration status report | tells the state of the items under configuration management, code and builds among them |
| the configuration record | holds the versions, the baselines and the changes of the items under configuration management, a document among them where it is controlled |
| the asset register | lists the devices, the programs and the licences |
| the communication record | shows that a receiver was told of a new version |
| the user documentation | is among the items, with those who hold a copy |
| the information security plan | sets the classes, and who may read what |
| the contract | names the documents the acquirer is owed |

## Example

Where you form the register or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
