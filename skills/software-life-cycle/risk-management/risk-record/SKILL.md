---
name: risk-record
description: Forms and keeps a risk record, an entry of a risk register - what can go wrong or well, how likely it is and what follows, the options, who decided what, the actions and what is watched -, such as an issue, a row of a table or a section on risks in a plan, what it holds, its states, how it is checked, and an example. Use when a risk is written down, assessed, put to someone for a decision, accepted, followed or closed; when a risk register, a risk list or a risk analysis is made, cleaned up or reported. Not for a problem that has already occurred, nor for the project's rules on risks.
metadata:
  sdlc-refines: risk-management
  sdlc-level: work-product
---

# Risk record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `risk-management` for its work product, the risk record - "the record" below: what is recorded of a risk from its finding to its closing.
It takes the form the project keeps its risks in, such as an issue with a label, a row of a table or a page.
The records together are the risk register; a risk analysis, a request for the decision on a risk, the plan of its treatment and a risk status report are parts or extracts of the records, not documents of their own.
The risk management plan, the problem report, the decision record and the recovery plan are other work products.
The terms and the tasks of `risk-management` apply to it; the rules below add what concerns the record itself.

## Before the work

1. Where the rules of `risk-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The record lets those who decide on a risk see what is at stake and what can be done, and lets everyone else see that it is being looked after.
It serves the outcomes risks identified, risks analysed, responses selected, responses implemented and risk state measured.
It is read by the stakeholders who decide on risks, by those who carry out the actions, and by those who plan and assess the project.

## Content

Hold in the record each element below whose condition holds, complete as its last column states.
Fill the record as the risk moves on; an element whose condition does not hold yet is left out.
For a slight risk, a line with its identifier, statement, estimate, state, owner and next look is complete.
What several records share, such as the scale of the estimates, stands once for the register or in the risk management plan.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | an identifier, the date, who found the risk, and its state |
| Statement | always | the cause, the event that may occur and its effect on a goal, in words the one who decides understands |
| Scope | the risk does not bear on the whole project | the part, the version or the work it bears on |
| Category | the project sorts its risks by categories | the category |
| Estimate | always | the likelihood and the consequences, when the event may occur where this is known, and what the estimate rests on, assumptions included |
| Limits | something limits the analysis or the responses | each limit, and what cannot be told or done because of it |
| Rank | always | how the risk compares with its acceptable level, and its priority where several risks compete for the same means |
| Owner | always | who watches the risk and sees that its actions are done |
| Options | the risk lies above its acceptable level | each response possible, with what it changes of the risk, what it costs, what else it brings with it, and the measure that shows whether it works |
| Recommendation | the risk is presented for a decision | the option recommended and why, what is asked of whom, and by when; and who asks it, and when it was asked |
| Decision | a decision on the risk is taken | who decided what, when and on what grounds, a refusal included |
| Actions | a response is selected | each action with its performer and what they may decide, its date, the means and the environment it needs and its state, or the reference to where it is tracked; since when the response is under way; the difficulties expected; and each change of the actions, with its reason |
| Agreements | the response needs something of another party | what each such party has agreed to |
| If it occurs | the risk stays possible and its consequences are not slight | what is done then and by whom, or the reference to it, such as to the recovery plan |
| Watch | the risk is not closed | what is watched, the value that calls for action, and when or on what event the risk is looked at again |
| Course | the estimate has changed or was confirmed at a look | each with its date, what it rests on and what it changes of the priority, the earlier ones kept |
| Links | the risk is connected with other records | the reference to each, such as the requirement, the change request, the problem report or the opportunity it is taken for |
| End | the risk has occurred or is closed | the date and what happened, or the reason why it no longer matters, and what there is to learn from it |

## States

```mermaid
stateDiagram-v2
    [*] --> Open: Raise
    Open --> Awaiting: Present
    Open --> Watched: Keep
    Awaiting --> Treated: Select
    Awaiting --> Watched: Accept
    Awaiting --> Open: Return
    Awaiting --> Open: Reassess
    Treated --> Watched: Reduce
    Treated --> Open: Reassess
    Watched --> Open: Reassess
    Open --> Occurred: Occur
    Awaiting --> Occurred: Occur
    Treated --> Occurred: Occur
    Watched --> Occurred: Occur
    Occurred --> Open: Reassess
    Open --> Closed: Close
    Awaiting --> Closed: Close
    Treated --> Closed: Close
    Watched --> Closed: Close
    Occurred --> Closed: Close
    Closed --> [*]
    Awaiting: Awaiting decision
```

| State | The risk |
|---|---|
| Open | is recorded, and being estimated or its options defined |
| Awaiting decision | is presented to the stakeholders who decide on risks |
| Treated | has a response selected whose actions are under way |
| Watched | lies within its acceptable level or was accepted above it, and is looked at again as its Watch says |
| Occurred | has come true; a threat is dealt with as a problem |
| Closed | needs no more attention; the record is kept |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Raise | the agent, or whoever finds the risk | a risk is noticed or found | the record in the register with its identification, its statement and what is known of the estimate |
| Present | the agent | the risk lies above its acceptable level, decided or proposed | the options and the recommendation recorded, and those who decide informed |
| Keep | the agent | the risk lies within its acceptable level, decided or proposed | its Watch recorded |
| Select | the stakeholders who decide on risks; the agent, who records the decision | they select a response | the decision and the actions recorded, and the performers informed |
| Accept | the stakeholders who decide on risks; the agent, who records the decision | they accept the risk above its level | the decision recorded with its grounds, and its Watch |
| Return | the stakeholders who decide on risks; the agent, who records the decision | they select none of the options and do not accept the risk | the decision recorded, with what they ask for instead |
| Reduce | the agent | the actions of the response are done, and its measure shows the risk within its acceptable level or no higher than the decision accepted | the new estimate recorded under Course, and its Watch |
| Reassess | the agent | something the estimate rests on changes, the response does not bring what was expected, or the event can occur again | the reason recorded under Course |
| Occur | the agent | the event has occurred | its date recorded, what If it occurs says set in motion, and the reference to the problem report |
| Close | the agent; for a risk accepted or treated by a decision, on the word of its owner | the record is no longer needed, such as where the event can no longer occur, another record holds the risk, or the problem it became is closed and cannot occur again | the reason and the date recorded, with the reference to the other record where one holds the risk |

## Work

Do the work on the record by the tasks of `risk-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Cause, event, effect | Do not record as a risk what is only a cause, a fear or a problem that is already there |
| A record for a cause | You should record events with the same cause and the same response together |
| Known first | Look into the register for the risk before you add it |
| Words with a number | Say what a grade means at hand, such as what a guest would notice |
| Doing nothing | Say in the options what happens if nothing is done |
| Question to decide | Write a request for a decision so that it can be answered without opening anything else |
| Fit for its readers | Leave out of a register others can read what would help someone do harm, such as the details of a vulnerability, and name where it stands |

## Checks

Check the record by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the record, complete as Content states |
| A risk | Check that the statement names something that may or may not occur, and what it would do to a goal |
| Basis | Check that the estimate follows from what it is said to rest on |
| Looked after | Check that each risk not closed has an owner and a next date or event |
| Decided | Check that each risk above its acceptable level is presented, treated or accepted by a decision |
| Up to date | Check that no action or date named in the record has passed without a word |

## Relations

| Work product | Relation to the record |
|---|---|
| the risk management plan | sets the scale, the acceptable levels, the categories and who decides |
| the project plan; the release plan | name the risks that bear on them, by reference to the record |
| the problem report | takes over when the event has occurred |
| the corrective action register | follows an action against the risk, where the project keeps its actions there |
| the analysis report | holds the figures an estimate of a risk rests on |
| the decision record | holds the decision where it binds the project beyond this risk |
| the change request | asks for a change an action needs in an accepted output |
| the recovery plan | says how a service or data is brought back where the event is a failure of it |
| the progress report | tells of the risks that endanger a goal |

## Example

Where you form a register or a record and the project sets no form of its own, read `references/example.md` and follow its form.
