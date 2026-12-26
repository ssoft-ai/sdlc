---
name: decision-making-strategy
description: Forms and keeps the decision making strategy, or decision management strategy - which questions of a project need a decision, which kinds there are, who takes each and who is heard before, what comes first, how thoroughly the options are weighed, and how a decision is recorded and reopened -, such as a page on how a team decides, a rule on when an ADR is written, or the lines that tell a developer or an agent what to decide alone and what to ask, what it holds, its states, how it is checked, and an example. Use when it is settled or changed how a project decides; when it is asked who may decide on a library, a design, a date or money, or whether something has to be asked at all; when decisions lie around, are taken twice or by the wrong person, or nobody knows why. Not for preparing, taking or recording a certain decision, for what a role answers for as a whole, for the stages work passes, for the approval of a change or a release, nor for how risks are graded and accepted.
metadata:
  sdlc-refines: decision-management
  sdlc-level: work-product
---

# Decision making strategy

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `decision-management` for its work product, the decision making strategy - "the strategy" below: it says how a project takes its decisions; also called a decision management strategy.
It takes the form the project keeps its rules in, such as a page, a section of the rules for contributors or lines in the instructions to an agent.
The decision record, the organizational structure description, the life cycle policy and procedure and the risk management plan are other work products.
The terms and the tasks of `decision-management` apply to it; the rules below add what concerns the strategy itself.

## Before the work

1. Where the rules of `decision-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The strategy lets anyone who meets a question tell whether it needs a decision, whose it is and how it is brought there, so that work does not wait for nobody and a decision is taken once.
It serves the outcome decisions identified.
It is read by those who do the work, by those who decide, and by every process whose decisions it covers.

## Content

Hold in the strategy each element below whose condition holds, complete as its last column states.
For a small project, a few lines on what one decides alone and what one asks are enough.
Where only a part is asked for, such as who decides on new libraries, hold the elements that part needs.
What stands elsewhere, such as in the organizational structure description or the risk management plan, needs only a reference.
Answer a question on who decides something from the strategy, in a sentence with the kind it belongs to.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the project or the part of it that the strategy covers, its version or its date, its state, who decides on it, and what changed since the version before |
| Goals | always | what the strategy is to bring, such as faster answers or decisions that stay, and what goes wrong today if something does |
| What needs a decision | always | by what one tells a question that goes to someone from one that whoever does the work settles alone, with examples of both |
| Categories | decisions are not all treated alike | each kind of decision, by what it is told apart, such as the harm of an error or the effort of undoing it, with examples |
| Decision makers | always | for each kind who decides, who answers for what follows, who stands in, and who decides where those it needs do not agree |
| Others heard and told | always | for each kind whose knowledge is asked for before, and who hears of the decision |
| Agents | an agent takes part in the work | what it may decide alone, and how it brings the rest to a person |
| Sources | decisions keep arising at the same places | the places, such as assessments of how effective something is, trade-offs in the design, problems, risks beyond their limit, new opportunities or the end of a stage, and how a question gets from there to the one who decides |
| Priority | several decisions can wait at the same time | what comes first |
| Time | always | by when an answer is given for each kind, and what is done where it does not come |
| Rigor | always | for each kind how thoroughly it is weighed, such as how many options, on what data and in which form, within what the organization asks for |
| Formal methods | decisions are weighed by figures, such as by a weighted sum or a model | when that is done, by which method, who sets the weights and when, and what the result is allowed to settle |
| Results of analyses | decisions rest on analyses | how sure a result has to be, how an estimate is marked, and what is done where results are missing or contradict each other |
| Means | decisions need a body, a meeting or a tool | each, with who takes part, how often, and how it comes to an answer, such as by a vote |
| Until the decision | always | what goes on meanwhile and what waits, and what silence means |
| Record | always | from which kind on a decision is written down, where, in which form, and that its reasons stand with it |
| Opening again | always | what is a reason to open a decision again, and who does it |
| Ways weighed | other ways of deciding were weighed | each, what they were judged by, and why this one was taken |
| Limits and risks | something limits the strategy or can make it fail | each, with what is done about it |
| Next look | always | when and by whom the strategy is looked at again, and by what one sees that it works |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Fill a gap
    InForce --> InForce: Revise
    Draft --> Dropped: Drop
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The strategy |
|---|---|
| Draft | is being formed, and gives nobody the right to decide |
| In force | is what decisions are brought, taken and recorded by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer holds, as the project has ended or another strategy has taken its place, and is kept, as decisions were taken by it |

## Transitions

Move a strategy between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | it is asked for, decisions are taken by habit and this does harm, or decisions keep coming up that no strategy covers | a draft holding the elements known, with each question to those who decide marked |
| Put in force | the party that has the authority over the decisions of the project; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded with its date, those who decide by it and those who bring questions told, and the questions waiting now sorted by it |
| Fill a gap | the party that decided on the strategy; the agent, who records the answer | a question comes up that fits no kind, or more than one, or whose decision maker is gone | the question answered by that party, and the answer worked into the strategy, so that the next one like it finds its place |
| Revise | the party that decided on the strategy; the agent, who records the decision | the people or the duties change, a next look shows that decisions wait, are opened again or go round it, or a change is asked for | the change recorded with its reason, the former text retrievable, those it concerns told, and said by which text the questions open now are decided |
| Drop | the agent, on the decision that drops it | the strategy is no longer wanted | the reason recorded, and those who worked on it told |
| End | the agent, on the decision that ends it | the project ends, or another strategy takes its place | the end recorded, each question still open passed to someone, and the decisions taken kept where they can be found |

## Work

Do the work on the strategy by the tasks of `decision-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the last ones | Go through the decisions of the last months first, with who took each, how long it took and which were opened again |
| Few kinds | Tell the kinds apart by the harm of an error and the effort of undoing it, and make no more of them than people can keep in mind |
| Where the knowledge is | Give each kind to someone who knows the matter and bears what follows, and no higher |
| A name for each | Name a single person or a body with a rule for its answer, and not "the team" |
| Authority as it is | Take over who may decide what from those who can give that right, and mark as a question what nobody has settled |
| Not for yourself | Propose what an agent may decide, and take no right from a text that is not in force |
| Not twice | Refer to where the approval of changes and releases, the acceptance of risks and the spending of money are settled, and settle here only the rest |
| Tried on real ones | Run the draft on real past questions, and correct it where one fits no kind or several |
| Light for what is light | Ask for a record and for several options only where someone will need them later |

## Checks

Check the strategy by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the strategy, complete as Content states |
| Found at once | Check that someone new finds for a question of theirs whose it is, without asking |
| Fits a single kind | Check with past questions that each fits a single kind, or that a rule says which comes first |
| Someone is there | Check that each decision maker exists, has the right, and has someone who stands in |
| No dead end | Check that a question nobody answers and a disagreement both come to an end |
| Agrees with the others | Check it against the organizational structure description, the plans and the policies in force where they say who decides |
| Kept to | For a strategy in force, check with the last records whether decisions were taken as it says |

## Relations

| Work product | Relation to the strategy |
|---|---|
| the decision record | holds a decision taken by the strategy, with its reasons |
| the organizational structure description | says what each role answers for and may decide; the strategy sorts the questions and says how they are answered |
| the life cycle policy and procedure | says who decides at the gates between the stages |
| the risk management plan | says who accepts a risk, and brings those that need a decision |
| the configuration management plan; the release plan | say who approves a change and a release |
| the system analysis strategy | says how one finds out what a decision has to know |
| the project plan | names who decides on the goals, the scope and the dates of a project |
| the quality plan | says who may let something through that does not pass |

## Example

Where you form the strategy and the project sets no form of its own, read `references/example.md` and follow its form.
