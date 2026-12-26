---
name: disposal-record
description: Forms and keeps the disposal record - what was switched off, deleted, destroyed, archived, handed on or kept when a product, a system, a device or data was taken out of use, when, by whom, on whose decision, how it was confirmed and what is still left where and until when -, such as the log of a decommissioning, a list of removed accounts, keys and copies, a certificate of the erasure or destruction of media or the note that a customer's data were deleted, what it holds, its states, how it is checked, and an example. Use when things are removed for good and it has to be shown later; when it is asked whether something was really deleted, what is still there of a retired system, where its data went or whether nothing harmful is left; when something thought removed turns up again. Not for proposing or planning a retirement, for telling users of it, for taking over a system by its users, for the everyday deletion that a rule of storage carries out, nor for the changes of a product that goes on.
metadata:
  sdlc-refines: disposal
  sdlc-level: work-product
---

# Disposal record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `disposal` for its work product, the disposal record - "the record" below: what became of each thing when a system, a part of it or its data went out of use.
It takes the form the project defines, such as a page beside the retirement plan with its steps ticked off, a closing comment of an issue or a form signed by whoever destroys media.
What a tool or a tracker shows by itself, such as who did what and when, belongs to the record and is not written again.
It covers also what is no item under version control, such as accounts, keys, data, contracts and devices.
The retirement plan, which says what is to be done, and the acceptance record, by which the retirement is accepted as done, are other work products.
The terms and the tasks of `disposal` apply to it; the rules below add what concerns the record itself.

## Before the work

1. Where the rules of `disposal` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The record lets someone who was not there tell what is gone, what is still there and whether it can do harm.
It serves the outcomes elements disposed, environment restored and reports available.
It is read by whoever accepts the retirement, by those who answer for data and security, by those who look later for something that is missing, and by those who analyse the risks and the effects of the disposal.

## Content

Hold in the record each element below whose condition holds, complete as its last column states.
In the answer to a question whether something is gone, give the day and what shows it; where the record does not say, look, and do not conclude from the plan.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what was disposed of, down to its version or its place, the date of the record with its state, and who keeps it |
| Decision | always | who decided on the disposal and when, by which request or plan |
| Actions | always | each action with the thing it concerns, what was done with it, such as switched off, deleted, destroyed, archived, handed on or kept, when, and by whom |
| Shown by | always | for each action that matters later how it was seen that it is done, such as an answer of the system, a list that is empty or the paper of the one who destroyed it |
| Data | data were held | each kind of data, its copies and its backups included, with what became of it and by which rule |
| Media and devices | media or devices went out of use | each by its number, how the data on it were destroyed, and where it went, with the paper that shows it |
| Handed on | something went to somebody else | what, to whom, in which state, and who answers for it from then on |
| What is left | something remains | each thing with its place, who can reach it, the reason it is kept, until when, and who removes it then |
| No harm left | always | what was looked at to see that nothing remains that can hurt people, data, security or the environment, such as an open access or a key still valid, with the result |
| State of the surroundings | the disposal was to bring a place back to a state | the state agreed and the one found, such as resources given back and entries removed |
| Otherwise than planned | an action went otherwise than the plan says, or was left out | what, why, and who agreed to it |
| For later | something was learned that helps to judge the risks or the effects | what, such as who was affected, what turned up and what the disposal took |
| Corrections | an entry was corrected | what stood there before, what is right, who corrected it, when and why |

## States

```mermaid
stateDiagram-v2
    [*] --> Open: Begin
    Open --> Complete: Complete
    Open --> Stopped: Stop
    Stopped --> Open: Go on
    Complete --> Complete: Follow up
    Complete --> Complete: Correct
    Complete --> Open: Reopen
    Complete --> Closed: Close
    Closed --> Open: Reopen
    Stopped --> Closed: Close
    Closed --> [*]
```

| State | The record |
|---|---|
| Open | is being written while things are removed |
| Stopped | shows what has been removed, while the rest stays in use by a decision |
| Complete | has each action and confirmation; what is left stands in it with its date |
| Closed | has nothing left to follow, and is kept as long as somebody may ask, or as a rule sets |

## Transitions

Move a record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | the agent | the first action of the disposal is about to be taken | the decision and what is to be removed noted, by the plan where there is one |
| Complete | the agent | the last action is done | the checks below passed, and the record with whoever accepts the disposal and with those who keep the configuration and the information |
| Stop | the party that decides on the disposal; the agent, who records it | the thing is to be used on, or the disposal cannot go on | the reason, what has been removed already, and what of it is brought back; those told who rely on it |
| Go on | the party that decides on the disposal; the agent, who records it | the reason for stopping is gone | the day noted, and what changed meanwhile looked at again |
| Follow up | the one named under What is left; the agent, who reminds them | the day comes at which something left is to go | the action and what shows it, or the new day with the reason and who decided it |
| Correct | the agent, on what the evidence shows | an entry is found wrong | the correction with the former entry still readable, and those who relied on it told |
| Reopen | the agent | something is found that should have been removed, or something removed is needed again | what was found and where, whoever answers for it told, and the action that deals with it entered |
| Close | the agent | nothing is left that has to go, or a stopped disposal is given up | the place the record is kept in and until when |

## Work

Do the work on the record by the tasks of `disposal`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| As it happens | Enter each action when it is done, with what was seen, not at the end from the plan |
| Look, then write | Write that something is gone only after you have looked for it where it was |
| Before it is gone | Note what identifies a thing before it is destroyed, such as its number or a count, as nobody can read it afterwards |
| The copies too | Follow each kind of data to its copies, such as backups, test systems, exports and the computers of people |
| Not yet gone | Say of copies that end by themselves, such as backups, on which day the last of them is gone |
| Nothing of what was deleted | Keep the deleted data, passwords and keys themselves out of the record; a number or a name of the thing is enough |
| Destroyed by others | Where somebody else destroys something, take their paper into the record, and compare it with what was handed over |
| Traces elsewhere | Look where others know of the thing, such as plans for emergencies, alarms, lists and contracts |
| Extent | You may keep the record of a small thing to some lines in its issue, where each element whose condition holds stands in them |

## Checks

Check the record by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the record, complete as Content states |
| The whole plan | Check that each step of the plan has its action or the reason it was left out |
| Seen from outside | Check a sample of what is said to be gone, by trying to reach it as somebody from outside would |
| Everything left has an end | Check that each thing left has a day or a reason to stay, and a person |
| Nothing secret | Check that the record holds nothing the disposal was to remove |

## Relations

| Work product | Relation to the record |
|---|---|
| the retirement request | asks for the retirement; the record shows it carried out |
| the software retirement plan; the disposal strategy | say what is to be done; the record says what was done |
| the acceptance record | accepts the disposal as complete, by the record |
| the configuration record | holds that an item was disposed of, and refers to the record |
| the analysis report | judges the effects of the disposal in the long run, from the record |
| the installation record | says how something came into its place; the record, how it left it |
| the handling and storage guide | says how things kept are stored, and how what has reached the end of its time is deleted |
| the information security plan | says how data are to be destroyed |
| the user notification | told the users beforehand |

## Example

Where you form the record and the project sets no form of its own, read `references/example.md` and follow its form.
