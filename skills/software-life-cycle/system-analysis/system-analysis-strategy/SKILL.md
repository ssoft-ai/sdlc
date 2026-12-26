---
name: system-analysis-strategy
description: Forms and keeps the system analysis strategy - how a project finds out what it has to know before it decides, that is which questions are answered by a measurement, a calculation, a model, a prototype or a trial, how exact the answer has to be, by which method and with which tools and data, by whom and by when -, such as a page on load tests and studies, a list of the spikes before a design is fixed, or an approach to questions of performance, capacity, feasibility and cost, what it holds, its states, how it is checked, and an example. Use when the unknowns of a project or a stage are gathered and it is settled which to look into first and how far; when it is asked whether an estimate will do or something has to be tried or measured; when studies come too late, cost too much, cannot be compared or are not believed. Not for carrying out or writing up a study, for choosing between options, for testing whether requirements are met, nor for the figures a team collects all the time.
metadata:
  sdlc-refines: system-analysis
  sdlc-level: work-product
---

# System analysis strategy

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `system-analysis` for its work product, the system analysis strategy - "the strategy" below: it says which questions of a project are answered by analysis, how, and how far.
It takes the form the project keeps such things in, such as a page, a section of the project plan or a table in the issue of a stage.
The analysis report, the decision making strategy, the verification plan and the measurement plan are other work products.
The terms and the tasks of `system-analysis` apply to it; the rules below add what concerns the strategy itself.

## Before the work

1. Where the rules of `system-analysis` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The strategy lets a project know in time what its decisions hang on, without looking into what does not matter, and makes the results of its analyses comparable.
It serves the outcome studies identified.
It is read by those who pose the questions, by those who carry out the analyses, by those who decide on the results, and by those who provide the tools and the environments.

## Content

Hold in the strategy each element below whose condition holds, complete as its last column states.
For a stage or a small project, a table of the questions is enough.
Where only a part is asked for, such as how a load is measured, hold the elements that part needs.
What stands elsewhere, such as in the measurement plan or a script, needs only a reference.
Answer the question whether something has to be measured by the element Estimate or analysis, in a sentence with its reason.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the project, the part or the stage that the strategy covers, its version or its date, its state, who decides on it, and what changed since the version before |
| Goals | always | what the analyses are to bring, and what went wrong without them if something did |
| Estimate or analysis | always | by what one tells a question an estimate is enough for from one that needs an analysis |
| Questions | always | each question, or each kind that comes back, with the decision that hangs on it and whose decision that is |
| Order | not all can be done at once or at all | which come first and why, and which are left without an answer |
| Exactness | always | for each question how exact and how sure the answer has to be, or at which value the decision turns |
| Methods | always | for each question the method, such as an estimate of an expert, a calculation, the data of the past, a model, a simulation, a prototype or an experiment |
| Dates | always | for each question by when the answer is due, or which event calls for it, and how much time it may take |
| Rigor | always | how formally it is done, such as how often a run is repeated, who reads the report before one relies on it, and when a note is enough |
| Tools and environments | an analysis needs a tool, a model, an environment, a store of data or a service | each, whether it is there, and who provides what is missing and by when |
| Models and data | an analysis rests on a model or on data | where they come from, how one tells that they suit the question, and how data of persons are kept out or protected |
| Assumptions | always | where what is taken for granted is written down, and who agrees to it before the analysis |
| People | always | who carries the analyses out, whose knowledge is asked for, and how much time it takes |
| Results | always | who examines them, to whom they go, where the reports and the raw data are kept, and what the results are linked to |
| Validity | results are used again | for which version or condition a result holds, and what makes it be found anew |
| Ways weighed | other ways were weighed | each, what they were judged by, and why this one was taken |
| Limits and risks | something limits the analyses or can make them mislead or come too late | each, with what is done about it |
| Next look | the strategy holds for longer than a few weeks | when and by whom it is looked at again, and by what one sees that it serves |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Add a question
    InForce --> InForce: Revise
    Draft --> Dropped: Drop
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The strategy |
|---|---|
| Draft | is being formed or waits for the decision; an analysis that cannot wait may follow it, and says so in its report |
| In force | is what analyses are chosen, planned and carried out by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | is no longer needed, and is kept with the reports made by it |

## Transitions

Move a strategy between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | it is asked for, a stage with open questions is planned, or an analysis is asked for that no strategy covers | a draft holding the questions with their decisions first |
| Put in force | the party that decides on the plans of the project; the agent, who records the decision | the draft passes the checks below and is presented for the decision, with the time and the money it takes | the decision recorded with its date, those who measure or provide something told, and the dates taken into the plan |
| Add a question | the agent, with the agreement of whoever decides on the question | a decision comes up that hangs on something nobody knows, or a result raises a further question | the question entered with its decision, its exactness, its method and its date, and what gives way for it named |
| Revise | the party that decided on the strategy; the agent, who records the decision | a method misled, came too late or cost more than it brought, a tool or an environment changes, or the plan changes | the change recorded with its reason, the former text retrievable, and those it concerns told, with a word on whether earlier results can still be compared |
| Drop | the agent, on the decision that drops it | no decision hangs on the questions any more | the reason recorded, and what was asked for it called off |
| End | the agent | the stage or the project ends, each question is answered or given up, or another strategy takes its place | each question still open passed on or given up with a word on what that means for its decision |

## Work

Do the work on the strategy by the tasks of `system-analysis`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the decision | Begin with the decisions that are to come, and ask what each needs to know; leave out a question no decision hangs on |
| What would turn it | Write down for each question which answer would lead to another decision |
| Harm and doubt | Put first what is least known and would do most harm if it were wrong |
| The cheapest that decides | Take the cheapest method that tells the possible answers apart, and look for an earlier answer before a new study |
| An end for each | Give each study a limit of time, and settle what is done when it brings no answer |
| Alike each time | For a question that comes back, fix the version, the data, the load and the way of evaluating, and change none of them without a run by both the old and the new |
| Tool tried | Have a tool or a model answer a question whose answer is known before one relies on it |
| Near to use | Name each way in which the environment differs from the real one, and what that can do to the answer |
| In time | Count back from the date of the decision, the time to get what is missing included |
| Not what others do | Refer to the verification plan for what is tested against requirements, and to the measurement plan for what is collected all the time |

## Checks

Check the strategy by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the strategy, complete as Content states |
| Decisions covered | Check that each question names a decision, and that each decision to come that hangs on something unknown has its question |
| Before the decision | Check that each answer is due before the decision that waits for it |
| Can be done | Check that the tools, the environments, the data and the time are there or are asked for |
| Exact enough and no more | Check for each question that the method can reach the exactness asked for, and does not cost more than a wrong decision would |
| Same way twice | Check that another person would carry out a question that comes back in the same way |
| Agrees with the others | Check it against the project plan, the verification plan and the measurement plan, and that nothing is measured twice |

## Relations

| Work product | Relation to the strategy |
|---|---|
| the analysis report | answers a question of the strategy, by the method it sets |
| the decision making strategy | says who decides and what results are allowed to settle |
| the decision record | rests on the answers |
| the project plan | holds the time of the studies and the decisions that wait for them |
| the infrastructure requirements | hold what the tools and the environments of the analyses have to be able to do |
| the measurement plan | says what is collected all the time, from which an analysis can take its data |
| the verification plan; the validation plan | say how requirements and use are checked, which is not asked here |
| the risk record | names what is unknown and harmful, which can become a question |
| the capacity plan | takes the load a part carries from an analysis that comes back |

## Example

Where you form the strategy and the project sets no form of its own, read `references/example.md` and follow its form.
