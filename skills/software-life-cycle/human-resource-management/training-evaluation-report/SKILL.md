---
name: training-evaluation-report
description: Forms and keeps the training evaluation report - what a course, a workshop, an onboarding or a whole training program has brought, whether those trained now do the work, what they say of it, what it has cost and what should change -, the analysis of feedback forms included, what it holds, its states, how it is checked, and an example. Use when a training is looked back on; when feedback forms for one are made or evaluated; when it is asked whether a training was worth its time and money, why people still cannot do something after it, or whether to repeat, change or drop it. Not for planning a training, for the material it uses, for who has learned what, for judging a person, nor for whether a change of the way of working has helped.
metadata:
  sdlc-refines: human-resource-management
  sdlc-level: work-product
---

# Training evaluation report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `human-resource-management` for its work product, the training evaluation report - "the report" below: what a training has brought to those trained and to their work.
It takes the form the organization keeps such results in, such as a page beside the training plan, a comment on its issue or a table of several trainings.
The feedback forms and their analysis are a part of it.
The training plan, the training record, the personnel evaluation record and the process improvement report are other work products.
The terms and the tasks of `human-resource-management` apply to it; the rules below add what concerns the report itself.

## Before the work

1. Where the rules of `human-resource-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The report lets those who pay for a training or give it decide whether to repeat it, change it or drop it, by what it has brought and not by whether it was liked.
It serves the outcomes people provided and skills developed.
It is read by those who planned, gave and paid for the training, by those who took part, and by whoever plans the next one.

## Content

Hold in the report each element below whose condition holds, complete as its last column states.
For a session of an hour, a few sentences are enough.
Where only a part is asked for, such as the analysis of the forms, hold the elements that part needs.
An element recorded elsewhere, such as in the training plan, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | which training, when it was given and by whom, the date of the report, its state, and who evaluated for whom |
| Main result | always | in the first lines, whether the training has brought what it was to bring, and what is proposed |
| Goals | always | what those trained were to be able to do, and what this was to change in the work; or that nothing was set beforehand |
| Part taken | always | how many were to take part, how many did and how many finished, from which groups or roles, and why others stayed away as far as is known |
| Learned | always | for each goal how many reached it, and by what this was seen |
| Done at work | always | what those trained now do that they could not or did not do before, since when, and how one knows; or when this will be looked at |
| Other causes | something beside the training can have brought about the change | each, and how far it can be told apart |
| Way of teaching | always | what in the content, the order, the material, the time and the teaching has helped, and what has not |
| Forms | those who took part were asked | the questions, when they were asked, how many answered of how many, what the answers say for each question, and what was said more than once or against the rest |
| Other voices | someone who taught, or who works with those trained, was asked | what they say |
| Costs | always | the time and the money spent, that of those who learned and taught included, beside what was planned |
| Worth | always | what the effect is worth beside the costs, and beside another way that was at hand |
| Program | trainings that belong together are evaluated | each beside the others by the same measures, which need none of them meets, and where they overlap |
| Still missing | a goal was not reached, or the work showed a further need | what, for how many, and what is done about it |
| Earlier report | this training was evaluated before | what has changed since, and what became of what was recommended |
| Basis | always | where the figures come from, and what they do not show, such as with a small group |
| Recommendations | always | what should stay, change or end, each with its reason, and who decides on it |
| Decision | those who decide have answered | what they decided, and who does it by when |
| Corrections | the report was changed after its issue | what, when and why |

## States

```mermaid
stateDiagram-v2
    [*] --> Gathering: Begin
    Gathering --> Gathering: Ask
    Gathering --> Draft: Evaluate
    Draft --> Issued: Issue
    Issued --> Issued: Look again
    Issued --> Issued: Correct
    Issued --> Answered: Answer
    Answered --> Answered: Look again
    Answered --> Answered: Correct
    Gathering --> Dropped: Drop
    Draft --> Dropped: Drop
    Issued --> [*]
    Answered --> [*]
    Dropped --> [*]
```

| State | The report |
|---|---|
| Gathering | is not written yet; what it needs is asked and noted |
| Draft | is being formed from what was gathered |
| Issued | is with those who decide on the training |
| Answered | holds what they decided, and is kept to compare the next with |
| Dropped | was given up, as nobody is going to decide by it |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | the agent | a training is to be evaluated, at best before it begins | it is settled what is compared, what is asked, when and of whom, and how things stood before is noted as far as it is known |
| Ask | the agent, or whoever teaches | the training ends, or the time has come to see what is done at work | the answers with the one who evaluates, and nobody else |
| Evaluate | the agent | the answers are in or their date has passed, or a decision on the training waits for it | a draft holding the elements known |
| Issue | the agent | the draft passes the checks below, and those who can be recognized in it have seen it | the report with those who decide, and what it says told to those who took part |
| Look again | the agent | the effect at work can be seen better than at the issue | what was found added with its date, and those told whom it makes decide otherwise |
| Correct | the agent | an error is found after the issue | the correction noted, and those who decided by the report told |
| Answer | those who decide on the training; the agent, who records the answer | they have the report | the decision recorded, and the training plan and the material changed by it |
| Drop | the agent, on the decision that drops it | nobody is going to decide by it | the reason recorded |

## Work

Do the work on the report by the tasks of `human-resource-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Before it begins | You should settle before the training what it is judged by, and note how things stand then |
| Work, not mood | Do not take content participants for proof that something was learned, nor something learned for proof that it is used |
| Asked twice | You should ask right after the training about the training, and some weeks later about its use at work |
| Few questions | Ask only what can change a decision, and leave room for a word of their own |
| Free to answer | Say before you ask who reads the answers and when they are deleted, delete them then, and collect them without names where people could hold back |
| Small groups | Where someone can be recognized in a small group, give their answer only with their agreement |
| The silent ones | Say how many did not answer or did not finish, and do not count them as content |
| The training is judged | Judge the training and not those who took part; what a single person has learned belongs to the training record |
| Still cannot | Where people cannot do the work after a training, ask whether they lack the occasion, the time or a tool before you propose more training |

## Checks

Check the report by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the report, complete as Content states |
| Each goal | Check that each goal has a result, one that was missed included |
| Shown | Check that what is said on the effect rests on work done, and not on answers alone |
| Adds up | Check that the numbers of those who took part, reached a goal and answered agree, and that the costs add up |
| Fair to the forms | Check that the summary of the forms also gives what was said against the training |
| Nobody laid open | Check that nobody can be recognized who has not agreed to it |
| Follows | Check that each recommendation follows from something the report has found |

## Relations

| Work product | Relation to the report |
|---|---|
| the training plan | sets the goals the report judges by, and is changed by the decision on it |
| the training record | holds what each person has learned, from which the report takes its numbers |
| the training documentation | is what the report says should change |
| the personnel evaluation record | judges the work of a person; the report judges the training |
| the human resource management plan | takes up a need the training has not met |
| the process improvement report | tells whether a change of the way of working has helped, of which a training can be a part |
| the knowledge management record | holds a lesson others can use |

## Example

Where you form the report and the project sets no form of its own, read `references/example.md` and follow its form.
