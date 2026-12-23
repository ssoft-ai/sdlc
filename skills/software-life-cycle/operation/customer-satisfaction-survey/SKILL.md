---
name: customer-satisfaction-survey
description: Forms and keeps the customer satisfaction survey - whom to ask how content they are with a product or a service, what to ask, how and when, and how the answers are read -, such as a questionnaire, the guide of an interview or a rating inside the product, what it holds, its states, how it is checked, and an example. Use when it is to be found out what users or customers think of a product, a release or the support; when the questions, the group asked or the timing are set or changed; when answers are few, or cannot be compared with those of an earlier survey. Not for trying the product with users, answering a complaint, nor for the measurements of the running service.
metadata:
  sdlc-refines: operation
  sdlc-level: work-product
---

# Customer satisfaction survey

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `operation` for its work product, the customer satisfaction survey - "the survey" below: the questions put to customers on how content they are, with the way they are put and evaluated.
It takes the form the customers are reached by, such as a form on the web, a mail, a talk or a rating in the product.
The customer satisfaction data are the answers.
The customer satisfaction report, which tells what the answers show, is an evaluation report.
The validation procedure and the customer support procedure are other work products.
The terms and the tasks of `operation` apply to it; the rules below add what concerns the survey itself.

## Before the work

1. Where the rules of `operation` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The survey lets the project learn what its customers think in a way that leads to something and can be repeated.
It serves the outcome customer supported.
It is read by those asked, by those who ask and evaluate, and by the quality management process.

## Content

Hold in the survey each element below whose condition holds, complete as its last column states.
Where only a part is asked for, such as the questions, hold the elements that part needs.
An element recorded elsewhere, such as in an earlier survey of the series, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Purpose | always | what the project wants to know, and what it will decide by the answers |
| Subject | always | the product, the version or the service asked about, and the period the answers are to cover |
| Asked | always | who is asked, how they are chosen, and, where the decision depends on it, how many answers are needed |
| Questions | always | each question as the asked see it, with the answers to choose from where there are any |
| Way | always | how the asked are reached, in which language, and who asks |
| Time | always | when they are asked, and until when they can answer or that it stays open |
| Introduction | the asked need to know more than the question tells | what the asked are told: who asks, why, how long it takes, and what happens with the answers |
| Data on persons | the answers can be traced to a person | what is kept, who sees it, and how long |
| Evaluation | always | how and when the answers are put together, such as by which measure and which groups, and with what they are compared |
| Low return | fewer answers than needed can come in | what is done then |
| Following up | an answer can call for an action, such as an unhappy customer | who takes it up |
| Feedback | the asked are told the result | what they are told, and when |
| Series | the survey is repeated | how often, and which questions stay the same |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Ready: Make ready
    Ready --> Draft: Rework
    Ready --> Open: Open
    Open --> Closed: Close
    Draft --> Dropped: Drop
    Ready --> Dropped: Drop
    Closed --> [*]
    Dropped --> [*]
```

| State | The survey |
|---|---|
| Draft | is being formed |
| Ready | has passed the checks below and can be sent |
| Open | is with the asked, and its questions are not changed |
| Closed | takes no more answers, and is kept with what was asked |
| Dropped | was given up before anyone was asked |

## Transitions

Move the survey between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | it is to be found out how content customers are, or the next survey of a series is due | a draft holding the elements known |
| Make ready | the agent | each element whose condition holds stands in the draft | the checks below passed |
| Rework | the agent | a change of the survey is needed before it is opened | the parts it concerns open to change |
| Open | the party that answers for the contact with the customers; the agent, who records the decision | the survey is ready and is presented for the decision | the decision recorded, and the asked reached |
| Close | the agent | the time to answer has ended, or the survey is stopped | the answers and what was asked kept, and the evaluation begun or the reason for none recorded |
| Drop | the agent, on the decision that drops it | the survey is no longer wanted | the reason recorded |

## Work

Do the work on the survey by the tasks of `operation`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Only what is used | Ask only what the project would act on |
| One thing | Ask in a question for a particular thing, not for things that can be answered differently |
| No leading | Word a question so that it does not suggest its answer |
| Room for more | You should leave a question open, so that the asked can say what you did not think of |
| Those who left | You should ask also those who stopped using the product or complained |
| What is known already | You should look first at what the requests, the complaints and the use of the product already tell |
| Tried | You should have someone outside the project fill it in before it is sent |
| Not too often | You should keep a pause between surveys of the same people |
| Same questions | Where the survey is compared with an earlier one, keep the wording and the scale of the questions compared |

## Checks

Check the survey by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the survey, complete as Content states |
| Each question used | Check that each question serves the purpose |
| Understood | Check that the questions use the words of the asked |
| Fair choice | Check that the survey reaches those likely to be unhappy, or names whom it does not reach |
| Promise kept | Check that what the introduction says of the answers is what is done with them |

## Relations

| Work product | Relation to the survey |
|---|---|
| the evaluation report | tells what the answers show, as the customer satisfaction report |
| the customer support procedure | takes up what an answer asks for |
| the service report | names the result |
| the validation report | tells whether users can do their work with the product, which being content does not show |
| the modification request; the improvement opportunity | ask for a change of the product or of the way of working the answers lead to |

## Example

Where you form the survey or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
