---
name: backup-record
description: Forms and keeps the backup record - what was backed up and when, with which versions and configuration, where each copy lies, whether it succeeded, and what was restored from it, when and with what loss -, the record of recoveries included, what it holds, its states, how it is checked, and an example. Use when a backup is made, by hand or by a job, and it is written down; when it is asked whether there is a copy from before a certain day, which one to take or how old the newest is; when something deleted or broken was brought back from a copy, or could not be; when a nightly backup failed or was missed; when a copy has to be kept longer or is deleted. Not for the steps of making or restoring a backup, for where and how long copies are kept as a rule, for getting a service back after a disaster, for proof that a trial restore met its criteria, nor for a failure the customers saw.
metadata:
  sdlc-refines: infrastructure-management
  sdlc-level: work-product
---

# Backup record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `infrastructure-management` for its work product, the backup record - "the record" below: which copies there are, and what was brought back from them.
It takes the form the project defines, such as the list the backup tool keeps with notes on what it cannot know, a table beside the job, or an entry in an issue.
The record of a recovery is a part of it.
The handling and storage guide, the recovery plan, the quality record and the infrastructure servicing record are other work products.
The terms and the tasks of `infrastructure-management` apply to it; the rules below add what concerns the record itself.

## Before the work

1. Where the rules of `infrastructure-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The record lets someone who has lost something find the right copy at once, and shows that there is one before it is needed.
It serves the outcomes elements implemented and infrastructure maintained.
It is read by whoever restores something, whoever looks after the backups, and someone who checks them.

## Content

Hold in the record each element below whose condition holds, complete as its last column states.
The elements down to Term concern a single backup, Recovery a single recovery, and the others the record as a whole.
What the backup tool keeps by itself needs only a reference; add what it does not know.
For a backup made by hand before a risky step, a few lines where that step is noted are enough.
Answer a question on what can be brought back from the record, and say whether the copy was ever tried.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identifier | always | what the copy is called by, such as its name with the date |
| Time | always | the day and the time from which the data are, with the zone where it could be mistaken, and when it was finished |
| What was backed up | always | each part with its version or its extent, such as a tag, a schema, a size or a number of entries, and what belongs to it and was left out |
| Configuration at the time | the data are of use only with a certain program, version or setting | the system they come from, with its versions and settings at that time, or where these are kept, and whether a key is needed and where that lies |
| Where it went | always | the place and the medium of each copy, and which of them is apart from the original |
| Made by | always | the job or the person, and for a backup by hand, what for |
| Result | always | whether it succeeded, by what one sees that, and what was missed or failed |
| How to restore | always | the reference to the steps, or the steps where nothing else holds them |
| Term | always | until when the copy is kept, and where it is held longer, why and until when |
| Recovery | something was brought back, or it was tried | what was lost or that it was a trial, when and why, which copy was taken, into what, by whom, who agreed to the loss, how long it took, what shows that it is whole, and what was not brought back |
| Identification | always | which systems the record covers and which not, who keeps it, and as of when it holds |
| Gaps | a backup failed, was missed or is not whole | which, why, what of it cannot be brought back, and what was done |
| Last trial | always | when a copy was last restored to try it, with the reference to what it showed, or that none ever was |

## States

The states are those of a single backup.
The record itself is kept as long as copies are, and the entry of a recovery as long as someone may ask for it.

```mermaid
stateDiagram-v2
    [*] --> Running: Begin
    [*] --> Failed: Miss
    [*] --> Good: Enter afterwards
    Running --> Good: Finish
    Running --> Failed: Fail
    Good --> Good: Restore
    Good --> Good: Keep longer
    Good --> Unusable: Find unusable
    Good --> Deleted: Delete
    Unusable --> Deleted: Delete
    Failed --> [*]
    Deleted --> [*]
```

| State | The backup |
|---|---|
| Running | is being made, and nothing is to be restored from it |
| Good | was finished without an error, and is what one restores from |
| Failed | was not made or not finished, and its entry stays, so that the gap is seen |
| Unusable | was taken for good and cannot be restored, or only in part |
| Deleted | no longer exists, and its entry is kept as long as someone may ask |

## Transitions

Move a backup between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | the job, or whoever makes the backup | the hour has come, or a step is ahead that could destroy something | the time and what is backed up noted |
| Finish | the job, or whoever makes the backup | everything was copied, and the size and the count are as expected | the result entered, and for a backup before a step, whoever waits for it told |
| Fail | the job, or whoever sees it | it broke off, or its size or count is not as expected | the reason entered, whoever looks after the backups told, and another begun before the next change of the data that matters, or it was decided that the gap stays |
| Miss | the agent, or whoever looks after the backups | the hour has passed and no backup was begun, or nothing tells how it went | the gap entered, and done as for a failed one |
| Enter afterwards | the agent, on the word of whoever made it | a backup was made and not written down | what is known entered once the copy was seen, and what is not known marked |
| Restore | whoever may restore; the agent, who records it | something is lost or broken, or a trial is due, and whoever the data belong to agreed to what is lost by it | the recovery entered, those who work with the data told what is back and what is not, and on a trial the restored copy deleted |
| Keep longer | whoever answers for the data | a copy may be needed beyond its term, such as for a fault not cleared up | the new day with the reason entered, and the copy taken out of the deletion |
| Find unusable | whoever finds it | a restore or a trial with it fails | the copy marked, an older one and the newest tried at once, whoever answers for the data told, and the cause pursued |
| Delete | the job, or whoever looks after the backups | the term has passed, or data in it have to go | the day entered, and that a later copy is good |

## Work

Do the work on the record by the tasks of `infrastructure-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Seen, not assumed | Take a backup for good only by something that would show its failure, such as a size or a count compared with the last one |
| A silent job | See to it that someone hears when no result comes, and not only when an error does |
| What belongs together | Back up at the same moment what is of use only together, or note the difference in time |
| Key elsewhere | Keep the key of an encrypted copy where it survives the loss of the original, and say where |
| Before you restore | Set aside what is there now before you restore over it |
| The newest without the damage | Look for when the damage began, and take the newest copy from before that moment |
| Only what is missing | Bring back the part that is missing where that can be done, rather than the whole over newer data |
| No contents | Write no data of the copy into the record, such as names of customers |

## Checks

Check the record by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the entry and in the record, complete as Content states |
| No gap unseen | Go through the backups due within the term, and check that each is good or named as a gap |
| The copies are there | Look into each store, and compare what lies there with the record |
| Everything covered | Compare what is backed up with what cannot be made again, and name what is missing |
| Restorable | Look when a copy was last restored, and name what has changed since then in the system, the job or the store |
| Another could do it | Check that someone who did not make the backup could restore it by the entry alone |

## Relations

| Work product | Relation to the record |
|---|---|
| the handling and storage guide | says what is backed up, where copies are kept and how long; the record shows what was done by it |
| the product operation guide | holds the steps by which a database in use is backed up and restored |
| the recovery plan | says how a service comes back after a disaster, and takes the copy by the record |
| the quality record | holds the proof of a trial held against criteria set before |
| the infrastructure requirements | say how much may be lost and how soon it has to be back |
| the configuration record | names the versions the record refers to |
| the installation record; the maintenance record | refer to the backup made before their step |
| the incident report | tells of a loss that customers saw |
| the disposal record | shows that data had to go, out of the copies too |
| the infrastructure servicing record | holds what is done to the devices the copies lie on |

## Example

Where you form the record and the project sets no form of its own, read `references/example.md` and follow its form.
