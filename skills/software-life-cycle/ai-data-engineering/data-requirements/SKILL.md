---
name: data-requirements
description: Forms and keeps the data requirements - which data an AI model needs to be trained, tuned, tested or built from, how many, of which kinds, how good and how varied, from where and by when, and how one sees that they do -, such as a few lines in an issue on the questions a prompt is to be evaluated with, a page on the data to be collected and labelled or what the supplier of a data set has to deliver, what they hold, their states, how they are checked, and an example. Use when it is asked which or how much data a model needs, or whether the data at hand are enough or fit for it; when data are to be collected, labelled, made up or bought for a model; when a model falls short for want of data; when such requirements are agreed, changed or met. Not for what the model or the software has to do, for the letter that asks for offers, for how a program stores its data, for the test data of software without a model, nor for telling what an existing data set holds.
metadata:
  sdlc-refines: ai-data-engineering
  sdlc-level: work-product
---

# Data requirements

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `ai-data-engineering` for its work product, the data requirements - "the requirements" below: what the data have to be so that the model can meet what is asked of it.
They take the form the project defines, such as an issue, a page or a part of what is agreed with a supplier.
What the model has to reach stands in the requirements specification; the requirements here say what that asks of its data.
The data set description, the request for proposal and the database design are other work products.
The terms and the tasks of `ai-data-engineering` apply to them; the rules below add what concerns the requirements themselves.

## Before the work

1. Where the rules of `ai-data-engineering` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The requirements have it settled before the data are gathered what will be enough, so that nobody collects, labels or buys what the model cannot use.
They serve the outcome data identified.
They are read by those who collect, make, label or supply the data, by those who build and test the model, and by whoever decides on the time and the money for it.

## Content

Hold in the requirements each element below whose condition holds, complete as its last column states.
For a small set, such as some questions to evaluate a prompt with, a few lines hold what is needed.
What stands elsewhere, such as the requirements of the model, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the model or the function the data are for, the date or the version of the requirements, their state, and who decides on them |
| Task of the model | always | what the model takes in and what it is to give for it, and the requirements it has to meet, or where they stand |
| Data needed | always | each data set needed, with what it is used for, such as training, choosing among candidates, testing or looking into the field, what a sample in it is, and which requirement of the model it serves |
| Amount | always | how many samples of each set, and how many of each kind the model has to tell apart or that is rare, with the reason |
| Variety | always | which cases the samples have to stand for, such as groups of users, languages, places, seasons and devices, and which doubtful or rare ones have to be among them; and in which shares, where that matters |
| Quality | always | what a sample has to be to count, and how many faults the set may have, such as gaps, wrong values, wrong labels and repeated samples |
| Outputs | samples need the output the model is to give for them | what it is, who or what gives it, by which instructions, and how far those who give it have to agree |
| Test data | the model is tested on some of the data | what sets them apart from the data it learns from or was adjusted with, such as another source, another time or other people, and how they are kept apart |
| Samples seen | there are data to look at before they are gathered | which samples were looked at, how they were picked, what they showed, and what follows for the requirements |
| Sources | always | where each set is to come from, such as a store at hand, a recording, people who write or act out samples, a model that makes them up or a supplier; and for a source weighed and not taken, the reason |
| Data not to be held | the data concern people, or hold something not everyone may see | what may be held and used and on what ground, what is removed or changed, who may see the rest, and where it may be kept |
| Fairness | the model decides on people or treats groups of them differently | the groups between which its behaviour has to be balanced, and what the data have to hold for that |
| Terms of use | the data come from someone else | what the project has to be allowed to do with them, such as train, change, keep or pass on, and for how long |
| Form | a program or another party hands the data over | the format, the fields with their values, and what comes with the data, such as their origin |
| Going on | what the data show changes, or the model is to go on learning | how often or on what occasion fresh data are needed, from where, and what becomes of the older ones |
| Keeping | a rule, an agreement or the project limits how long the data are kept | until when, and who deletes them |
| Getting them | always | who gets, makes or labels what, by when, and what it takes in time or money |
| Proof | always | how one sees for each requirement that it is met, and who looks |
| Risks | it is not certain that the data can be had | what can keep them away, such as the cost, the dependence on a source or an answer that does not come, and what is done then |
| Shortfall | a requirement is not met or cannot be | which, what this means for the model, and who decided what about it |
| Changes | the requirements changed after they were agreed | what, when and why, and who was told |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Agreed: Agree
    Draft --> Dropped: Drop
    Agreed --> Agreed: Revise
    Agreed --> Met: Find met
    Agreed --> Dropped: Drop
    Met --> Agreed: Reopen
    Met --> Ended: End
    Dropped --> [*]
    Ended --> [*]
```

| State | The requirements |
|---|---|
| Draft | are being worked out, and only samples are gathered by them |
| Agreed | are what the data are collected, made, labelled or bought by |
| Met | are met by data that are there, or a shortfall was accepted |
| Dropped | were given up before the data were there, and are kept with the reason |
| Ended | ask for nothing any more, and are kept with the model |

## Transitions

Move the requirements between their states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a model needs data, or it is asked whether the data at hand are enough | a draft holding the elements known, the task of the model and the use of each set first |
| Agree | whoever decides on the model or on the means; the agent, who records it | the draft passes the checks below and is presented for the decision, or the request for the data has decided it already | the decision recorded, and those who gather, label or supply the data told |
| Revise | whoever agreed to the requirements; the agent, who records it | the gathering shows that a requirement was wrong or cannot be met, or the requirements of the model change | the change recorded with its reason, those who gather the data told, and what is already there looked at anew |
| Find met | the agent, or whoever Proof names | the data are there | the result of each requirement written down, and for each one missed the shortfall presented and accepted; where it is not accepted, the requirements stay agreed |
| Reopen | the agent | the model falls short for want of data, a fault is found in the data, or what they show or what the model has to do has changed | what is missing now written down as a change, and presented for the decision as under Agree |
| Drop | the agent, on the decision that drops them | the model is given up, or does without these data | the reason recorded, those who gather the data told to stop, and what is there already proposed for deletion or for another use |
| End | the agent | the model is taken out of use, or other requirements take the place of these | the end recorded with its date, and any regular gathering stopped |

## Work

Do the work on the requirements by the tasks of `ai-data-engineering`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the wrong answer | You should begin with the mistakes the model must not make, and ask which samples would show them or teach against them |
| Rare and costly | Set the amount of a rare kind by itself, as the total says nothing about it |
| Enough to tell | Set the amount of the test data by how sure the result has to be: a few samples cannot show a small share of errors |
| Enough to learn | Where nobody knows how many samples the model needs to learn from, say so, and have the amount settled by a trial with a part of them |
| What is there already | Before you ask for new data, look at samples of what is at hand, and say what it lacks |
| Use without training | Where a model is only prompted or bought, ask for the data to test it with, and leave out those to train it |
| Reason beside the figure | Give each figure its reason, or mark it as a guess to be corrected |
| Only what is needed | Leave out a field or a person's data that no requirement of the model calls for |
| Made up | Where samples are made up, say for which use that is good enough, and ask for real ones beside them where the test has to show how the model does in use |
| No answer | Where whoever was to give the data does not do so by the day set, present another source or the shortfall for the decision |
| Are they enough | Answer whether data at hand are enough by holding them against each requirement, and not by their number |

## Checks

Check the requirements by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the requirements, complete as Content states |
| Each serves | Check that each set and each field asked for serves a requirement of the model |
| Decidable | Check for each requirement that somebody who has the data can tell yes or no |
| Can be had | Check that the sources named can give the amount and the kinds asked for, by the samples seen |
| Test kept apart | Check that no source, person or time asked for both to teach and to test the model would let it know the answers beforehand |
| Allowed | Check what is asked for against what the project says may be held and used |
| Understood | Check that those who gather and label the data would gather and label the same from them |

## Relations

| Work product | Relation to the requirements |
|---|---|
| the requirements specification | says what the model has to do and how well, and what holds for its data as a whole, such as their protection |
| the acquired knowledge | says which kinds of cases there are in the field, which are doubtful, and how a sample is labelled |
| the data set description | tells what the data got are like, and is held against the requirements |
| the analysis report | holds what a look into the samples or the data showed |
| the acquisition plan; the request for proposal; the contract | carry the requirements to a supplier, where the data are bought or made to order |
| the project plan | holds the time and the money the data take |
| the risk record | follows a risk of the data that touches the project |
| the decision record | holds the decision on a source or a shortfall where it is recorded apart |
| the AI model description | holds the experiments that show how far the data at hand carry a model |
| the validation log; the verification report | show where the model falls short, which can reopen the requirements |
| the software test procedure | says which data a test of software without a model needs |

## Example

Where you form the requirements and the project sets no form of its own, read `references/example.md` and follow its form.
