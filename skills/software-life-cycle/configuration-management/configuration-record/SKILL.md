---
name: configuration-record
description: Forms and keeps the configuration record - the record of the configuration items and their changes, the change history, the change control record and the release record among its parts, kept such as in a configuration management database - each item with its versions and status, the baselines, each change with its reason and authority, the releases and the actions on the items; what it holds, its states, kept and archived, how it is checked, and a typical form of it. Use when an item, a version, a baseline, a change and its approval, a release, a delivery, a backup or an audit result is recorded, corrected or looked up in the configuration record; when work is divided into changes and each is described, such as in commits; when what the record must hold or its state is in question. Not for what became of each thing at a retirement, the configuration status report, a changelog or release notes, nor for proposing, deciding, making or releasing a change.
metadata:
  sdlc-refines: configuration-management
  sdlc-level: work-product
---

# Configuration record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `configuration-management` for its work product, the configuration record - "the record" below: the record of the configuration items of a product and of their changes, the asset record and the change record together.
It holds each item under configuration management with its characteristics, its versions and its status, the baselines, each change of an item or a baseline with its reason and its authority, the approvals and the authorizations, the releases and the actions performed on the items, so that the history of each item is kept and each baseline can be restored.
The change history of an item, the change control record, which holds the decisions on the changes, and the release record are parts of it.
It takes the form the project keeps its configuration information in, such as the history of its version control system with the reviews of its merges and the tags of its baselines, a register of the items, a change log or a configuration management database, alone or together.
The configuration status information is what it holds; the configuration status report reports from it and is another work product, as are the product release information, the configuration items themselves, the change request, the product release approval record and the delivery record, to which it refers.
The terms and the tasks of `configuration-management` apply to the record; the rules below add what concerns the record itself, in whatever form it takes.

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
| a change made is entered in the record, such as by a commit, or such entries are reviewed | `references/changes.md` | the transition Record |

## Purpose

The record keeps the configuration of the product as it stands and as it stood - which items are under configuration management, which version of each a baseline or a release holds, what changed, why and on whose authority, and what was done with the items -, so that the integrity of the product is kept, a baseline can be restored, each modification traces to its reason and its authority, and the status of the items is available throughout their life cycle.
It serves the outcomes items managed, baselines established, changes managed, status maintained, audits performed and releases approved.
It is read by those who change, verify, audit, release, deliver, operate, maintain and retire the items, by those who report the status of the configuration, and by the receivers `configuration-management` names for the configuration record.

## Content

Hold in the record each element below whose condition holds, complete as its last column states.
An element may stand as a reference to where the means the record is kept in list its entries, such as the history of the version control system or its tags.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what the record covers - the product, or the item or the set of items it is kept for -, set apart from what any other configuration record of the project covers; who keeps it; and the means and the place each part of it is kept in |
| Items | always | each configuration item it covers, a third-party component the project treats as a configuration item included: its identifier; its kind and its use; its functional and physical characteristics, or a reference to the description of the item that holds them; where it is kept; its owner; its criticality, such as for the operation, the safety or the security of the system; the date it was placed under configuration management; and, for a third-party component, its source |
| Structure | an item consists of other items or is a part of one | the items it consists of, and the item it is a part of |
| Access | the means an item is kept in restrict its change | whether it is open to change, being changed or read only |
| Versions | always | each version of each item under configuration management, identified as the identification scheme sets, with its date, the change that produced it and its configuration status, in the state names of the skill of its work product where one sets them, such as Reviewed, Baselined, Superseded or Retired |
| Baselines | a baseline is established | each baseline: its identifier and its kind, such as internal or delivered, functional, allocated or product; each item and the version of it the baseline holds; the date it was established; the decision that established it, with who decided, when and the rationale for approving it; and each change of it, by its entry under Changes |
| Changes | a change of an item or a baseline is proposed, decided or made | each change, as an entry with an identifier: its description and its reason; each item it changes, with the version it changes and, once the change is made, the version that holds it; its date; its requester, and each request found to duplicate it and grouped with it; the party responsible for making it; its authority - each decision on it, with who decided, when and why, or the decision in force that approves it in advance -, referring to the request that carries it, such as its change request; and its status - proposed, approved, implemented, verified, in each baseline or release it is to enter, or rejected -, or a reference to the request that records it |
| Approvals and authorizations | an approval or an authorization is given on the items, the baselines, the releases or the record, other than the decision on a change, such as the approval of a release or the granting or the denying of access to the items | each, with what it approves or authorizes, who gave it, when, to whom where it authorizes a party, and its rationale, or a reference to the record that holds it, such as the product release approval record |
| Releases | a release of items is approved or delivered | each release: its identifier, the baseline it is built from, the specification or the earlier release it changes, its date and its approval; and where its archive is kept |
| Deliveries | a release is delivered or installed | each delivery: to whom and when, by which procedure, whether it succeeded and the problems it led to; or a reference to the delivery record |
| Software items | an item is a software item from which executable code is built | the source it is built from, by the versions of its items; its configuration files; the criteria it is released and archived by, or a reference to them; the executable object code, identified so that it is told apart from any other build, such as by a digest; the implementation procedure that builds the executable object code and the instructions for checking the integrity of its data, or a reference to where they are kept; and each asset it reuses or provides for reuse, with its version and its source, or the finding that it reuses and provides none |
| Related records | a record concerns an item, a version, a change or a baseline, such as a problem report, a known error, an incident, a change request, a modification request or a service request | a reference to each, with the item and the version it concerns |
| Conformance | an item, a version or a baseline is verified, validated or audited | the trace of the item to the requirements it realizes, or a reference to the record that holds it, such as the traceability record; whether it met the agreement or the requirements, with each nonconformity found and a reference to the results; and the results of each configuration audit or supervision with the dispositions on the items, as the step Results of `configuration-management` records them |
| Operation | an item is in operation | the date it was put into operation, each failure it had and each maintenance action performed on it, or a reference to the records that hold them, such as its problem reports |
| Actions | an action is performed on an item, such as its backup, storage, archiving, handling or delivery | each action, with the item and the version it concerns, who performed it, when, and where the item was copied, stored or delivered to |
| Disposal | an item is retired or disposed of | that it was disposed of, when and by what decision, with the reference to the disposal record |

## States

The states below belong to the record as a whole.
It passes through no draft and no approval: an entry records what took place as it takes place, so the record is kept and added to while the items it covers are under configuration management, archived once none of them is and no entry on them is still due, and deleted on the decision that deletes it.

```mermaid
stateDiagram-v2
    [*] --> Kept: Open
    Kept --> Kept: Record
    Kept --> Kept: Correct
    Kept --> Archived: Archive
    Archived --> Archived: Correct
    Archived --> Kept: Retrieve
    Kept --> [*]: Delete
    Archived --> [*]: Delete
```

| State | The record |
|---|---|
| Kept | is kept where the project keeps it and open to entries: each event an element of Content records is recorded in it as it takes place |
| Archived | is archived and retrievable, and open to no entry but a correction: no item it covers stays under configuration management, and no entry on them is still due |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Open | the agent, or whoever the strategy names to keep the record | an item is placed under configuration management that no configuration record of the project covers, such as an item of a new product the step Items of `configuration-management` defines | the record in the place the project keeps it, holding its Identification, and the Items and the Versions of each item placed under configuration management |
| Record | the agent, or whoever the strategy names to keep the record | an event takes place on an item the record covers that an element of Content records, such as: an item placed under configuration management, or its description changed; a version of an item reaching Baselined, Superseded or Retired; a change request, a modification request or a problem report on an item changing its state; a baseline established; a release approved or delivered; an audit or a supervision held; an item retired or disposed of; an item backed up, archived or delivered | each element whose condition the event brings about stands in the record, complete as Content states, with its date, and each earlier value retrievable |
| Correct | the agent, or whoever the strategy names to keep the record | an entry is found not to record what took place, such as a version, a date or an authority recorded wrongly; or a decision rewrites or deletes an entry | the correction recorded, with its reason and who raised it, such as an entry of its own naming the entry it corrects, the earlier value retrievable; or, on such a decision, the entry rewritten or deleted as it provides, and the decision recorded under Approvals and authorizations |
| Archive | the agent, through the configuration management process | no item the record covers stays under configuration management and no entry on them is still due, such as when a decision accepts the retirement of the software as complete and its confirmations are recorded | the record archived by the approach to archiving and retrieval the step Archiving of `configuration-management` defines, for the time the agreements, the legislation or the practice of the field, as the request, the requirements or the records state them, require it kept, and retrievable under its Identification |
| Retrieve | the agent, through the configuration management process | an event takes place on an item the record covers that an element of Content records, such as its placing under configuration management again when a decision reuses it, or the destruction of its archive | the record retrieved by that approach and kept again in the place the project keeps it, the event recorded |
| Delete | the party that decides the deletion; the agent, who carries it out | a decision deletes the record | the record deleted, by the procedures for deleting data the approach to archiving includes where it has them |

## Work

Do the work on the record by the tasks of `configuration-management`; the steps below add what forming and keeping the record need.

| Step | What the agent does |
|---|---|
| Place | Keep the record where and as the project keeps its configuration information, such as in its version control system, a register of the items or a configuration management database, each part where its Identification names it |
| Scope | You may keep the record for an item or for a set of items, such as for each software item, apart from the records of the other items |
| Previous states | You should manage in the record the data of the current and of every earlier state of the configuration, their retrieval and their consolidation, so that their correctness, timeliness, integrity and security can be confirmed |

## Checks

Check the record by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the record, complete as Content states |
| Restoration | Check that each baseline the record names can be restored from it: each version it lists retrievable where the record places it |
| Retrieval | Check that the record is found under its Identification where the project keeps it, and each entry in it |

## Relations

| Work product | Relation to the record |
|---|---|
| the configuration item | is recorded in it with its characteristics, its versions, its status and its changes |
| the product configuration | sets the structure of the items the record covers |
| the configuration management plan | names the items, the baselines and the identification scheme, who keeps the record and where, and the approach to archiving, retrieving and deleting it |
| the handling and storage guide | sets the backup, the storage and the handling of the items whose performance the record holds under Actions |
| the change request | carries a change the record holds under Changes, referred to as its request |
| the modification request; the problem report | carry a modification or a problem of an item, referred to under Related records; the decision on the option of a modification request is recorded under Changes |
| the service request | carries a standard change, which a decision in force approves in advance, referred to as its request |
| the decision record | holds a decision the record refers to as an authority, where the project records it apart |
| the product release approval record | holds the approval of a release, referred to under Releases |
| the delivery record | holds a delivery of a release, referred to under Deliveries |
| the verification report; the validation report; the review minutes | hold the verification, the validation or the review referred to under Conformance |
| the traceability record | holds the traces of the items to the requirements, referred to under Conformance |
| the acceptance record | holds the acceptance of an item, of a release or of a completed disposal, referred to where the record holds it |
| the disposal record | holds what became of an item disposed of, referred to under Disposal |
| the configuration status report | reports the status of the items, the baselines and the releases from the record |

## Example

Where you form the record or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
