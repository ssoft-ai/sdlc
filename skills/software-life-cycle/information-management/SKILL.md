---
name: information-management
description: Keeps a project's information - documents, records, wiki pages, issues, changelogs - approved, current, available to its readers and disposed of when unneeded. Use when a document, README, changelog or wiki page is written, changed, approved, published or deleted; when an issue or a ticket of a tracker is written, split, labelled or closed; when a change makes a document out of date; when credentials or personal data could enter a document; when records are archived.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Information management

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the information management process: the project
generates, obtains, transforms, keeps, distributes and disposes of information so that the
designated stakeholders receive it valid, complete and current, during the life cycle and after it.
Follow the organization's policy and procedures for information management, where
the organization has set them.

An information item is a separately identifiable body of information kept for people: a document, a
record, a page the project keeps, a problem report, a changelog. What the agent tells the user
becomes one only once placed where the project keeps information.

| Term | For an item written or changed in the work |
|---|---|
| information management strategy | what the project has recorded - which items it keeps, where, in what form, who approves and reads them, and for how long, such as in its rules for contributors |
| documentation standards | the project's templates, style guide and file formats |
| designated stakeholders | the receivers the strategy names, such as the readers of the place keeping the item |
| release of a document | the point from which its designated stakeholders read it as in force: its entry into the baseline they read, or its publication |

## Before the work

1. Where the rules of `software-life-cycle` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

| Situation | File | Enters at |
|---|---|---|
| the strategy or the documentation plan is set or revised, a new kind of item is introduced, or the project has recorded none | `references/planning.md` | Development |
| information is delivered or distributed to its receivers, or leaves the place or the circle of access the project keeps it in - a publication beyond the designated receivers, official documentation, restricted information disclosed, changed access rights | `references/distribution.md` | Development; Availability |
| stored information is reviewed, migrated, archived, made obsolete or disposed of - a document superseded or deleted, a record rewritten | `references/storage.md` | Out-of-date items; Storage |
| the system is an AI system or includes one, as `software-life-cycle` defines one, or its information is declassified or used to assess an AI system | `references/ai-system.md` | Development; Restricted information |
| an item of a tracker, such as an issue or a ticket, is written or changed | `references/tracker-items.md` | Development |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Writing or changing an information item

Outcomes served: information handled, status recorded, information available.

The common situation is an information item written or changed in the work - "update the README".

| Step | What the agent does |
|---|---|
| Out-of-date items | Name each item its work makes out of date, such as a document describing changed code |
| Their update | Update such an item in the same work where the project's rules assign the update to the change |
| Update proposed | Present the update of such an item for a decision where the project's rules do not assign it to the change |
| Development | Obtain, develop or transform and use the items the strategy and any documentation plan define |
| Risks forecast | Forecast the risks to these items and of their use |
| Process as a system | Analyse the process as a system |
| Documents | Develop each document when a process needs it, by the documentation standards: media, format, content, numbering, figures and tables, markings of rights and secrecy, packaging and other elements of presentation |
| Preparation | You should gather data, information or information items from their sources, prepare correspondence, illustrate or transform the data for the stakeholders, and examine, agree and edit them by the documentation standards |
| Means | You may generate or gather information in any form, on any medium, with automated documentation tools |
| Source data | Confirm the source of a document's source data and, as a record shows it, the right to use them, such as the licence of a borrowed text or image |
| Facts | Rest a statement entered as a fact on a named source or the project's artifacts |
| Unchecked statements | Mark a statement you have not checked as unchecked |
| Marking | Mark information with a restriction or an assumption as such |
| Restricted information | Do not carry information with a restriction - credentials, personal data, information proprietary under an agreement - into an item with a wider circle of access without a decision on that disclosure |
| Controlled change | Change a document under configuration management only through that process |
| Product in maintenance | Change the documentation of a product in maintenance by the tasks of maintenance |
| Baseline documents | You should distribute through configuration management a document of the product's baseline, and change and distribute through it a document not yet under it whose control and stability matter |
| Examination | Examine and edit a prepared document for format, technical content and style by the documentation standards |
| Checking | Check each item you write or change against its sources, so that it is current, complete and valid |
| Verification and validation | You should have a document verified and validated with the stakeholders by the verification and validation processes, and take their results into account |
| Approval | Have the adequacy of a document confirmed before its release by the role the strategy names or, where it names none, by the user |
| Own document | Do not approve your own document |
| Approval record | Record the approval as the acceptance record, with the version approved and the role that gave it |
| Status | Record the status of each item you write or change, and register the status of the information in use |
| Status content | Name in it the version, the date of release or validity, the distribution records and the security classification, as the version history or a document's header records them |
| Revisions | You should identify the changes and the revision status of a document |
| Storage | Maintain the items and the records of their storage by the requirements of integrity, security and privacy, keeping them recoverable |
| Important materials | Store important materials by the requirements for record retention, security, maintenance and backup |
| Environment | You should store information in an environment that protects it from damage, degradation and loss, so that it can be easily retrieved and read |
| Protection | Give each user the level of information security the strategy sets for that user |
| Security properties | Protect the information it manages - its confidentiality, integrity and availability - against unauthorized and unintended impacts |
| Reliability | Carry out the process reliably |
| Keeping | Keep documents as the strategy sets |
| Availability | Make the item available to the designated and authorized stakeholders in the way the strategy sets |
