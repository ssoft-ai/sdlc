---
name: customer-request
description: Forms and keeps the customer request - what a customer or a user asks for, reports, wishes, complains about or praises, with who it is, what it holds up, who answers and what became of it -, such as a support ticket, a service request, a complaint or a note of a call to support (support record), what it holds, its states, how it is checked, and an example. Use when a mail, a call or a message of a customer is taken down, sorted, passed on, answered or closed; when a customer is dissatisfied, disputes an answer or wants something put right; when a customer orders a document, an account, information or a new development; when it is asked where a customer's matter stands. Not for how support is organized in general, for a bug or a feature request as the developers take it up, for the account of an outage, for a tender to be answered with an offer, nor for questions put to customers.
metadata:
  sdlc-refines: operation
  sdlc-level: work-product
---

# Customer request

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `operation` for its work product, the customer request - "the request" below: what a customer or a user turned to the project with, and what became of it.
It takes the form the project keeps such matters in, such as a ticket made from a mail, or an entry someone writes after a call.
A service request, a complaint, a word of praise and a support record are this work product too, and so is a request of a colleague who uses the service inside the organization.
The customer support procedure, the problem report, the incident report, the modification request and the request for proposal are other work products.
The terms and the tasks of `operation` apply to it; the rules below add what concerns the request itself.

## Before the work

1. Where the rules of `operation` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The request sees to it that the customer gets an answer, and lets whoever takes it up go on without asking the customer again.
It serves the outcome customer supported.
It is read by those who answer it, by those it is passed to, and later by those who look at what customers ask for.

## Content

Hold in the request each element below whose condition holds, complete as its last column states.
What the tracker or the mail shows by itself, such as a date, need not be written again.
For a small question, the question and the answer are enough beside that.
Where a user files a problem report or a modification request and is answered in it, no customer request is needed beside it.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | a title that names the matter, a number or another means to find it, and its state |
| Customer | always | who asks and for which organization, how they are reached, and who they are to the project, such as the acquirer, a user or a colleague |
| Matter | always | what the customer asks for, reports or is dissatisfied with, as they said it, and by when they need it |
| Reason | it does not show in the matter | what the customer wants to reach |
| Kind | always | what is wanted, such as an answer, something done, something that fails put right, something new, a document, or a complaint heard |
| Product | a product or a system is concerned | which, its version, how it is set up at the customer, and which other systems are touched |
| Effect | always | what the customer cannot do meanwhile, or that nothing is held up |
| Priority | always | how soon it is taken up, by the rule of the support procedure where there is one |
| Dates | always | when it arrived, when it was taken up, by when an answer is due, and, once it is so, when the answer was checked and when the request was closed |
| Responsible | always | who answers for it now, and each one it was passed to, with when and why |
| Requirements | the answer has to meet something set beforehand | what, such as a term of the agreement or a rule of the customer |
| Material | something came with it | what, where it is kept, and who may see it |
| Expectation missed | it is a complaint, or reports something that fails | what the customer was told or could expect, and what happened |
| Cause | it was looked for | what it is, or that it is not known, and whether the fault was known before |
| What was done | always | each step and each answer to the customer, with who and when, a way around the matter included |
| Dispute | the customer and the project see it differently | what each holds, what was offered, who decides, and to whom the customer can turn next |
| Related | something else takes up the matter or bears on it | the reference, such as to a problem report, a modification request or an earlier request |
| Settled when | it does not follow from the matter | what the customer counts as an end |
| Outcome | it is closed | what came of it, such as done, explained, declined with the reason or withdrawn, and what the customer said to it |

## States

```mermaid
stateDiagram-v2
    [*] --> Received: Record
    Received --> InWork: Take up
    InWork --> InWork: Pass on
    InWork --> Waiting: Wait
    Waiting --> InWork: Resume
    InWork --> Answered: Answer
    Answered --> InWork: Reopen
    Answered --> Closed: Close
    Received --> Closed: Set aside
    InWork --> Closed: Set aside
    Waiting --> Closed: Set aside
    Closed --> InWork: Reopen
    Closed --> [*]
    InWork: In work
```

| State | The request |
|---|---|
| Received | is recorded, and nobody has taken it up yet |
| In work | is with someone who answers for it |
| Waiting | cannot go on until the customer or someone else has done something |
| Answered | has its answer, and the customer has not yet said whether that settles it |
| Closed | is settled, or was set aside, and is kept with its outcome |

## Transitions

Move the request between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Record | whoever the customer turned to, or the agent | a customer or a user turns to the project, by whatever way | the matter written down, and the customer told that it has arrived and when they will hear |
| Take up | whoever the support procedure names; the agent, where the user has it answer | the request is received | someone answers for it, its kind, its effect and its priority are set, and what is missing is asked for |
| Pass on | whoever answers for it | someone else has to act or decide, or a day named cannot be kept | the other one has taken it, and the customer told where a day or the person to turn to changes |
| Wait | whoever answers for it | nothing can be done before the customer or someone else acts | what is awaited, from whom and until when noted, with what is done if it does not come |
| Resume | whoever answers for it | what was awaited is there, or the time for it has passed | the next step noted |
| Answer | whoever answers for it | the matter is done, explained or decided | the answer with the customer, and recorded |
| Reopen | whoever hears of it | the customer is not content with the answer, or the matter comes back | the reason noted, and someone answering for it again |
| Close | whoever answers for it; for a complaint, whoever decides on complaints | the customer agrees or leaves it at that, says nothing within the time the support procedure or the answer names, or has the answer of the last one to turn to in the project | the outcome recorded |
| Set aside | whoever answers for it | the matter stands in another request already, is withdrawn, or is not one for the project | the reason or the other request noted, and the customer told, except where nobody asked for anything, such as with advertising |

## Work

Do the work on the request by the tasks of `operation`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| As they said it | Write down what the customer said, and set apart from it what you make of it |
| What it is for | Where the customer names a solution, ask what it is to do for them before you judge it |
| Asked at once | Ask for all that is missing in a single message |
| Matters apart | You should record matters that are answered apart as requests of their own, each naming the others |
| Asked before | Look for earlier requests and known problems on the same matter before you answer |
| Promise | Name a day or a result to the customer only after whoever has to bring it has agreed |
| Day in danger | Tell the customer that a day will not be kept before it has passed, with the new one |
| A single voice | Have the customer hear from whoever answers for the request, and let others add to the answer through them |
| Open until told | Where another item takes up the matter, such as a problem report, keep the request open until the customer has heard what came of it |
| Complaint | Treat it as a complaint where the customer is dissatisfied with how the project served them, whatever word they use, and have someone look into it who had no part in the matter |
| What went wrong | In the answer to a complaint, say what went wrong and what is different from now on, before you explain it |
| Declined | Where the answer is no, give the reason and what the customer can do instead |
| Secrets | Take out of the request each password, key and data of a person that the answer does not need |
| Vulnerability | Where the matter shows that someone can see or change what they should not, move it at once to where such things are kept in confidence |

## Checks

Check the request by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the request, complete as Content states |
| Can be taken over | Check that someone who has not spoken with the customer could go on from it |
| All answered | Check that each question of the customer has its answer |
| Kind | Check that no complaint is entered as a question, and no wish as something that fails |
| Dates kept | Check that no day named to the customer has passed without a word to them |
| Nothing hangs | For a closed request, check that each item it refers to is settled, and that the customer knows the result |
| Secrets gone | Check that the request holds nothing its readers may not see |

## Relations

| Work product | Relation to the request |
|---|---|
| the customer support procedure | says how requests are received, sorted, answered and closed |
| the service level agreement; the contract | say what the customer may ask for, and by when an answer is due |
| the service catalog | names what can be asked for |
| the problem report | takes up something that does not work as it should |
| the incident report | tells of a failure that many requests can come from |
| the modification request | takes up a need for a change of the product |
| the request for proposal | asks for offers, by criteria its sender sets |
| the user documentation | takes up the answers often asked for |
| the customer satisfaction survey | asks customers; the request is what they bring up themselves |
| the service report | counts the requests and the complaints of its period |

## Example

Where you form the request and the project sets no form of its own, read `references/example.md` and follow its form.
