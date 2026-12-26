---
name: data-set-description
description: Forms and keeps the data set description - what a data set for an AI model holds, what it is for and not for, where its samples come from and who gave their labels, how it was cleaned, divided and changed and by which scripts, its faults and limits, who may see it and when it is deleted -, for training, validation and test data, such as a README or a data card beside the files, the metadata of a set or the lines about a file of evaluation questions, what it holds, its states, how it is checked, and an example. Use when a data set is made, taken in, extended, corrected, withdrawn or deleted; when it is asked where the data of a model come from, what was done with them, which version a model was trained on or whether they fit another use; when a data set is found that nobody has described. Not for which data a model needs, for how a model was built, for what an analysis of data showed, for the tables of an application, for the test data of software without a model, nor for offering a set to other teams.
metadata:
  sdlc-refines: ai-data-engineering
  sdlc-level: work-product
---

# Data set description

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `ai-data-engineering` for its work product, the data set description - "the description" below: what one has to know of a data set to use it rightly, and how it came to be as it is.
It takes the form the project defines, such as a file beside the data, a page or the fields a store of data sets provides.
What the store or a script records by itself, such as the versions and their dates, belongs to the description and is not written again.
Training, validation and test data, the scripts that prepare them and the metadata kept with them are described in it.
The data requirements, the analysis report, the asset specification and the database design are other work products.
The terms and the tasks of `ai-data-engineering` apply to it; the rules below add what concerns the description itself.

## Before the work

1. Where the rules of `ai-data-engineering` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The description lets those who use the data see what a model can learn from them and what a test on them shows, and lets an error of the model be followed back to the sample, the label or the script it came from.
It serves the outcome artifacts prepared.
It is read by those who train, test or watch the model, by whoever changes or takes over the data, and by those who ask later what a model was made from.

## Content

Hold in the description each element below whose condition holds, complete as its last column states.
For a small set, such as some questions in a file, a few lines beside it are enough.
Where the description was found out afterwards, say of each element that is not known that it is not known, and where it was looked for.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the name of the set and the version described, so that it can be told from every other state of the files, such as by a tag or a digest; its date and its state |
| Use | always | which model or question it was made for and what each part is used for, such as training, choosing among candidates or testing; and what it must not be used for |
| Samples | always | what a sample is, how many there are, of which kinds and in which shares, and each field with its meaning, its unit and the values it can take |
| Parts | the set is divided | each part with its samples, how it was divided, and what keeps the parts apart |
| Place | always | where the data lie, in which format, and how they are read |
| Origin | always | where the samples first came from, such as a system, a recording, a supplier, people who wrote them or a model that made them up, and from which time |
| Owner and grounds | always | who the data belong to, why and on what ground they were collected or made, and the terms they are used under |
| Influences | always | the people, the organizations, the systems and the ways of working that had a hand in the data, and how that can show in them, such as who chose the samples or who is missing among them |
| Labels | samples carry an output that somebody or something gave them | who or what gave it, by which instructions and in which version, how far those who gave it agreed, and what was checked |
| Made-up samples | some of the samples were made up or derived from others | which, how and by whom or by what, and how they are told from the others |
| History | always | each step from the origin to the present state in its order, with what it took out, added, changed or moved, where the data were stored then, when, and by whom or by which script in which version |
| Scripts | a program extracts, prepares or loads the data | each, with where it is, how it is run again, whether it then gives the same result, and how it was tested |
| Features | values are derived from the data for the model to take in | each with its meaning, what it is worked out from, and the reason it was taken |
| What it stands for | always | which cases of the use the set represents and in which way it departs from them, such as in its shares, and which cases it does not hold |
| Faults | always | what the data were checked for and with what result, and each fault known with what it means for the use; or that none is known |
| Sensitive data | the data concern people, or hold something not everyone may see | what of it is in the set, what was taken out or changed and how that was checked, who may read the rest, and how it is protected |
| Used by | a model was trained, chosen or tested on the set, or another set was made from it | each by its version, with the part it used |
| Differences | an earlier version exists | what is different and why, and whether results on both can be compared |
| Upkeep | always | who looks after the set, and whom one tells of a fault |
| Keeping | always | until when or up to what event the set is kept, by which rule, who deletes it, and where copies are |
| Written by a model | a model or an agent worked out a part of the description from the data | which part, and who checked it |
| End | the version was replaced, withdrawn or deleted | when and why, what takes its place, and what became of the copies and of what was made from it |

## States

The states below belong to the description of a version of the set.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Released: Release
    Draft --> Dropped: Drop
    Released --> Released: Correct
    Released --> Released: Take out
    Released --> Replaced: Replace
    Released --> Withdrawn: Withdraw
    Replaced --> Replaced: Correct
    Replaced --> Replaced: Take out
    Replaced --> Withdrawn: Withdraw
    Withdrawn --> Withdrawn: Take out
    Released --> Deleted: Delete
    Replaced --> Deleted: Delete
    Withdrawn --> Deleted: Delete
    Dropped --> Deleted: Delete
    Deleted --> [*]
```

| State | The version of the set |
|---|---|
| Draft | is being gathered, prepared or looked into, and only trials are made with it, unless whoever answers for the data decides otherwise |
| Released | can be used as its description says, and its samples are no longer changed, except as Take out states |
| Replaced | has a later version in its place, and is kept so that results on it can be repeated |
| Withdrawn | must not be used any longer, and the reason stands in the description |
| Dropped | was given up before anything was made from it |
| Deleted | is gone; the description is kept without the data, as long as a model made from them can be asked about |

## Transitions

Move the description of a version between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent, or whoever makes or takes in the set | a data set is made or taken in, or is found without a description | a draft holding the elements known, the origin and the terms first, and each step entered when it is done |
| Revise | the agent, or whoever looks after the set | samples, labels or their preparation are to be changed after the release | a draft for a new version that names what is different; the former one stays as it is until it is replaced |
| Release | whoever answers for the data; the agent, who records it | the draft passes the checks below, and the data requirements, where there are any, are met or their shortfall is accepted | the version fixed under its name with its description and its scripts, and those who wait for it told |
| Drop | the agent, on the decision that drops it | nobody needs the set any more | the reason recorded, and the data deleted or named for deletion |
| Correct | the agent | the description is wrong or lacks something, such as a fault found in use, while the data stay as they are | the description corrected, and those who used the version told what it means for them |
| Take out | the agent, or a job that is set for it | samples may no longer be held, such as when their time is over or the one they belong to asks for it | the samples deleted from each version, part and copy that holds them, and the number and the day entered under History, so that later results are not compared as if nothing were missing |
| Replace | the agent | a later version is released | End filled in, and those who use the version told |
| Withdraw | whoever answers for the data; the agent, who records it | the version does harm where it is used, such as by wrong labels, by test samples among the training data or by data that must not be held | the version marked and closed to use, the models made from it named, and it is decided what becomes of each |
| Delete | the agent, by the date or the event Keeping names, or on the decision of whoever answers for the data | neither a use nor a rule needs the data any more | the data and their copies gone, and the day, the way and what is still left, such as in a backup, entered under End |

## Work

Do the work on the description by the tasks of `ai-data-engineering`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the data | Take the counts and the values from the files themselves, not from what was planned |
| With each step | Enter a step under History when it is carried out, with what went in and what came out |
| Generated metadata | You may have a generative model write metadata from the patterns it finds in operational data |
| Numbers that meet | Give the count after each step, so that a sample lost on the way shows |
| A set nobody described | Where the origin of a set is not known, ask those who used it, look at the files and their history, and until it is known have whoever answers for the data decide whether the set may be used |
| What the shares hide | Where rare cases were added or common ones left out, say so beside the shares, as nobody may read from the set how often a case happens |
| The reader who was not there | You should give a few samples as they stand in the set, made harmless where they are sensitive |
| No sample with a person in it | Show no real person, secret or address in the description or its examples |
| Changed means another version | Do not change samples or labels under the name of a released version |
| Where do the data come from | Answer such a question from the description with the version; where it does not say, say that it is not known, and what would tell |
| Fit for another use | Where a set is to be used for something else, hold its origin, its terms, its shares and its labels against the new use before you say yes |
| Deleted, and the model stays | Where data are deleted that a model was made from, say whether the model can still give them away, and present to whoever answers for the data what becomes of it |

## Checks

Check the description by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the description, complete as Content states |
| Same as the files | Count the samples, the parts, the kinds and the values of the fields, and check that the description says the same |
| Made again | Where scripts prepare the set, run them, and check that they give the version described |
| Parts apart | Look for samples, cases, people or sources that stand in more than a part, and check that the description says so |
| Labels hold | Label some samples anew by the instructions named, and compare |
| Nothing left in it | Look through samples for what is said to have been taken out |
| Requirements | Hold the set against the data requirements, and check that each shortfall stands under Faults or What it stands for |
| Usable by a stranger | Have someone who did not make the set, or an agent with the description alone, read it and say what it may be used for |

## Relations

| Work product | Relation to the description |
|---|---|
| the data requirements | say what the set has to be like, and are shown met by it |
| the acquired knowledge | holds the rules by which the samples were labelled and the doubtful cases chosen |
| the analysis report | holds what a study of the data showed; the description says what follows for the use |
| the asset specification | offers the set to other projects, and refers to the description |
| the configuration record | holds the versions of the set, of its description and of the scripts |
| the source code; the software test procedure | hold the scripts that prepare the data, and their tests |
| the contract; the acceptance record | hold the terms and the acceptance of data from a supplier |
| the AI model description | says how a model was built from the set and what came of it; the description names the model |
| the verification report; the validation log | name the version of the set a model was tested or compared with |
| the information security plan | says how data on people and secrets are protected |
| the disposal record | shows the deletion where a project asks for proof of it |
| the change request; the problem report | ask for a change of the set, or tell of a fault in it |

## Example

Where you form the description and the project sets no form of its own, read `references/example.md` and follow its form.
