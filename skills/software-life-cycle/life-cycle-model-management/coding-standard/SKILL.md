---
name: coding-standard
description: Forms and keeps the coding standard - the conventions a project sets for its source code, such as names, file layout, order of members, format, comments, common types and error codes, and the choice among equal forms of the language -, what it holds, its states from draft through approval to replacement, how it is checked, and a typical form of it. Use when a coding standard, a code style or the settings of a formatter or a linter are written, adopted, changed or found missing; when code of a project differs in style from file to file and a common form is wanted; when it is in question which code a convention binds. Not for writing code under the standard in force.
metadata:
  sdlc-refines: life-cycle-model-management
  sdlc-level: work-product
---

# Coding standard

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `life-cycle-model-management` for its work product, the coding standard - "the standard" below: the conventions by which everyone who writes the source code of a project gives it the same form.
It takes the form the project keeps its rules in, such as a document, a section of the guide for contributors, or the settings of a formatter and an analyser with the rules they cannot hold.
The terms and the tasks of `life-cycle-model-management` apply to it; the rules below add what concerns the standard itself.

## Before the work

1. Where the rules of `life-cycle-model-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The standard makes the code of the project read as if the same person had written it, so that a reader finds each thing where it is expected and a change shows only what it changes.
It serves the outcome processes maintained.
It is read by everyone who writes or reviews the code, the agent included.

## Content

Hold in the standard each element below whose condition holds, complete as its last column states.

| Element | Required where | Complete when it holds |
|---|---|---|
| Scope | always | the languages and the code the standard covers, and the code it leaves out, such as generated code and the code of other parties |
| Language | always | the version of each language, the compilers or the interpreters the code is written for, and the parts of the language or of its library the project does not use, with the reason |
| Compatibility | the code has to work with something the project does not change with it, such as a database system, a platform, existing software or a device | each, with its versions |
| Tools | the project works on the code with a tool, such as a formatter, an analyser, a data dictionary or a modelling tool | each tool with its version, and, where it has them, the file that holds its settings and the command that runs it |
| Names | always | the form of the names of each kind of entity, such as types, functions, variables, constants and files, and the abbreviations admitted |
| Files | always | what a file holds, how it is named and where it stands, and the order of its parts |
| Format | no tool sets the format | the layout of the code, such as the indentation, the length of a line, the spaces and the braces |
| Order of members | the language groups members, such as in a class or an object | the order of the groups and of the members within them |
| Choice of forms | the language gives equal forms for the same thing | the form the project uses, such as for failures, initialization or the declaration of a type |
| Common definitions | the project uses the same data structures, types, classes, messages or codes in several places | those that are standard for it, the error messages and their codes included, and where they stand |
| Interfaces | the interfaces the code provides follow a common form | the standard for each kind, such as with users, with other systems and with devices |
| Qualities | the project sets rules of its own for the security, the performance, the reliability or another quality of its code | each rule |
| Comments | always | what is commented and what is not, the form of a comment, and the form of the documentation of an interface |
| Tests | the tests follow conventions of their own | the names and the layout of the tests |
| Storage | always | where the source code and the object code are kept and how they are obtained, or the reference to the configuration management plan |
| Departures | always | how a departure is permitted and marked in the code, such as by a comment that turns off a check with its reason |
| Existing code | code written before the standard departs from it | which code the standard binds, and when the other code is brought in line |

## States

The states below belong to a version of the standard.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Approved: Approve
    Draft --> Withdrawn: Withdraw
    Approved --> Superseded: Supersede
    Approved --> Withdrawn: Withdraw
    Superseded --> [*]
    Withdrawn --> [*]
```

| State | The version of the standard |
|---|---|
| Draft | is being formed or changed and binds no code |
| Approved | is in force |
| Superseded | is replaced by a later approved version, and kept as a record |
| Withdrawn | is no longer proposed or in force, with no version in its place, and kept as a record |

## Transitions

Move a version of the standard between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the user asks for a standard, or agrees to form it where the project has none | a draft in the place the project keeps its rules |
| Revise | the agent | a rule of the standard in force is missing, wrong or to be changed | a draft taken from the version in force, naming the change and its reason |
| Approve | the party that decides on the rules of the project; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, the settings of the tools in force, and those the standard binds informed |
| Supersede | the agent | a later version is approved | the earlier version retrievable |
| Withdraw | the party that decides on the rules of the project; the agent, who records the decision | a decision drops the draft or ends the standard | the decision recorded, the version retrievable |

## Work

Do the work on the standard by the tasks of `life-cycle-model-management`; the steps below add what forming and keeping the standard need.

| Step | What the agent does |
|---|---|
| No standard | Where code is to be written and the project has no standard and has not declined one, propose to form it, and leave its adoption to the user |
| Meanwhile | Until a standard is in force, write code in the form of the code around it, or, where there is none, in the form of the typical standard, and tell the user which |
| State | Where the means the project keeps the standard in do not show the state of a version, record the state with it |
| Practice | Before writing a rule, establish the practice from the code, the settings of its tools and the other rules of the project |
| Undecided | Where the practice differs from file to file, present the forms found with your recommendation, and leave the choice to the user |
| Choice alone | Hold in the standard only what the project has chosen, such as a form among those equally right or a limit of its own, and not a rule that keeps code correct in any project |
| Tools first | You should leave to the settings of a tool, such as a formatter, an analyser or the compiler, each rule it can hold |
| Other rules | You should write in the standard only the rules no tool can hold |
| Example | You should show a rule by a short example of code where words alone leave its form open |
| Existing code | Bind by a new rule the code written or changed from then on |
| Older code | Bring other code in line with a new rule only on a decision and in a change of its own |

## Checks

Check the standard by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the standard, complete as Content states |
| Agreement | Check that no rule contradicts what else binds the code, such as another rule of the project, the settings of a tool or the version of the language |
| Settings | Run each tool with its settings on the code the standard binds; passed where the tool accepts the settings and the result agrees with the standard |
| Decidable | Check that a reviewer can decide from the code, or from the result of a tool or a measurement the standard names, whether the code follows each rule on it |

## Relations

| Work product | Relation to the standard |
|---|---|
| the source code | conforms to the standard, and shows the practice the standard is formed from |
| the software test procedure | follows the standard where it is held in code |
| the configuration management plan | sets how a change of the standard is approved, where the standard is kept with the code |
| the infrastructure of the project | runs the tools that enforce the standard |
| the review minutes | refer to the standard as a criterion, and show a rule that does not work |
| the decision record | holds the decision that approves, changes or withdraws the standard, where the project records it apart |

## Example

Where you form the standard and the project sets no form of its own, read `references/example.md` and follow its form.
