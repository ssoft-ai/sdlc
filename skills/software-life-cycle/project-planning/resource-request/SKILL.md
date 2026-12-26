---
name: resource-request
description: Forms and keeps the resource request - what a project or a service asks for from those who control it, such as people, their time, money, equipment, rooms, an environment or the help of another team, with how much, from when to when, what for, and what happens without it -, such as a mail to a manager for two more developers, a request for a budget or a question to another team for a few days of its time, what it holds, its states, how it is checked, and an example. Use when work needs people, time, money or means that someone else has to give; when such a request is written, sent, cut, granted, refused, repeated or given up; when it is asked what was requested, what came of it, or what goes back. Not for writing down what was promised, for whether people are hired or trained, for choosing or ordering from a supplier, for what an environment has to be able to do, for whether a project is started or goes on, nor for a change of the plan itself.
metadata:
  sdlc-refines: project-planning
  sdlc-level: work-product
---

# Resource request

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `project-planning` for its work product, the resource request - "the request" below: it asks those who control people, money or other means for what a project or a service needs of them.
It takes the form the project keeps its requests in, such as an issue, a mail or the page a management wants for it.
The commitment record, the project plan, the human resource management plan, the acquisition plan and the infrastructure requirements are other work products.
The terms and the tasks of `project-planning` apply to it; the rules below add what concerns the request itself.

## Before the work

1. Where the rules of `project-planning` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The request lets those who control a resource decide on it by what it brings and what is lost without it, and lets the project plan with what it really gets.
It serves the outcome resources requested.
It is read by the one who decides, by those whose people or means are asked for, and by those who keep the plan.

## Content

Hold in the request each element below whose condition holds, complete as its last column states.
For a small need, a message of a few lines holds all of it.
Where only a part is asked for, such as the reason for an amount, hold the elements that part needs.
What the plan says needs only a reference.
Answer a question on what was asked for or what came of it from the request, in a sentence.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | a title that names what is asked for and for which work, its date, its state, and an identifier where the project gives one |
| From and to | always | who asks and answers questions, and who controls what is asked for and decides on it |
| Answer by | always | the date by which the answer is needed, and what hangs on it |
| Resources | always | each resource or service asked for, those for managing risks included, with how much of it, from when to when, and where it is needed if that matters; and which matters most, where there are several |
| What it has to be | not any of its kind will do | what each has to be able to do or to have, such as a skill, a size or a model, and nothing the work can do without |
| Purpose | always | the work or the goal it serves, with the reference to the plan |
| Basis | always | what each amount rests on, such as an estimate with who made it or a price with its date |
| At hand | always | what the project has already, and why that is not enough |
| Cost | it takes money | the amount, whether once or for each period, until when, and from which budget or that it is in none |
| Reserve | a part of what is asked for is a reserve for risks | how much, for which risks, and when it goes back |
| Other work | what is asked for is used elsewhere | what has to wait for it, as far as known, and who was asked about it |
| Without it | always | what is not done, comes later or gets worse where the answer is no |
| Less or otherwise | a smaller amount, another time or another way would help too | each, with what it changes |
| Agreements | granting it changes a contract or another agreement | which one and what in it, and who has to approve that |
| Answer | it was answered | for each resource whether it is granted, granted otherwise or refused, by whom, when, on which conditions and, where it was not granted as asked, for what reason, or the reference to the commitment record; and what this changes in the plan |
| Received and returned | something was granted | for each resource when it came, whether it is what was granted, and when it went back, or that it stays |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Received: Write down afterwards
    Draft --> Submitted: Submit
    Submitted --> Submitted: Remind
    Submitted --> Draft: Rework
    Submitted --> Granted: Grant
    Submitted --> Refused: Refuse
    Granted --> Received: Receive
    Granted --> Draft: Rework
    Refused --> Draft: Rework
    Received --> Draft: Rework
    Received --> Closed: Close
    Refused --> Closed: Close
    Draft --> Withdrawn: Withdraw
    Submitted --> Withdrawn: Withdraw
    Granted --> Withdrawn: Withdraw
    Closed --> [*]
    Withdrawn --> [*]
```

| State | The request |
|---|---|
| Draft | is being formed or reworked, and nobody has to answer it |
| Submitted | waits for the answer, and no work rests on it |
| Granted | is granted as a whole or in part, and the plan can count on what was granted |
| Refused | got nothing of what it asks for, and the project looks for another way |
| Received | is met as far as it was granted, and the resources are in use |
| Closed | needs nothing more from anyone, and is kept for the next estimate |
| Withdrawn | was taken back, and is kept with the reason |

## Transitions

Move a request between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the work needs something the project does not have, or a plan names it | a draft holding the elements known, with what is still open marked |
| Write down afterwards | the agent | a resource was given on a word, without a request | what was given, by whom and until when written down, and confirmed by the one who gave it |
| Submit | whoever asks, or the agent where it was told to send it | the draft passes the checks below | the request with the one who decides, and those whose people or means it names told |
| Remind | whoever asks | the date for the answer passes without one, or comes near | the one who decides asked again with what is at stake by now, or whoever stands above them asked, and the plan changed where the date it hangs on cannot hold |
| Rework | the agent, for whoever asks | the one who decides wants to know more, the need or its date changes, what was granted does not come or does not serve, or it is to be asked for again after a refusal | what has changed noted, and those who relied on the former text told |
| Grant | the one who controls the resource; the agent, who records it | the one who controls the resource says yes to all of it or to a part | the answer for each resource recorded, and the plan brought in line with it, a part refused included |
| Refuse | the one who controls the resource; the agent, who records it | the one who controls the resource says no to all of it | the reason recorded, and the way the work goes without it put to whoever decides on the plan |
| Receive | the agent, on the word of whoever uses the resource | what was granted has come | the day entered, what came compared with what was granted, and each difference told to the one who gave it |
| Close | the agent | the resources are used up, have gone back or stay for good, or the project does without what was refused | what went back entered, with what came out otherwise than estimated, and the one who gave it told that they are no longer needed |
| Withdraw | whoever asks | the need is gone or is met otherwise | the reason recorded, the one who decides told, and what had already come given back |

## Work

Do the work on the request by the tasks of `project-planning`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Real lack | Before you ask for more, find out whether the work lacks this, or a decision, a tool or a smaller scope |
| Right address | Send the request to the one who can grant it; where someone's time is asked for, ask both the person and whoever leads them |
| One who decides, one request | Put what the same person decides on into a single request, and what others decide on into requests of their own |
| From the plan | Take amounts and dates from the plan or an estimate, and mark each one that is a guess |
| Reserve in the open | Name a reserve as such, and do not hide it in the amounts |
| Need, not name | Describe what the work needs, and name a person only where nobody else would do or the person has been asked |
| What is lost | Say what a refusal costs, by its true size, and what it does not touch |
| In time | Ask early enough that the answer, the way to the resource and its introduction fit before the day it is needed |
| Not counted yet | Mark in the plan what is asked for and not granted, and direct no work by it |
| Private matters | Leave out why someone is away, what someone earns and how someone works |
| Back early | Give back what is no longer needed at once, and not at the end of the time granted |

## Checks

Check the request by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the request, complete as Content states |
| Can be decided | Check that the one who decides can say yes or no to each resource by the first lines, without asking back |
| Adds up | Check the sums, the periods and the amounts against what they rest on |
| Agrees with the plan | Check that the amounts, the dates and the purpose are those of the plan in force or of the change proposed to it |
| Fits before the need | Check that between the date of the answer and the day of the need there is time enough for what lies between |
| Each one answered | After the answer, check that each resource has one, and that the plan counts on nothing beyond it |

## Relations

| Work product | Relation to the request |
|---|---|
| the project plan | says what the work needs and when, and takes up what was granted |
| the project authorization record | gives a project its means at its start; the request asks for what it lacks beyond them |
| the commitment record | holds what was promised on the request, with its terms, where the answer in the request is not enough |
| the human resource management plan | says how people are found who are not there; the request asks for people for a certain work |
| the personnel record | says how much of a person's time is taken |
| the acquisition plan | says how something is chosen and bought once the money is granted |
| the infrastructure requirements | say what an environment or a tool has to be able to do |
| the organizational structure description | says who decides on which people and which money |
| the risk record | holds the risk a reserve is for, and the risk that a resource does not come |
| the change request | asks for the change of the plan or of an agreement that the answer makes necessary |

## Example

Where you form the request and the project sets no form of its own, read `references/example.md` and follow its form.
