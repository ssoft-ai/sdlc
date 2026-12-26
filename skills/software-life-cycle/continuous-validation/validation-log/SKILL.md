---
name: validation-log
description: Forms and keeps the validation log - what each check of an AI model in use showed, with the time, the version of the model, the inputs, outputs or test data looked at, the values and their limits, each deviation and what was done and decided about it -, such as a page with an entry a month on a classifier, the file a monitoring job writes or the note of a single check of a model behind an API, what it holds, its states, how it is checked, and an example. Use when a deployed model is checked for drift, accuracy or odd answers and the outcome is written down; when it is asked since when a model has been getting worse, when it was last checked or why it was retrained, rolled back or left alone; when a provider has changed the model behind an API; when a deviation waits for a decision, or a check was missed. Not for settling what is watched and by which limits, for tests before a model is put into use, for the figures of a service or a team, for a fault of other software, nor for a trial with users.
metadata:
  sdlc-refines: continuous-validation
  sdlc-level: work-product
---

# Validation log

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `continuous-validation` for its work product, the validation log - "the log" below: what the checks of a model in use found, one after the other, and what came of it.
It takes the form the project defines, such as a page with a table and an entry for each check, a file a job writes to or the comments of an issue.
What a job records by itself belongs to the log and is not written again.
The measurement plan, the test log, the measurement report and the validation report are other work products.
The terms and the tasks of `continuous-validation` apply to it; the rules below add what concerns the log itself.

## Before the work

1. Where the rules of `continuous-validation` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The log shows whether a model still does what it was put into use for and since when it does not, so that whoever decides on it decides on values and not on an impression.
It serves the outcomes results logged and maintenance decision enabled.
It is read by whoever decides on the model, by those who maintain it or refresh its data, and by those who evaluate its quality.

## Content

Hold in the log each element below whose condition holds, complete as its last column states.
What is the same for each check, such as what the model is compared with, stands once, above the entries.
A single check of a small model needs a line or a few, where each element whose condition holds stands in them.
In the answer to a question about the model in use, give the value with its day, the version checked and what it is compared with; where nothing was checked, say so, and not that all is well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the model and the product or the task it serves, who keeps the log, and for each entry the day or another name it is referred to by |
| Occasion | always | why the check was made, such as its set time, an odd answer or a change made by the provider |
| Time | always | when the check was made, and the period the inputs and the outputs looked at come from |
| Version | always | the version of the model that ran in the period, with what goes with it, such as a prompt, a threshold or a rule around it; for a model of another provider the version it names, or that it names none |
| Compared with | always | what the values are held against, such as the training data, a check made when the model worked well or a requirement, by version or day; and the limits, or where they stand |
| Data checked | always | which inputs, outputs or test data were looked at, how many, how they were chosen, and which version a test set has |
| Values | always | each value watched, with its limit where one is set, and beside earlier ones where there are any |
| Performed by | always | who made the check, or the job that did, and who judged where a person had to say what was right |
| Not checked | something that is watched was not checked, or a check was not made at its time | what, why, and when it is made up for |
| Circumstances | something happened in the period that can bear on the values | what and when, such as a release, new users, a holiday or an outage |
| Deviations | always | each deviation with how far it goes and whether it is significant; or that there was none |
| Example | a wrong output says more than the values do | the input and the output, without anything not everyone who reads the log may see |
| Cause | there was a deviation that counts | what it comes from, such as drift of the inputs, a change of what is wanted, faulty data or a failure of the system, and how that was found; or that it is not known yet |
| Measures at once | something was done until the model is right again, by a person or by the system itself | what, from when to when, and by whom or by which threshold, such as a guardrail, a switch to a safe model or a rollback |
| Decision | an update of the model was weighed, or something else was to be decided on it | what was proposed, the values it rests on, who decided what and when; or that it is open, who is asked and by when |
| Followed by | something else goes on from the entry | the reference to it, such as a change request, a problem report or a new version of the data |
| Outcome | something was done about a deviation | whether the values are right again, by which later check |
| Overview | the log holds more entries than a reader takes in at a glance | the values over time with the versions of the model, so that a slow change shows |
| Corrections | an entry was corrected or declared void | what stood there, what is right, when and why, and who was told |

## States

The states below belong to an entry, which is the record of a single check.
The log takes the entries one after the other and stays open as long as the model is in use; its last entry tells when the model was taken out of use, and what is still open then.

```mermaid
stateDiagram-v2
    [*] --> Running: Begin
    Running --> Closed: Close
    Running --> Open: Report
    Open --> Open: Carry on
    Open --> Closed: Settle
    Closed --> Open: Reopen
    Open --> Open: Correct
    Closed --> Closed: Correct
    Open --> Void: Declare void
    Closed --> Void: Declare void
    Closed --> Disposed: Dispose
    Void --> Disposed: Dispose
    Disposed --> [*]
    Disposed: Disposed of
```

| State | The entry |
|---|---|
| Running | is being written while the check is made, and nothing is concluded from it yet |
| Open | tells of a deviation that counts, and of which it is not yet settled what is done or whether it has helped |
| Closed | tells of a check without a deviation that counts, of a deviation that is settled, or of one that another entry carries on |
| Void | shows nothing about the model, such as where the wrong version or wrong data were looked at, and is kept with the reason |
| Disposed of | is no longer kept, as its time is over |

## Transitions

Move an entry between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | the agent, or the job that makes the check | the time of a check has come, or something gives reason for one, such as an odd answer | the occasion, the version of the model and the data looked at noted |
| Close | the agent, or the job | the values are there or the check cannot go on, and no deviation counts, or only one that another entry carries on already | the values entered, what was not checked with its reason, and the entry named that carries a deviation on |
| Report | the agent, or the job | a deviation counts that no other entry carries on, or it is not clear whether it counts | the deviation entered, and whoever decides on the model told on the same day, with what was done at once |
| Carry on | the agent | something about the deviation becomes known, is done or is decided, or a day set for it has passed without an answer | what is new entered with its day; without an answer, whoever decides asked again, and it noted what holds until then |
| Settle | the agent | a later check shows the values right again, whoever decides on the model leaves it as it is, or the model is taken out of use | the outcome entered with the reference to the later check or with the reason, and what was done at once ended or kept on by decision |
| Reopen | the agent | a closed entry turns out to tell of a deviation that counts, or what was done has not helped | the reason entered, and those told who relied on the entry |
| Correct | the agent, on the word of whoever made the check | something in the entry is wrong, and it is known what is right | the correction beside what stood there, and those told who relied on it |
| Declare void | whoever answers for the check; the agent, who records it | the check turns out to have looked at another version or at wrong data | the reason entered, those told who relied on it, and the check made again |
| Dispose | the agent, by the time the project sets for it | the time is over, and no open entry or decision rests on it | the entry and its data removed, its line in the overview kept |

## Work

Do the work on the log by the tasks of `continuous-validation`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Good checks too | Give the values of a check that found nothing as fully as those of any other, as only the row of them shows when a change began |
| A check not made | Enter a check that was missed, and do not fill the gap with a guess |
| The version that ran | Take the version from what answered in the period, and not from what was meant to be in use |
| What was right | Where a person judges the outputs, have them judge without seeing what the model said, where that can be done, and say in the entry where it was not |
| Few cases | Where a period holds few cases, give the counts beside a share or in place of it, and look at each wrong one by itself |
| Same measure | Where a value is worked out in another way or against other test data than before, say so, and give both for a time where they are to be compared |
| Better or worse | Where values are better than before, look for the cause as well, as easier cases or a fault of the check can make them so |
| Seen before judged | Enter what was seen before what you take for its cause |
| Nobody decides | Where a decision does not come, leave the entry open, keep up what was done at once, and name the open entry in each later one |
| Model of another provider | Keep the inputs of a check, so that the same ones can be put to the next version |
| Nothing that must not be read | Leave data on people and secrets out of the log, and refer to the place that is protected |
| Since when | Answer such a question from the entries with the last good and the first bad value, and say what changed in between |

## Checks

Check the log by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the log, complete as Content states |
| No gap | Check that each check due by the measurement plan has an entry |
| Values and limits | Check that each value beyond its limit is named as a deviation, and that each limit is the one in force |
| Figures | Work out some values anew from the data checked |
| Followed up | Check that each open entry has somebody who acts on it and a day, and that each closed one with a deviation has an outcome, a reason or the entry that carries it on |
| Enough to decide | Check that whoever decides can see from the entry how large the deviation is, what it does to the users and what can be done |
| Versions | Check that each change of the model since the last entry shows in the log |

## Relations

| Work product | Relation to the log |
|---|---|
| the measurement plan | sets what is watched of the model, how often, by which limits and what is done then |
| the data set description | tells of the training data and the test data the values are compared with |
| the acquired knowledge | holds the rules by which it is judged whether an output is right, and is put in doubt by a wrong one |
| the change request | asks for the update of the model, and refers to the entry |
| the problem report | takes up a deviation that comes from something else than drift |
| the data requirements | are opened again where the model needs other data |
| the AI model description | says how the version in use was built and where it is known to err, and takes in a limit the log shows |
| the test log; the verification report | hold the tests of a version before it is put into use, with which later values can be compared |
| the measurement report; the service report | tell how a team, a product or a service did; they may take values from the log |
| the incident report | tells of harm the model did in use, and rests on the log |
| the decision record | holds a decision on the model where it is recorded apart |
| the validation report | tells whether users can do their work with the product; the log tells whether its model keeps working |

## Example

Where you form the log and the project sets no form of its own, read `references/example.md` and follow its form.
