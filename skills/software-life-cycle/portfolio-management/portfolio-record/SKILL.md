---
name: portfolio-record
description: Forms and keeps the portfolio record - which projects an organization has under way, proposed, paused, turned down or closed, in which order they come, what each gets of the money and the people, by which criteria they are judged, and what was decided on them, when and why -, the portfolio management methods and the list of ideas for projects included, what it holds, its states, how it is checked, and an example. Use when it is asked what we are working on as a whole, which idea comes next or why one was turned down; when ideas or projects are scored and ranked; when a project is proposed, chosen, paused, stopped or closed and it is written down; when a budget or people are shared out among projects; when it is settled how projects are compared. Not for whether a single need calls for a product, for the status of the work inside a project, for the choice of a design or a tool, for the goals of the organization, for the authority a project is started with, nor for the backlog of a product.
metadata:
  sdlc-refines: portfolio-management
  sdlc-level: work-product
---

# Portfolio record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `portfolio-management` for its work product, the portfolio record - "the record" below: all projects side by side, and what was decided on them.
It takes the form the organization defines, such as a page with a table, a board with a card for each project, or a sheet with the decisions below it.
The portfolio management methods, the list of the projects and the decisions on them are parts of it, and may stand in different places.
The organization strategy, the project authorization record, the progress report and the decision record are other work products.
The terms and the tasks of `portfolio-management` apply to it; the rules below add what concerns the record itself.

## Before the work

1. Where the rules of `portfolio-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The record keeps the organization from beginning more than it can finish, and from weighing the same idea anew each year.
It serves the outcomes opportunities qualified, projects defined, resources allocated, authority defined, projects sustained, projects redirected or terminated, and projects closed.
It is read by whoever decides on the projects, those who lead them, those whose idea waits for an answer, and those who share out money and people.

## Content

Hold in the record each element below whose condition holds, complete as its last column states.
For a single project, a page with its state and the decisions on it is enough.
For a few projects of a small team, leave out categories and figures nobody chooses by.
The elements down to Reason concern a single project, the others the record as a whole.
What is told of a project elsewhere, such as in its assessment or its plan, needs only a line and the reference.
Answer a question on what is planned or was turned down from the record, with its date and its reason.

| Element | Required where | Complete when it holds |
|---|---|---|
| Project | always | its name, what it is to bring, which goal of the organization it serves, and who leads it or proposed it |
| State | always | one of the states below, since when, and what happens next, with a day or an event |
| Evaluation | the project is proposed, or was looked at again | its goals and results, its benefits, its cost, its risks and what stands in its way, and how likely it is to succeed, or where these stand, judged by the methods in force |
| Priority | there are more projects than can be carried out at a time | its place among the others, and what puts it there |
| Latest assessment | the project is under way or paused | how it stands and whether it is still worth it, with the date |
| Share | the project was granted something | the money and the people it has, and how much is used |
| Dependencies | it needs another project or the same people, or another needs it | which, and what follows for the order |
| Reason | it is waiting, paused, to be stopped, not recommended, or closed without being finished | why, and what would have to change for it to be looked at again |
| Identification | always | whose projects it holds and what is not counted as one, who keeps it, who decides, and as of when it holds |
| Methods | projects are compared or judged | the criteria and what counts how much, how one comes to a judgement, what a project has to reach, and who decided on them and when |
| Rules that apply | a rule or a document binds the management of the portfolio | which |
| Categories | projects differ so much that they are not judged alike | the categories, and the measures and values of each |
| Importance | there are more projects than can be carried out at a time | the measure by which the projects are set in order, taken together from the single ones, for how important each is and how worthwhile its cost |
| Division of the means | money or people are shared among projects | how much there is, how much each project gets, what is kept free, and that it adds up |
| Decision | a decision was taken on a project, on the make-up or the order of the portfolio, on its means or its methods | what was decided, by whom, when, on what grounds, against which recommendation where there was one, and who was told |
| Change asked for | someone asks for a change of the portfolio as a whole | what, by whom, why, and how it was answered |

## States

The states are those of a project in the record.
The record itself is kept as long as the organization has projects, and an entry as long as someone may propose the same again.

```mermaid
stateDiagram-v2
    [*] --> Potential: Enter
    [*] --> UnderWay: Enter what runs
    Potential --> Waiting: Ask for more
    Waiting --> Potential: Complete
    Potential --> Recommended: Recommend
    Potential --> NotRecommended: Turn down
    Waiting --> NotRecommended: Turn down
    Recommended --> UnderWay: Start
    Recommended --> Potential: Put back
    Recommended --> NotRecommended: Turn down
    NotRecommended --> Potential: Look again
    UnderWay --> UnderWay: Assess
    UnderWay --> Paused: Pause
    Paused --> UnderWay: Go on
    UnderWay --> ToBeStopped: Stop
    Paused --> ToBeStopped: Stop
    ToBeStopped --> Closed: Close
    UnderWay --> Closed: Close
    Closed --> [*]
    NotRecommended: Not recommended
    UnderWay: Under way
    ToBeStopped: To be stopped
```

| State | The project |
|---|---|
| Potential | was proposed, has its place among the others, and nobody works on it yet beyond finding out what it is worth |
| Waiting | cannot be judged until something is known, with who finds it out and by when |
| Recommended | is proposed to be carried out, and waits for the decision, the money or the people |
| Not recommended | is not to be carried out, as it was turned down or for another reason, which stands beside it |
| Under way | was started and is being carried out |
| Paused | rests by a decision, with the day or the event at which it is looked at again |
| To be stopped | was cancelled, and its work is being brought to an end |
| Closed | has ended, finished or not, and nothing is spent on it any more |

## Transitions

Move a project between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Enter | the agent, for whoever proposes it | someone proposes a project, or an idea keeps coming back | the entry with what is known, the place of it where it was judged, and the one who proposed it told when they hear more |
| Enter what runs | the agent | work is under way that no entry names | the entry with who works on it, what it costs and who decided on it, or that nobody did, put before the one who decides |
| Ask for more | whoever decides on the portfolio; the agent, who records it | the evaluation lacks something the choice depends on | what is missing, who finds it out, by when, and what it may cost to do so |
| Complete | the agent | what was missing is known, or its day has passed without an answer | the evaluation made with it, or with the gap named, and the project put before the decision |
| Recommend | the agent, or whoever prepares the decision | the project reaches what the methods ask for, and there are means for it | the grounds, the share it is to get and what it takes from others entered, and the decision asked for by a day |
| Turn down | whoever decides on the portfolio; the agent, who records it | the project does not reach what is asked for, does not fit the strategy, is no longer wanted by whoever proposed it, or there is something better | the reason and what would change it entered, and the one who proposed it told |
| Put back | whoever decides on the portfolio; the agent, who records it | the decision goes against it for now, the means are gone, or no decision comes by its day | its place among the others, and when it is looked at again |
| Look again | the agent | what would have changed the answer has happened, or someone proposes it anew with something not known then | the earlier reason put beside what is new |
| Start | whoever decides on the portfolio; the agent, who records it | the decision to carry it out is taken | the project authorized, its share entered, and what gives way for it named |
| Assess | the agent | a day to look at it has come, or something shakes its worth | the assessment entered with its date, and a decision asked for where it is no longer worth it |
| Pause | whoever decides on the portfolio; the agent, who records it | something else needs its people or its money, or it cannot go on for now | the reason, the day or the event to look again, and its share free or kept |
| Go on | whoever decides on the portfolio; the agent, who records it | the reason for the pause is gone, and the project is still worth it | its share entered anew, and its plan brought up to date |
| Stop | whoever decides on the portfolio; the agent, who records it | it is no longer worth what it still costs, or cannot be carried out | the reason, what of its results is kept, and who brings it to an end by when |
| Close | whoever decides on the portfolio; the agent, who records it | its results are accepted, or what was to be stopped has ended | the day, what it brought and cost against what was expected, and what of its share is free |

## Work

Do the work on the record by the tasks of `portfolio-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| One list | Keep all projects in a single place, small ones that take the same people included |
| Same measure | Judge all projects of a category by the same criteria, the favourite and the one of the lead among them |
| Criteria before scores | Settle the criteria and their weight before you look at the projects, and change them for all at once |
| Figures with their ground | Give with a figure where it comes from, and do not let a difference smaller than its error decide |
| Do nothing | Weigh against each project what happens if it is not carried out |
| Not more than fits | Hold what is under way against the people there are, by name, before another one starts |
| What is spent is spent | Judge a project under way by what it still costs and still brings |
| An answer for each | See to it that everyone who proposed something hears what became of it |
| Yours and theirs | Recommend, and let the organization decide; enter as a decision only what was decided |
| Former entries | Leave a decision as it was taken, and enter the one that changes it with its own date |

## Checks

Check the record by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in each entry and in the record, complete as Content states |
| Everything in it | Ask those who work on projects what they spent the last weeks on, and check that the record names it |
| Adds up | Add up the shares, and check them against what there is, the time of each person included |
| Serves a goal | Check that each project under way serves a goal of the strategy in force, or that the exception was decided |
| By the methods | Check that the order follows from the criteria, and that each departure has its reason |
| Nothing asleep | Check that each entry that is waiting, recommended, paused or to be stopped has a day that has not passed |
| Decided | Check that each project under way and each one turned down, paused, stopped or closed has a decision by someone who may take it |
| Agrees with the projects | Compare state, share and lead with what each project itself says |

## Relations

| Work product | Relation to the record |
|---|---|
| the organization strategy | gives the goals, the priorities and the limits the projects are judged by |
| the project authorization record | gives a chosen project its lead, its authority and its means, and is changed, suspended or ended by what is decided here |
| the product need assessment; the market analysis report | find out whether something is needed and wanted, before it is weighed as a project |
| the analysis report | holds a detailed comparison of projects or ways |
| the decision record | holds a decision on the product, such as a design; a decision on a project can be written out there and stand here in a line |
| the project plan | says how a single project is carried out |
| the progress report | tells how the work in a project stands, or sums up the projects at a date; the record takes the assessment from it |
| the resource request | asks for what the share of a project does not cover |
| the risk record | holds the risks of the portfolio |
| the agreement closure record | shows that a contract a project delivered under has ended |
| the reuse plan | names projects whose parts others are to use |

## Example

Where you form the record and the project sets no form of its own, read `references/example.md` and follow its form.
