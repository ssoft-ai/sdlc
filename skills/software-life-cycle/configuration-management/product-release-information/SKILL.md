---
name: product-release-information
description: Forms and keeps the product release information - what a release changes for those who use, operate or build on the product, kept such as in a changelog, release notes or an upgrade guide -, what it holds, its states from draft through publication, how it is checked, and a typical form of it. Use when a changelog or release notes are written, extended, checked or corrected; when a change is to be entered for the next release; when users are told what a release brings, breaks or asks of them, how to upgrade, or which problems it has. Not for deciding on the version number or the release, for the plan of a release, nor for the history of commits.
metadata:
  sdlc-refines: configuration-management
  sdlc-level: work-product
---

# Product release information

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `configuration-management` for its work product, the product release information - "the information" below: what each release of the product changes for its readers.
It takes the form the project tells of its releases in, such as a changelog, the notes of a release on the hosting platform, an upgrade guide or a letter to the acquirer.
The configuration status report, which states the versions and the status of the items, the release plan, the product release approval record, the configuration record and the user documentation are other work products.
The terms and the tasks of `configuration-management` apply to the information; the rules below add what concerns the information itself, in whatever form it takes.

## Before the work

1. Where the rules of `configuration-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The information lets a reader decide whether to take a release, and take it without a surprise: what it brings, what stops working, what they have to do, and what is known to fail.
It serves the outcome status maintained.
It is read by those who use, operate, support or build on the product, by the acquirer, and by the operation and disposal processes.

## Content

Hold in the information of a release each element below whose condition holds, complete as its last column states.
An element may stand as a reference to where the reader finds it, such as the user documentation.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the product and the release by its identifier, with its date and, where the identifier does not show it, its kind, such as a major, a feature, a corrective or a trial release, with the iteration of a trial one; for changes not released yet, a part of its own that says so |
| Changes | always | each change that matters to a reader, in a function, a parameter, a command or anything else they use, such as one that lets them do something new, alters or ends what they rely on, or corrects a fault they could meet; with its kind, such as added, changed, deprecated, removed or corrected |
| Breaking changes | a change makes a reader act or stops something they rely on | each such change, marked as one: what stops working, whom it concerns, and what to do instead |
| Conversion | stored data, a configuration or a program of the reader has to take another form | what is converted, by which steps, and whether the earlier release can still be returned to |
| Deprecations | something will be removed or no longer supported | what, from when, and what replaces it |
| Security | the release corrects a vulnerability | the vulnerability by its public identifier where it has one, its severity, the releases it affects, and what a reader does who cannot take the release |
| Requirements | the release sets or changes what the product needs, such as a platform, a version of a dependency or hardware | each requirement, as it holds from this release on |
| Components | the reader receives or relies on parts versioned apart, such as libraries, a data model or documents | each part with its version, or a reference to the list delivered with the release |
| Installation | the release is installed, upgraded or started in another way than the one before it, or it is the first | the steps, or a reference to them |
| Data protection | taking the release can lose or damage data of the reader | what to back up before, and how to recover it |
| Known problems | a problem, a fault or a warning known in the release concerns a reader | each, with its effect and its workaround where there is one |
| Authenticity and check | the reader has to establish that the release is genuine, complete or working | how, such as by a digest, a signature or a diagnostic command |
| Support | the project has set terms of support, and the release changes them or the reader has no other place to find them | where help is found, and which releases are supported until when, as the maintenance strategy sets where there is one |
| Licence | the licence or the copyright changes, or the release is delivered without the text of its licence | the terms that hold from this release on, or where they stand |

## States

The states below belong to the information of a release.

```mermaid
stateDiagram-v2
    [*] --> Draft: Collect
    Draft --> Draft: Collect
    Draft --> Published: Publish
    Draft --> Dropped: Drop
    Published --> Published: Correct
    Published --> Withdrawn: Withdraw
    Withdrawn --> [*]
    Dropped --> [*]
```

| State | The information of the release |
|---|---|
| Draft | collects the changes of a release not made yet |
| Published | is what the readers of the release have |
| Withdrawn | belongs to a release withdrawn from use, and is kept with the notice of it |
| Dropped | belongs to a release that will not be made, and holds no entry |

## Transitions

Move the information of a release between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Collect | the agent | a change that matters to a reader is made | the change held by an entry, new or corrected, in the draft of the next release |
| Publish | the agent | a decision has the release published, and the information passes the checks below | the identifier and the date of the release set, the information available where the readers look for it, and an empty part for the next changes where the project keeps one |
| Correct | the party that decides on the releases of the project; the agent, who makes the correction | a decision has a published statement corrected, such as one found wrong or missing | the statement put right in the way the project corrects what it has published, and those the error could harm told of it |
| Withdraw | the party that decides on the releases of the project; the agent, who records the decision | a release is withdrawn from use | the notice at the information of that release: the reason, whom it concerns, and the release to take instead |
| Drop | the agent | a release is dropped by a decision | each entry moved to the release that will carry the change, or removed with a change no release will carry |

## Work

Do the work on the information by the tasks of `configuration-management`; the steps below add what forming and keeping the information need.

| Step | What the agent does |
|---|---|
| Entry with the change | You should write the entry of a change together with the change |
| Reader's state | Describe a change against the last release the reader could have, not against a state between releases |
| First release | For the first release, describe what the product does |
| Change of the unreleased | Where a change makes an entry on something not released yet untrue or incomplete, correct that entry, and add none |
| Never released | Where something was added and removed again before a release, leave both out |
| Inner change | Leave out a change that matters to no reader, such as a change of the inner structure, of the tests or of the tools of the project |
| Reader's terms | Say what the change means for the reader in the terms of the product, not how it is built |
| Entry | Describe in an entry a change as the reader meets it, however many commits made it |
| Reason | You should give the reason of a change where the reader decides by it whether to act |
| Whole release | Before the release, compare the entries with the changes made since the release before it, and add what matters to a reader and no entry holds |
| Entries that do not hold | Before the release, correct or remove each entry that does not hold against the release before it |
| Identifier | Where an entry does not agree with the identifier planned for the release under the scheme of the project, such as a breaking change in a corrective release, present the disagreement for a decision |
| Vulnerability not public | Where the information would make public a vulnerability its readers cannot yet protect themselves against, present what is to be said and when for a decision |

## Checks

Check the information by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the information, complete as Content states |
| True | Check each entry against the product as it is released, not against the request or the commit message |
| Complete | Check that each change made since the release before it is in an entry or matters to no reader |
| Understood | Check that a reader who has not followed the development can tell from each entry whether it concerns them and what they have to do |
| Steps tried | You should carry out the steps the information gives for an upgrade or a conversion, on a copy |

## Relations

| Work product | Relation to the information |
|---|---|
| the configuration record | holds every change and version; the information takes from it what matters to a reader |
| the configuration status report | states the versions and the status of the items, and compares the releases by them; the information tells the readers what a release changes for them |
| the release plan | names the content and the known errors of the release and whom to inform of it |
| the product release approval record | records the approval of the release the information is published with |
| the change request; the modification request; the problem report | are the source of an entry, and are referred to where the readers can open them |
| the AI model description | says how a version of a model in the product was built; the information says what it changes for the readers |
| the user documentation; the installation guide | hold how the product is used and installed; an entry refers to them |
| the communication record | records whom the information reached |
| the user notification | tells the users in time what a change asks of them, and refers to the information |
| the configuration management plan | sets the scheme of the identifiers and where the information is kept |

## Example

Where you form the information or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
