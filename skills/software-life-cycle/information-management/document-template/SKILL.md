---
name: document-template
description: Forms and keeps a document template - the prepared form from which documents of the same kind are made, with their parts, what goes into each, the fixed text, the places to fill in and the style -, such as a template for a report, a decision, a runbook or a contract, or the form behind a new issue or a merge request, what it holds, its states, how it is checked, and an example. Use when documents of a kind look different each time or leave out what their readers need, and a common form is wanted; when a good document is to be turned into a template; when an issue, merge request or report form is set up, shortened or corrected, or people leave its fields empty; when a template is withdrawn. Not for writing the document itself, for the rules on which documents a project keeps, for a style guide of a language, nor for a template of code.
metadata:
  sdlc-refines: information-management
  sdlc-level: work-product
---

# Document template

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `information-management` for its work product, the document template - "the template" below: the prepared form of a kind of document.
It takes the form of the documents made from it, such as a file to copy, a form of the tracker or a file the tool offers by itself.
Where the project already has a template for the kind, change that one and make no other.
The information management plan, the asset specification and the document made from the template are other work products.
The terms and the tasks of `information-management` apply to it; the rules below add what concerns the template itself.

## Before the work

1. Where the rules of `information-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The template has whoever writes such a document think of everything its readers need, and lets readers find it in the same place each time.
It serves the outcome representations defined.
It is read by those who write a document of the kind, and by a tool that offers or checks it.

## Content

Hold in the template each element below whose condition holds, complete as its last column states.
What concerns the template itself, such as its keeper, stands where it does not get into the documents made from it: in a note to be deleted, in a comment, or beside the template.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the kind of document the template is for, its version or its date, its state and who keeps it |
| Use | always | for which cases the template is meant and for which it is not, how a document is made from it, and what is deleted then |
| Requirements it follows | an agreement, a standard or a rule of the project says what such a document holds | which one, by version |
| Attributes | always | the data each document carries about itself, such as its title, version, date, author and state, as places to fill in |
| Parts | always | the parts in their order, each with its heading, what it has to tell and whom it serves; and which belong in every document and which only under a condition, with that condition |
| Guidance | a part can be filled in wrongly or in different ways | in the part itself, what is wanted there, such as a question to answer, a hint or a short example |
| Fixed text | a wording is the same in every document | the wording, and who may change it |
| Style and form | always | the language, the form of address, the format, and how tables, pictures, names, dates and units are set; or the reference to where that stands |
| Filled in | a document made from the template, the one of the trial included, can be shown | the reference to one that shows the template well used |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    Draft --> Dropped: Drop
    InForce --> InForce: Revise
    InForce --> Withdrawn: Withdraw
    Withdrawn --> InForce: Take back
    Dropped --> [*]
    Withdrawn --> [*]
    InForce: In force
```

| State | The template |
|---|---|
| Draft | is being formed or tried, and no one has to use it |
| In force | is what a new document of the kind is made from |
| Dropped | was given up before it came into force |
| Withdrawn | is no longer used for new documents; those made from it stand |

## Transitions

Move the template between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a template is asked for, or documents of the kind keep leaving out what their readers need | a draft made from documents that have served their readers, tried on a real case |
| Put in force | the party that decides on the project's documents; the agent, who records the decision | the draft passes the checks below | the template where the documents are made, the earlier form out of the way, and those who write such documents told |
| Revise | the party that decides on the project's documents; the agent, who records the decision | a part is often left empty, deleted or filled in wrongly, readers ask for something missing, or a requirement it follows has changed | the new version with what changed and why, and said whether documents made from the earlier one are changed |
| Drop | the agent, on the decision that drops it | the trial shows that no template is needed | the reason told to whoever asked for it |
| Withdraw | the agent, on the decision of the party that decides on the project's documents | the kind of document is no longer written, or another template takes its place | the template no longer offered, a word on what to use instead, and no place left that refers to it as in force |
| Take back | the agent, on the decision of the party that decides on the project's documents | the kind of document is needed again | the template checked against what holds today, and in its place again |

## Work

Do the work on the template by the tasks of `information-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From what has worked | Begin with documents that have served their readers, and take over what they share, not everything one of them has |
| Fewer parts | Take in a part only where its absence has harmed or would harm a reader |
| Always or sometimes | Say at each part that does not belong in every document when it does, so that nobody fills it with nothing |
| Asks, not titles | Say in each part what its reader wants to know; a heading alone gets different answers |
| Seen when left | Make each place to fill in so that one that was forgotten catches the eye, or is found by a search |
| Nothing left of the first | Take out names, numbers, dates and secrets of the document the template was made from |
| Tried | Have someone who did not make it write a real document from it, and change what they stumbled over |
| Where it is needed | You should place the template where the tool offers it when a document is begun |
| By the tool | You should have the tool fill in what it knows, such as the date and the author |

## Checks

Check the template by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the template or beside it, complete as Content states |
| Filled in | Fill it in for a real case, and check that the document tells its readers what they need, without a part that says nothing |
| Requirements met | Check that a document that fills in every part meets the requirements the template follows |
| Nothing foreign | Search the template for what belongs to the document it came from |
| Goes away | Check that nothing meant for the writer stays in a finished document |
| In use | Look at the latest documents of the kind, and check that they were made from the template and which parts they lack |

## Relations

| Work product | Relation to the template |
|---|---|
| the information management plan | says which kinds of documents there are, and names their templates |
| the documentation requirements | say what a document has to hold, which the template carries into each |
| the coding standard | sets the form of code, as the template does for a document |
| the asset specification | describes a template that several projects share |
| the information item register | lists the documents made, and may list the template |
| the process description | says when a document of the kind is written, and by whom |

## Example

Where you form a template and the project sets no form of its own, read `references/example.md` and follow its form.
