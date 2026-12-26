---
name: acquired-knowledge
description: Forms and keeps the acquired knowledge - what an AI model has to know of its field, written down piece by piece as rules, facts, cases and exceptions, each with the expert, the document or the data it comes from and how sure it is -, such as the notes of a talk with an expert turned into rules, the facts behind the prompt of an assistant or the rules a decision program is built from, what it holds, its states, how it is checked, and an example. Use when what an expert says, or guidelines or data show, is written down for a model, a prompt or a choice of training data; when it is asked where a rule or an answer of a model comes from or whether it still holds; when an expert corrects something, sources disagree or a guideline behind a model changes; when nobody has written down what a model in use rests on. Not for a lesson a team has learned, for words and rules several products share, for the requirements of a product, for how a model was trained, nor for data sets.
metadata:
  sdlc-refines: knowledge-acquisition
  sdlc-level: work-product
---

# Acquired knowledge

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `knowledge-acquisition` for its work product, the acquired knowledge - "the record" below: what was found out for a model, and from whom or what.
It takes the form in which those who build the model and those who know the field can both read it, such as a page with numbered rules, a table or a file beside the prompt.
It holds the knowledge as people say it; the rules, the weights or the prompt a model computes with are made from it.
The domain model, the knowledge management record, the requirements specification and the data set description are other work products.
The terms and the tasks of `knowledge-acquisition` apply to it; the rules below add what concerns the record itself.

## Before the work

1. Where the rules of `knowledge-acquisition` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The record lets a model be built on what is known rather than on what its makers suppose, and lets a wrong answer be followed back to the knowledge behind it.
It serves the outcomes knowledge identified, knowledge stored and traceability ensured.
It is read by those who build the model or choose and label its data, by the experts who confirm it, and by whoever has to find out later why the model answers as it does.

## Content

Hold in the record each element below whose condition holds, complete as its last column states.
For a few rules, a few lines are enough, where each element whose condition holds stands in them.
Where the notes of a talk or a document are kept elsewhere, refer to the place in them.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the model or the function the knowledge is for, the date or the version of the record, its state, and who keeps it |
| Scope | always | the domain and the aspect of it the knowledge covers, and what a reader could expect in it and does not find |
| Criteria | always | what a source and a piece of knowledge have to meet to be taken in, such as how current they are and whose word counts |
| Sources | always | each source with a sign the pieces refer to it by: a person by name or role, with the day and the way they were asked or observed; a document by its title and version; data by the set and the period; an existing model by its version |
| Sources left out | a source that suggests itself was not used | which, and why |
| Pieces | always | each rule or fact by itself, under a number that stays, with the condition it holds under, its exceptions, and the place and the time it holds for where it does not hold everywhere |
| Origin of a piece | always | for each piece the source it comes from, down to the place in it, such as a page, a talk or a case; and, where the scope or the criteria have changed since, those it was taken in under |
| Sureness | a piece was not said by a source as it stands, or not confirmed by the person it comes from | a mark on the piece that tells whether it is concluded, supposed or not confirmed, by whom, and from what |
| Cases | a rule came from real cases, or can be applied in different ways without one | the case, how it was decided and why, without what tells who the people in it are |
| Words | the field uses a word in a sense of its own | what it means there |
| Contradictions | sources disagree | what each says, what holds, who decided it and when, or by when it is decided and what holds until then |
| Gaps | no source has given something the scope asks for | what is missing, what that means for the model, and who looks for it or that nobody does |
| Outdating | a piece can cease to hold | what it hangs on, such as a price list or a law, and when or on what event it is looked at again |
| Use | something was built from the record | where each piece went, such as into a rule, a passage of the prompt, the instructions for labelling or the choice of samples |
| Terms of use | a source has set terms for what is done with its knowledge, or not everyone may read it | the terms, and who may read what |
| Changes | the record changed after it was put in force | which pieces, how, when and why, and who was told |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    Draft --> Dropped: Drop
    InForce --> InForce: Revise
    InForce --> InDoubt: Put in doubt
    InDoubt --> InDoubt: Put in doubt
    InDoubt --> InDoubt: Revise
    InDoubt --> InForce: Settle
    InForce --> Retired: Retire
    InDoubt --> Retired: Retire
    Dropped --> [*]
    Retired --> [*]
    InForce: In force
    InDoubt: In doubt
```

| State | The record |
|---|---|
| Draft | is being gathered, and only trials are built from it, apart from a model that was in use before |
| In force | is what the model is built from |
| In doubt | holds pieces that may no longer be right, each marked; the others go on holding |
| Dropped | was given up before a model was built from it, and is kept where another model can use it |
| Retired | belongs to a model that is no longer used, and is kept as long as its answers can be asked about |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | knowledge is gathered for a model, or a model is in use and nobody has written down what it rests on | the scope, the criteria and the first sources written down, and each piece entered as it is found |
| Put in force | the agent, on the word of the user or of whoever answers for the field | the scope is covered as far as the sources reach, and the draft passes the checks below | the word recorded, and the record with those who build the model or prepare its data, the gaps and the pieces not confirmed named to them |
| Drop | the agent, on the decision that drops it | the model is not going to be built | the reason recorded, and the experts told that their help is no longer needed |
| Revise | the agent, with the source of the piece | a piece is to be added, or is found wrong, and it is known what is right | the piece changed as Changes states, and those who built something from it told what to change |
| Put in doubt | the agent | a source is replaced or withdrawn, the scope or a criterion changes, the time set for a piece is over, or the model gives an answer the field disputes | each piece concerned marked with the reason, and those who built something from it told |
| Settle | the agent, with the source or, where it can no longer be asked, with another | pieces are in doubt | each of them confirmed, corrected or withdrawn, or marked as not confirmed by the decision of whoever answers for the field; and those told of the doubt told the result |
| Retire | the agent | the model is taken out of use, or another record takes the place of this one | the end recorded with its date, and what another model still uses passed on |

## Work

Do the work on the record by the tasks of `knowledge-acquisition`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Source with the piece | Write the source beside a piece when you take it in, not when the record is finished |
| Single pieces | You should state each piece so that it can be checked and built in by itself, such as a rule with its condition and its exceptions |
| Said and concluded | Keep what a source said apart from what you make of it, and keep its own words where the wording decides |
| Words that hide a decision | Where a source says a word such as late, large or usually, ask what they tell it by, and write that down |
| Tried on cases | You should try each rule on cases whose outcome is known, and enter a case it does not fit as an exception or among the gaps |
| The rare case | Ask each source for what happens seldom and does harm when it is decided wrongly, as it is seldom told unasked |
| Contradiction kept | Leave both sides of a contradiction in the record after it is decided, since it comes back with the next expert |
| A model without a record | Where a model is in use and nothing is written down, enter its rules as pieces with the model as their source, not confirmed, and have those confirmed first that do most harm when they are wrong |
| No answer from the source | Where a person does not answer or has gone, look for another source of the piece; until there is one, leave it marked as not confirmed |
| Where does it come from | Answer such a question from the record with the piece, its source and how sure it is; where the record has none, say so, and do not give a likely source for a known one |
| Withdrawn pieces | Keep the number of a withdrawn piece with the reason, and give it to no other |

## Checks

Check the record by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the record, complete as Content states |
| Traceable | Follow some pieces to their source, those first that do most harm when they are wrong, and check that the source says what the piece says |
| Decidable | Have the rules applied to the same cases by people or agents who did not write them, and check that they come to the same outcome |
| No hidden contradiction | Check that no piece contradicts another without standing under Contradictions |
| Scope covered | Check that each aspect of the scope has a piece or stands among the gaps |
| Current | Check that each document named is the version that holds now, or that the piece is marked |
| Built in as written | Where something was built from the record, check for some pieces that it does what they say |

## Relations

| Work product | Relation to the record |
|---|---|
| the requirements specification | says what the model has to do; the record says what it has to know for it |
| the data requirements | take from the record which kinds of samples and which doubtful cases the data have to hold |
| the data set description | tells of data a piece was drawn from, and refers to the record for how samples were labelled |
| the analysis report | holds what an analysis of data showed, from which a piece can come |
| the domain model | holds the words and the rules several products share, which the record can start from |
| the knowledge management record | holds what the people of a project have learned for their own work |
| the communication record; the meeting minutes | can hold the notes of the talk a piece comes from |
| the decision record | holds a decision on a contradiction where it binds more than the model |
| the AI model description | says which version of the record went into a model, and how |
| the source code | holds the rules or the prompt built from the record |
| the validation log; the problem report | tell of a wrong answer of the model, which can put a piece in doubt |
| the change request | asks for the change of the model that a changed piece calls for |

## Example

Where you form the record and the project sets no form of its own, read `references/example.md` and follow its form.
