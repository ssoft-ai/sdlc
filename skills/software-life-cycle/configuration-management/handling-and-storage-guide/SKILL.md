---
name: handling-and-storage-guide
description: Forms and keeps the handling and storage guide - where and how the things a project has to keep are stored, protected, copied, checked, fetched back, packed and carried, from code, documents, builds and backups to devices and media -, such as a page on where our master copies and backups are and how one gets something back, an archive or media handling procedure or the instructions for packing a device, what it holds, its states, how it is checked, and an example. Use when it is settled or asked where backups, old builds, archives or media are kept, for how long and who can reach them, how a file or a lost repository is brought back, or how a device is stored, packed or carried; when it is outdated, as a store changed or a copy was moved or found unreadable. Not for setting up a backup, for bringing a whole service back after a disaster, for the everyday steps of running a service, for how a release reaches its customers, for the proof that a restore was tried, nor for which items are under version control.
metadata:
  sdlc-refines: configuration-management
  sdlc-level: work-product
---

# Handling and storage guide

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `configuration-management` for its work product, the handling and storage guide - "the guide" below: the instructions by which what has to be kept is stored, protected, handled and found again.
It takes the form the project defines, such as a page beside the runbook, a section of the configuration management plan or a sheet in the box of a device.
The parts of it may stand in different places, such as one for data and one for devices, with a page that names them.
The configuration management plan, which says what is kept under control and by which rules, the recovery plan, which says how a whole service comes back after a disaster, and the product operation guide are other work products.
The terms and the tasks of `configuration-management` apply to it; the rules below add what concerns the guide itself.

## Before the work

1. Where the rules of `configuration-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The guide sees to it that what is needed later is there, unchanged and usable, and that someone who did not put it there can fetch it.
It serves the outcomes items managed and releases approved.
It is read by those who store, copy, send and fetch, by those who release a product, and by whoever stands there when something is lost.

## Content

Hold in the guide each element below whose condition holds, complete as its last column states.
In the answer to a question where something is or how to get it back, give the place, the steps and how one sees that it is the right version.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what the guide covers, its version or date with its state, who keeps it, and who decides on it |
| What is kept | always | each kind of item with its place and its time, such as code, documents, builds, data, media and devices; and what a reader would look for and is not kept |
| Master copies | a product is copied or delivered from one | which copy of the code, the builds and the documents is the one all others are made from, who may change it, how a copy is made from it, and how one sees that a copy is like it |
| Putting in | something is stored by hand | the steps, the name it gets, and what is written down of it |
| Surroundings | the store or the item is sensitive to them | what the place has to be like, such as its temperature, its dryness, its power or its distance from the original |
| Protection of the media | items lie on media | how the media are protected from wear, damage, loss and overwriting, and when they are replaced |
| Access | always | who may read, who may change or take away, and how one gets the access |
| Backup | what is kept changes or could be lost | what is copied, when, where to, how long a copy is kept, and how a failure is noticed |
| Getting it back | always | for each kind of item the steps to fetch it or to restore it, how long that takes, and how one sees that it is right |
| Disaster | the loss of the whole store is possible | what is still there then, and where; and the reference to the plan by which the whole comes back, where there is one |
| Safety and security | an item can endanger people or secrets when it is lost, mixed up or damaged | which it is, and what is done for it beyond the rest, such as two people, a safe or a seal |
| Checks | always | what is looked at in the stores, how often, by whom, where the result is written, and what is done when something is missing or cannot be read |
| Handling | an item can be harmed when it is moved or used | how it is carried, set down, connected and cleaned, and what may not be done with it |
| Packing and sending | an item is sent or carried away | the packing material, how it is packed and marked, by which way it goes, and what the receiver does first |
| Readable later | something is kept longer than its format or its tool will last | with what it is read, and what is done before that is gone |
| End | the time of an item runs out | how it is deleted or destroyed, by whom, and what is asked before |
| Persons | always | who does the regular work, and whom to ask or call when something is missing |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Revise
    InForce --> Ended: End
    Draft --> Dropped: Drop
    Ended --> [*]
    Dropped --> [*]
    InForce: In force
```

| State | The guide |
|---|---|
| Draft | is being written, and nothing is moved or deleted by it |
| In force | is what everyone stores, fetches and sends by |
| Ended | covers nothing any more, as what it covered was passed on or destroyed, and is kept as long as somebody may ask what became of it |
| Dropped | was given up before it came into force, with the reason |

## Transitions

Move a guide between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | something has to be kept or sent and nothing says how, or somebody asks where it is | a draft holding the elements known, with what nobody could answer marked as open |
| Put in force | the party that answers for the items; the agent, who records it | the draft passes the checks below, and each way of getting something back has been tried once | the decision with its date, and the guide where those who need it can reach it, also when the stores cannot be reached |
| Revise | the agent, for a correction; the party that answers for the items, for what is kept, where, how long and who may reach it | a store, a tool or a rule changes, a check or a restore fails, or somebody could not find something by the guide | the change with its reason, those told who work by the guide, and what lies in the stores already brought in line or left on purpose |
| End | the party that answers for the items; the agent, who records it | nothing is kept by the guide any more | it noted what became of the items, and where |
| Drop | the party that answers for the items; the agent, who records it | the items are not kept after all, or another guide covers them | the reason recorded |

## Work

Do the work on the guide by the tasks of `configuration-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the need | Settle first what has to be got back, how quickly and for how long, and choose the store by that |
| Not beside the original | Keep a copy where what destroys the original does not reach it, and where whoever can delete the original cannot delete the copy by the same act |
| Tried, not believed | Try each way of getting something back before you write that it works, and give the day it was last tried |
| Delete last | Before anything is deleted or moved, see that what remains can be read, and that its time is over |
| Reachable when needed | Keep the guide itself, and what is needed to get in, where one reaches them when the store is gone |
| Where, not what | Name the place of a password or a key, and never the password or the key |
| One master | Have a single master of each item, and mark every other as a copy |
| A store in use | Where a rule changes, say what happens with what is stored by the former rule |
| As short as the work | You should write a step as the command or the movement of the hand it is, and leave the reasons beside it short |

## Checks

Check the guide by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the guide, complete as Content states |
| Everything has a place | Check that each kind of item the project has to keep, by its plan and its agreements, stands in the guide |
| Found by a stranger | Check that someone who did not store an item can fetch it by the guide |
| As it is | Check the places, the times and the accesses in the guide against the stores as they are |
| Kept long enough | Check that no item is deleted before the time its agreements and its uses ask for |
| Lost together | Check that no single event takes an item and all its copies, or that this is known and accepted |

## Relations

| Work product | Relation to the guide |
|---|---|
| the configuration management plan | says which items are under control and by which rules, and refers to the guide for where they lie |
| the recovery plan | brings a whole service back after a disaster; the guide says where the copies are |
| the product operation guide | holds the everyday steps, such as a backup by hand; the guide refers to it where they stand there |
| the information security plan | says how information is protected in all its places; the guide does what it asks for in the stores |
| the information management plan | says which information is kept, for how long and for whom |
| the quality record | is the proof that a check or a restore took place |
| the configuration record | holds what was stored, moved or sent, and when |
| the delivery record | records that something was handed over; the guide says how it is packed and sent |
| the disposal record | records what was destroyed at the end of its time where a product is retired |

## Example

Where you form the guide and the project sets no form of its own, read `references/example.md` and follow its form.
