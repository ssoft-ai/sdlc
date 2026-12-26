---
name: process-assessment-report
description: Forms and keeps the report of a process assessment - how well processes or ways of working are carried out, rated by a scale, with the evidence, the strengths, the weaknesses and what should change -, such as the result of a maturity or capability assessment, of a health check of teams, of a look at the processes of a supplier or at how ready an organization is for something, what it holds, its states, how it is checked, and an example. Use when what such an assessment has found is recorded, rated, written up, corrected or answered; when it is asked how mature a way of working is, or what a rating rests on. Not for planning the assessment, for whether set rules or a checklist are met, such as in an audit, for whether a certain change has helped, or for figures without a rating.
metadata:
  sdlc-refines: life-cycle-model-management
  sdlc-level: work-product
---

# Process assessment report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `life-cycle-model-management` for its work product, the process assessment report - "the report" below: how well the processes looked at are carried out, by the scale of the assessment, and what this means for the organization.
It takes the form the sponsor needs, such as a page, a presentation with its evidence beside it or an answer in the tracker.
The assessment data and the assessment record - the evidence, the ratings with their grounds and how they were obtained - are the part of it that grows while the assessment goes on, and may be kept apart.
The process assessment plan, the evaluation report, the process improvement report and the improvement plan are other work products.
The terms and the tasks of `life-cycle-model-management` apply to it; the rules below add what concerns the report itself.

## Before the work

1. Where the rules of `life-cycle-model-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The report lets the sponsor decide by what the work shows rather than by impression, and lets those assessed see what to keep and what to change.
It serves the outcomes processes maintained and improvements implemented.
It is read by the sponsor, by those assessed, by the quality management process, and by those who assess the next time.

## Content

Hold in the report each element below whose condition holds, complete as its last column states.
In a small assessment, an element may take a few words, and several may share a table.
An element recorded elsewhere, such as in the process assessment plan or in the list of the cases, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what was assessed, when, the date and the state of the report, who issued it, and who is to have it |
| Answer | always | in the first lines, what the assessment says to the question of the sponsor, and what has to be decided |
| Sponsor and goals | always | who commissioned the assessment, what it was to find out, and the plan it followed, by version |
| What was looked at | always | the processes with the description or the set of processes they were compared with, the projects, the teams or the parts of the organization, and how far each process was looked at |
| Course | always | who assessed and who led, who was asked or took part, when, by which method and scale and with which checklist or tool, and where this departed from the plan |
| Ratings | always | for each process and each of those assessed, the value at each level looked at, or that it was not rated, with the reason |
| Evidence | always | for each value, what it rests on, what speaks against it included, so that it can be found again, and where the evidence is kept |
| Strengths | always | what works well, and whom else it could serve; or that nothing stood out |
| Weaknesses | always | what is missing or does not work, its cause as far as it is known, and what it can lead to; or that none was found |
| Meaning for the goals | always | how far the processes serve the goals of the organization, and which goal is in danger |
| Limits | something weakens a value, or it rests on an assumption | what, and what cannot be concluded because of it |
| Something besides | the plan asked for more than the ratings | what was found on it |
| Earlier assessment | there was one | what has changed since, how far the values can be compared, and what became of its proposals |
| Proposals | always | what has to be corrected and what could be better, each with the weakness it answers and how much it matters, apart from what was found; or that nothing is to change |
| Objections | those assessed see a result otherwise | what they say, and why the result stayed or was changed |
| Decision | the sponsor has answered | what was decided on each proposal, by whom, who does it and by when |
| Corrections | the report was corrected after its issue | what, when and why |

## States

```mermaid
stateDiagram-v2
    [*] --> Gathering: Begin
    Gathering --> Gathering: Record
    Gathering --> Draft: Rate
    Draft --> Gathering: Look again
    Draft --> Issued: Issue
    Issued --> Issued: Correct
    Issued --> Answered: Answer
    Answered --> Answered: Correct
    Gathering --> Dropped: Drop
    Draft --> Dropped: Drop
    Issued --> [*]
    Answered --> [*]
    Dropped --> [*]
```

| State | The report |
|---|---|
| Gathering | holds the evidence as it comes in, and no value yet |
| Draft | holds the ratings, and is known only to those who assess and those assessed |
| Issued | is with those the plan names |
| Answered | holds what was decided on it, and is kept to compare the next with |
| Dropped | was given up with the assessment, and its evidence is kept or deleted as was settled with those who gave it |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | the agent | the plan is in force | a place for the evidence, in the order of the processes and the levels |
| Record | the agent, or whoever assesses | something was seen or said that bears on a value | it noted with where and when, as it was found and without a judgement |
| Rate | those the plan names as assessors | the evidence planned is there, or it is settled that no more can be had | a value with its grounds for each process, and what those who rated did not agree on settled by the evidence |
| Look again | the agent | a value has no evidence, or those assessed show that a fact is wrong | the evidence that is needed named, and who gets it |
| Issue | whoever leads the assessment; the agent, who hands it over | the draft passes the checks below, and those assessed could correct the facts | the report with those the plan names, and with nobody else |
| Correct | the agent, on the word of whoever leads the assessment | an error is found after the issue | the correction noted, and those who have decided by the report told what it changes |
| Answer | the sponsor; the agent, who records the answer | the sponsor has decided on the proposals | each decision recorded with who carries it out, each proposal taken passed on as an improvement, and those assessed told |
| Drop | the sponsor; the agent, who records it | the assessment is stopped | the reason recorded, and those told who gave evidence |

## Work

Do the work on the report by the tasks of `life-cycle-model-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| By the scale | Rate each process by what the scale asks for, not by comparing those assessed with each other |
| Not seen is not absent | Tell what is not done from what no evidence was found of, and rate only the former as missing |
| Both ways | Look for what speaks for a value and for what speaks against it |
| Facts to those assessed | Give those assessed the facts to correct before the issue; a value changes only with the evidence |
| No total | Do not sum up the values of different processes into a single figure |
| Not who said it | Do not tell who has said what, unless they agreed to it |
| By effect, not by level | Propose what helps a goal, and not what only raises a value |
| Good as well | Say what works well as plainly as what does not |

## Checks

Check the report by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the report, complete as Content states |
| Every process | Check that each process and level of the plan has a value for each of those assessed, or a word on why not |
| Grounds | Check that each value has its evidence, and that someone else would come to the same value by it |
| Sums | Check each figure and each level worked out against the cases and the scale |
| Follows | Check that each proposal answers a weakness, and that each weakness that endangers a goal has a proposal or a word on why not |
| Question answered | Check that the sponsor can take the decision the plan names by the report |
| Keeps its promises | Check that nothing stands in it that was promised to be kept out |

## Relations

| Work product | Relation to the report |
|---|---|
| the process assessment plan | sets the goals, the scale and the sample of the report |
| the evaluation report | tells whether criteria that have to be met are met, such as in an audit; the report tells how well a process is carried out |
| the process improvement report | tells by data what a way of working or a change of it has brought, without a scale |
| the improvement proposal | carries a proposal of the report to its decision |
| the improvement plan | plans what was decided on the report, where it is more than a small change |
| the process description; the life cycle policy and procedure | are what the processes were compared with, and can be changed after the report |
| the measurement report | gives figures the ratings can rest on |
| the reuse evaluation report | tells what a reuse program has brought; the report can tell how ready the organization is for it |
| the supplier evaluation report; the proposal | are weighed together with the report where a supplier is chosen |

## Example

Where you form the report and the project sets no form of its own, read `references/example.md` and follow its form.
