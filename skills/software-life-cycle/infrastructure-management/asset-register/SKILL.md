---
name: asset-register
description: Forms and keeps the asset register - which devices, programs, licences, accounts and services a project or an organization has, each with its number, maker, model or version, date and cost of purchase, holder, place and state -, the hardware register, the software or licence register and the inventory list included, what it holds, its states, how it is checked, and an example. Use when it is asked what we own or pay for, who has a notebook or where a device is, how many licences there are and who uses them, or when one ends; when something bought, lent out, returned, lost, sold or thrown away is to be entered; when an inventory is taken; when an unused subscription is looked for. Not for how the tools work together, for what is serviced and when, for the documents of a project, for the versions a product is built from, for the libraries inside a product, nor for how suppliers are judged.
metadata:
  sdlc-refines: infrastructure-management
  sdlc-level: work-product
---

# Asset register

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `infrastructure-management` for its work product, the asset register - "the register" below: what the project or the organization has and answers for.
It takes the form the project defines, such as a table, a sheet, a file in a repository or an inventory tool.
The register of the hardware and the register of the software are parts of it, and may stand in different places.
The infrastructure description, the infrastructure servicing record, the information item register, the configuration status report and the asset management plan are other work products.
The terms and the tasks of `infrastructure-management` apply to it; the rules below add what concerns the register itself.

## Before the work

1. Where the rules of `infrastructure-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The register tells what there is, where it is and who has it, so that nothing is bought twice, paid for unused, or kept by someone who has left.
It serves the outcomes elements specified and elements implemented.
It is read by whoever buys something, whoever hands things out and takes them back, those who guard the infrastructure, and those who keep the accounts.

## Content

Hold in the register each element below whose condition holds, complete as its last column states.
The elements down to Gone concern a single entry, the others the register as a whole.
For a small project, a table with a line for each thing is enough.
Enter only what someone would miss, has to give back or has to pay for, and say where the line is drawn.
What another tool holds, such as the list of the users of a service, needs only a reference.
Answer a question on what there is from the register, with the day it was last compared.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identifier | always | a number or a name no other entry carries, for a device the one written on it |
| What it is | always | its name, and its kind, such as a device, a program, a licence, an account or something kept for reuse; for a program also its type, such as a tool, an application or a driver |
| Maker and model | the entry is a device | its maker, its model with the details that tell it from others, and the serial number the maker gave it |
| Version | the entry is a program, and it matters which version is had | the version, or where it is seen |
| Make-up | it consists of parts that are changed by themselves, or comes with something | the parts or the fittings, or the reference to where they are listed |
| Right to use | the use is bound to a licence or a subscription | its kind, its number or where that lies, how many may use it and for whom it is meant, how many do, and until when |
| Medium and papers | it came with a medium or with documents one needs again | which, how many of each, and where they lie |
| Obtained | the entry is a device, or something bought for good | when and at what price, and from whom where one may have to turn to them; or that it was given or lent, and by whom |
| Cost to keep | it costs something each month or year | how much, when the next payment is due, and the last day to end it |
| Warranty | the maker or the seller answers for faults for a time | until when, and whom to call |
| Holder | always | who has it or uses it, and who decides on it where that is someone else |
| Place | it is a thing, or runs on one | where it stands, lies or runs |
| State | always | one of the states below, since when where that is not the day it was obtained, and what is left to do |
| Calibration | the device measures something others rely on | whether it has to be calibrated, and if so, when it was, by whom, and until when that holds |
| Data on it | the thing can hold data or keys that are not for everyone | that it does, and how they are made unreadable before it leaves |
| Gone | it is no longer had | when, how and to whom it went, what became of the data and the keys on it, and what proves it |
| Identification | always | whose things the register covers and which it leaves out, who keeps it, its order, and the date it stands for |
| Last comparison | always | when and by whom the register was last held against what is there, what differed, and when it is done next |

## States

The states are those of an entry.
The register itself is kept as long as there is something in it.

```mermaid
stateDiagram-v2
    [*] --> Ordered: Announce
    [*] --> InStore: Enter
    [*] --> InUse: Enter
    Ordered --> InStore: Enter
    Ordered --> InUse: Enter
    Ordered --> Gone: Call off
    InStore --> InUse: Hand out
    InUse --> InStore: Take back
    InUse --> InUse: Change
    InStore --> InStore: Change
    InUse --> Missing: Miss
    InStore --> Missing: Miss
    Missing --> InStore: Find
    Missing --> InUse: Find
    Missing --> Gone: Write off
    InUse --> Gone: Let go
    InStore --> Gone: Let go
    Gone --> [*]
    InStore: In store
    InUse: In use
```

| State | The entry |
|---|---|
| Ordered | is for something that was ordered or promised and has not come |
| In store | is for something that is there and that nobody uses |
| In use | is for something that has a holder or runs, one in repair or lent out included, with where it is |
| Missing | is for something that should be there and that nobody can find |
| Gone | is for something that is no longer had, and is kept as long as someone may ask for it |

## Transitions

Move an entry between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Announce | whoever orders it | something is ordered, and someone counts on it | what it is, for whom, and when it is due |
| Enter | whoever receives it, or the agent on their word | something was bought, given, lent to the project or opened, such as an account, or is found that no entry names | the elements entered, the number written on a device, and the one who is to have it told |
| Hand out | whoever keeps the register | someone needs what lies in store | the new holder entered with the day, and what they have to do with it told to them |
| Take back | whoever keeps the register | someone gives it back, leaves or changes to other work, or a licence is no longer used | the thing seen, the accesses on it taken away, and the place entered |
| Change | whoever changes it; the agent, who enters it | it moves, changes hands without coming back, is repaired, gets another version or other parts, or a right is renewed | the entry changed with the day |
| Miss | whoever finds it | it is not where the register says, and its holder does not know where it is, or cannot be reached | what it holds or opens judged, the accesses locked the same day, and those who guard the infrastructure told |
| Find | whoever finds it | what was missing turns up | the entry as it was or with its new holder, and the thing looked at before it is used again |
| Write off | whoever answers for the infrastructure | the search is given up | the reason recorded, whoever keeps the accounts told, and an insurer or the police where they have to know |
| Let go | whoever decides on it | it is sold, given away, given back, thrown away or ended, or its right to be used runs out | the data on it gone, a payment for it ended, its accounts closed, and how it went entered with what proves it |
| Call off | whoever ordered it | it does not come, or is no longer wanted | the reason recorded, and whoever waits for it told |

## Work

Do the work on the register by the tasks of `infrastructure-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Where the line is | Set from which price or for which kinds of things an entry is made, whatever holds data or opens an access always among them |
| Same day | Enter what comes, moves or goes on the same day |
| A person as holder | Name a person as the holder, and for a thing everyone uses, the one who looks after it |
| No key inside | Say where the key of a licence or the password of an account lies, and never write it into the register |
| Before the last day | See to it that whoever decides hears of a right that ends, or renews itself, before the last day to end it |
| Fewer than allowed | Count those who really use a licence, not those who once got it |
| Someone leaves | Go through the register by the name of whoever leaves, and take back or hand on each entry |
| No silent repair | Where the register and what is there differ, find out why before you make the entry fit |

## Checks

Check the register by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in each entry and in the register, complete as Content states |
| From the list to the thing | Go to some things named in the register, and check that they are there, with their number |
| From the thing to the list | Look into the rooms, the bills and the lists of users of the services for something no entry names |
| Holders there | Check that each holder still works with the project and still has the thing |
| Rights kept | Check that no licence is used by more than it allows, or beyond its end |
| Nothing paid unused | Look for each thing that costs something and that nobody uses |
| Followed up | Check that each entry Ordered or Missing has a next step with a day |

## Relations

| Work product | Relation to the register |
|---|---|
| the infrastructure description | says how the elements work together and how they are used |
| the infrastructure servicing record | holds what is done to a device and when, a calibration included |
| the information item register | lists the documents and the records |
| the asset management plan | says how what is kept for reuse is described, offered and kept; the asset specification describes a single one |
| the configuration record; the configuration status report | tell the versions of the items a product is made from |
| the preferred suppliers register | says whom one buys from; the register says what was bought |
| the service catalog | lists what is offered to customers |
| the acceptance record | shows that what was obtained was accepted |
| the personnel record | names what a person was given, by the number in the register |
| the disposal record | shows how something was taken out of use, and what became of its data |
| the information security plan | says how things and accounts are guarded |

## Example

Where you form the register and the project sets no form of its own, read `references/example.md` and follow its form.
