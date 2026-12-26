---
name: organization-strategy
description: Forms and keeps the organization strategy - why an organization or a project exists, where it wants to be in some years, what it holds to, which goals it pursues first and within which limits of money and people, and what outside bears on that -, the mission, the vision, the values and the business goals included, what it holds, its states, how it is checked, and an example. Use when a company, a product line or an open project settles or writes down where it is to go, what matters most this year or what it leaves alone; when a goal of the organization as a whole is set, missed, changed or given up; when it is asked by which goals ideas and projects are chosen, or whether something fits what we want; when a law or the market changes and the direction is questioned. Not for whether a certain product or change is needed, for which projects are carried out, for who may decide on what, for the goals and tasks of a single project, for how the way of working gets better, nor for promises on quality.
metadata:
  sdlc-refines: portfolio-management
  sdlc-level: work-product
---

# Organization strategy

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `portfolio-management` for its work product, the organization strategy - "the strategy" below: what the organization wants and what it can spend on it.
It takes the form the organization defines, such as a page, a set of slides, a few lines in the file that says who decides, or the words of the owner written down.
The mission, the vision, the values and the business goals are parts of it, and may stand apart from it.
The portfolio record, the product need assessment, the decision making strategy and the quality management policy and procedure are other work products.
The terms and the tasks of `portfolio-management` apply to it; the rules below add what concerns the strategy itself.

## Before the work

1. Where the rules of `portfolio-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The strategy lets everyone in the organization judge by themselves whether an idea is worth following, and lets the organization choose between good ones.
It serves the outcomes opportunities qualified, resources allocated and authority defined.
It is read by those who choose the projects, those who work in them, and those who decide whether to work with the organization.

## Content

Hold in the strategy each element below whose condition holds, complete as its last column states.
For a small project, a few lines on what it is for, what comes first and what it leaves alone are enough.
Where only a part is asked for, such as the goals of a year, hold the elements that part needs, and check them against the parts there are.
Where the organization has written nothing down, take what its lead says, mark it as such, and ask about what the work at hand depends on.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | for whom it holds and for which time, its version or its date, its state, and who set it |
| Mission | always | why the organization exists: for whom it does what, and what they would miss without it |
| Vision | the organization looks beyond the next goals | what it wants to have reached in some years, so that one could see it |
| Values | those who work in the organization or with it are to be able to count on how it acts | what it holds to towards customers, staff, partners and others, each so that it settles a case |
| What bears on it | something outside or inside can carry a goal or defeat it | each, such as the market, customers, a law, politics, technology or what the organization is good or weak at, with where it is known from and which goal it touches |
| Goal | always | for each what is to be reached, by what one tells, and by when |
| Responsible | more than a single person carries the goals | for each goal who answers for it |
| Need | always | for each goal which need of the business or of the users it answers, how strong that is, and what happens if it is missed |
| Steps on the way | a goal lies far off | the goals in between, each with a day |
| Conditions | a goal can be reached only under a condition or up to a limit | the condition or the limit, and what holds when it fails |
| Links | a goal helps, hinders or needs another one | which, and what gives way |
| Priorities | always | what comes first where not everything can be had |
| Limits | always | how much money, how many people and which other means there are for all of it, and what must not be touched |
| Left alone | someone could expect something of the organization that it does not want to do | what, and why |
| Look back | always | how and when one sees how the goals stand, and who then changes the strategy |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Draft: Ask again
    Draft --> InForce: Put in force
    Draft --> Dropped: Drop
    InForce --> InForce: Confirm
    InForce --> InForce: Change
    InForce --> InQuestion: Question
    InQuestion --> InForce: Confirm
    InQuestion --> InForce: Change
    InForce --> Superseded: Supersede
    InQuestion --> Superseded: Supersede
    InForce --> Ended: End
    InQuestion --> Ended: End
    Superseded --> [*]
    Ended --> [*]
    Dropped --> [*]
    InForce: In force
    InQuestion: In question
```

| State | The strategy |
|---|---|
| Draft | is being thought about, and no project is chosen by it |
| In force | is what projects, plans and means are chosen by |
| In question | still holds, while something it rests on is known to have changed; what cannot be undone waits for the answer |
| Superseded | is replaced by a later version, and is kept, since it tells why the projects of its time were chosen |
| Ended | holds no longer, as the organization or the project it was for has ended |
| Dropped | was given up before it came into force, and is kept where someone knew of it |

## Transitions

Move the strategy between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent, from what the lead of the organization and those who know the business say | nothing is written down and a choice needs it, or the time of the strategy in force runs out | a draft in which each goal and each limit comes from someone who may set it, and what the agent added is marked |
| Ask again | the agent | the lead has not answered, and a choice waits for it | the single goal or limit the choice depends on asked for, and the choice made by what was said on it or put off |
| Put in force | whoever leads the organization; the agent, who records it | the draft passes the checks below, those who answer for the goals agree with them, and it is presented for the decision | the decision recorded with its date, and everyone who chooses, plans or works by it told |
| Drop | whoever leads the organization | the draft is given up | the reason recorded, and those who knew of it told what holds |
| Confirm | whoever leads the organization; the agent, who records it | the day to look at it has come, or a question is answered, and it still holds | the day recorded, with how each goal stands |
| Change | whoever leads the organization; the agent, who records it | a goal is reached, missed or no longer wanted, a limit moves, or an answer to a question calls for it | the new wording with the reason and the day, the former one kept, and the projects that rest on it named to those who decide on them |
| Question | whoever notices it; the agent | something it rests on has changed, such as a law, a customer lost or money gone, or two goals prove impossible together | what has changed and which goals it touches told to whoever leads the organization, with a day for the answer |
| Supersede | whoever leads the organization; the agent, who records it | a strategy formed anew, such as for the years that follow, comes into force | the earlier one marked and retrievable, and each project chosen by it looked at against the later one |
| End | whoever takes the decision; the agent, who records it | the organization or the project ends, or goes over into another one | the day recorded, with what holds in its place for the work that goes on |

## Work

Do the work on the strategy by the tasks of `portfolio-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Theirs, not yours | Write down what the organization wants; propose goals where you are asked to, and mark them as proposals |
| Would the opposite be wrong | Leave out a sentence nobody could disagree with, or make it say what is given up for it |
| Few goals | You should keep the goals so few that everyone knows them |
| Within reach | Set a goal against the people and the money there are before it comes into force, and name what it takes away from others |
| Where from | Give the starting figure beside each figure to be reached |
| Goal, not project | Name what is to be reached, and leave the ways to it to the choice of the projects |
| One order | Where two goals ask for the same people or the same money, say which comes first |
| What was said | Mark what you were told in passing as said by whom and when, until it is confirmed |
| Seen by whom | Settle with the lead which parts everyone may read, such as customers, before you pass them on |

## Checks

Check the strategy by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the strategy, complete as Content states |
| A choice settled by it | Take some ideas the organization has had, and check that the strategy tells which comes first |
| To be seen | Check that one can tell of each goal, on its day, whether it was reached |
| Can be reached | Check that the goals together can be reached within the limits |
| Fits together | Check that no goal works against a value, the mission or another goal without the strategy saying which gives way |
| Still true | Check that what bears on it is still so, with its source |
| Set by someone | Check that each goal and each limit was set by someone who may set it |

## Relations

| Work product | Relation to the strategy |
|---|---|
| the portfolio record | holds which projects are chosen by the strategy, and how the means are divided |
| the project authorization record | names the goal a project serves |
| the product need assessment | looks at a single problem, and takes its goals and criteria from the strategy |
| the market analysis report | holds what is known of the market, which the strategy refers to |
| the decision making strategy | says who decides which questions and how |
| the quality management policy and procedure | says what the organization promises on quality, from the same values |
| the human resource management plan | says how the organization comes to the people the goals need |
| the infrastructure plan | says where what the work is done with is to go |
| the improvement plan | says how the way of working gets better, for the goals it serves |
| the measurement plan; the measurement report | say how it is measured how the goals stand, and what came out |

## Example

Where you form the strategy and the project sets no form of its own, read `references/example.md` and follow its form.
