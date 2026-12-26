---
name: configuration-status-report
description: Forms and keeps the configuration status report - which items make up a product and in which versions, what state they, their baselines, changes and releases are in, and how releases differ by their items -, what it holds, its states from draft through issue to correction, how it is checked, and a typical form of it. Use when it is asked what is released, installed or running in which version, which changes are approved, made or still open, what differs between releases, tags or environments, or where the current version of an item is kept; when a list of the components of a product, such as a software bill of materials, is to be made. Not for how a product is meant to be put together and set, for the progress of the work, nor for telling users what a release changes for them.
metadata:
  sdlc-refines: configuration-management
  sdlc-level: work-product
---

# Configuration status report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `configuration-management` for its work product, the configuration status report - "the report" below: the state of the configuration as of a date.
It takes the form the question needs, such as an answer to a question on a version, a list of the components of a release, a comparison of releases or of environments, or a report produced regularly.
The configuration record, which the report draws from, the product release information, the progress report, the evaluation report and the problem status report are other work products.
The terms and the tasks of `configuration-management` apply to the report; the rules below add what concerns the report itself, in whatever form it takes.

## Before the work

1. Where the rules of `configuration-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The report lets its reader rely on what the configuration is, without searching the tools that hold it.
It serves the outcomes status maintained and audits performed.
It is read by the stakeholders, such as those who develop, verify, operate, maintain or acquire the product, by the supply process for the delivery, and by the knowledge management process for the users of assets.

## Content

Hold in the report each element below whose condition holds, complete as its last column states.
In the answer to a question, hold only those the question needs, with Not established and Difficulties where their conditions hold.
An element may stand as a reference to where its content is found as of the date of the report, such as a tag or a stored result of a tool.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what the report covers, such as the product, a release, an environment or an item; the date and the time it holds for; the sources it was drawn from; and, for a report that is kept, who issued it, who else contributed to it, and to whom it went |
| Summary | the report is too long to be taken in at a glance | the state of the configuration in brief |
| Items | always | each configuration item the report covers, with its version, its status, and where that version is kept |
| Relations | the state of the whole rests on how the items fit together, such as in the current integration | which items and versions stand together, and each that does not fit |
| Baselines | the report covers a baseline | each baseline, with the items and versions it holds, when it was established and by which decision |
| Releases | the report covers released items | each release by its identifier, with its date and the baseline it is built from |
| In use | the report covers a place of use, such as an environment | each such place, with the version in use there |
| Changes | the state or the history of changes is asked for, or a change under way alters what the report covers | each change with its state, such as proposed, approved or released, its date and the items it alters; and the number of the changes |
| Comparison | versions of the product are compared, such as releases, tags or environments | each item added, removed or changed, with its version on each side |
| Measures | the report serves to steer configuration management | the measures asked for, such as the number of items controlled, the number of releases, the number of changes of an item or the time a change takes |
| Difficulties | something found while reporting puts the configuration in doubt or at risk, such as an item lost, a version that cannot be traced or a record that disagrees with the item | each, with its cause where known, its effect, and what is proposed |
| Not established | a part of what is asked could not be established | that part, with the reason, and what is known instead, with its date |
| Corrections | the report is corrected | each correction, with its reason and date |

## States

A report holds the configuration as of its date.
A later state takes a report of its own.

```mermaid
stateDiagram-v2
    [*] --> Draft: Prepare
    Draft --> Issued: Issue
    Issued --> Corrected: Correct
    Corrected --> Corrected: Correct
    Issued --> [*]
    Corrected --> [*]
```

| State | The report |
|---|---|
| Draft | is being drawn from the configuration |
| Issued | was given to its receivers |
| Corrected | was found wrong after its issue and given to its receivers anew |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Prepare | the agent, or the tool that produces the report | the state of the configuration is needed, such as for a question, a release, an audit or a date set | a draft holding the elements Content requires |
| Issue | the agent, or the tool that produces the report | the draft passes the checks below | the report given to those who asked for it or are named for it |
| Correct | the agent | an issued report is found not to hold the configuration as it was at its date | the corrected report, passing the checks below, given with what was wrong to those the first one reached |

## Work

Do the work on the report by the tasks of `configuration-management`; the steps below add what forming and keeping the report need.

| Step | What the agent does |
|---|---|
| Source | Draw each statement from where it is kept, such as the item, the configuration record, the registry or the running system, not from memory |
| Running version | Where the report says what is in use, ask the place of use, since what was released can differ from what runs there |
| Same moment | Take the data of a report at the same moment, or state the moment of each part |
| Every component | In a list of the components of a product, include those that come in through others, such as the dependencies of a dependency |
| Produced by a tool | You should have a report asked for repeatedly produced by a tool from the configuration, not written by hand |
| Record that disagrees | Where the configuration record and an item disagree, report both under Difficulties, with which of them is wrong where that is known |

## Checks

Check the report by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the report, as Content requires |
| Complete | Check that no item the report covers is missing, against the configuration record or the product itself |
| Sources | Check each version the report states against its source, as of the date of the report |

## Relations

| Work product | Relation to the report |
|---|---|
| the configuration record | is what the report draws the status from |
| the product configuration | says which elements and values the product is meant to have; the report says what is there |
| the build list | says from what and how a build was made; the report can take the components of a release from it |
| the product release information | tells users what a release changes for them; the report states which items the release holds |
| the release plan; the product release approval record | name the content the report shows as released |
| the asset register | lists what the organization owns, with holder and licence, and not the versions a product is made from |
| the change request; the modification request | are what the report states the status of under Changes |
| the configuration management plan | sets which reports are made, when and for whom |
| the delivery record; the installation record | show where a release was brought |
| the evaluation report | as the report of an audit, judges whether the configuration meets its requirements, on the state the report shows |
| the progress report | states the progress of the work and may refer to the report |
| the problem report | holds a difficulty that needs an investigation of its own |

## Example

Where you form the report other than as the answer to a question, or change its structure, and the project sets no form of its own, read `references/example.md` and follow its form.
