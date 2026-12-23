---
name: database-design
description: Forms and keeps the database design, the record of how the data of a software product is stored - what is kept and how it hangs together, tables or collections, keys, rules, indexes, access, growth, retention, errors and the way from a version of the schema to the next -, what it holds, its states, how it is checked and changed, and an example. Use when a database, a schema, a data model or its documentation is designed, written, reviewed, changed or retired; when a table, a column, an index or a migration is planned. Not for writing the statements of a migration or a query, nor for the structure of the code.
metadata:
  sdlc-refines: design-definition
  sdlc-level: work-product
---

# Database design

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `design-definition` for its work product, the database design - "the description" below: the record of the design of a database, from what the data means down to how it is stored.
It takes the form the project keeps its design in, such as a page, a diagram beside the code or comments the schema itself carries.
Where the schema or its migrations state an element in full, a reference to them completes it.
The software design description, the source code with its database definitions and the maintenance procedure are other work products.
The terms and the tasks of `design-definition` apply to it; the rules below add what concerns the description itself.

## Before the work

1. Where the rules of `design-definition` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The description lets those who write, change and run the software know what the data means, which rules the database itself keeps, and what a change of it touches.
It serves the outcomes characteristics defined and artifacts developed.
It is read by those who implement, verify and operate the database and the software that reaches it.

## Content

Hold in the description each element below whose condition holds, complete as its last column states.
Where only a part of the database is designed or changed, hold the elements that part needs.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the database, the product it belongs to, the version of the description and the version of the schema it describes |
| Database system | always | the database management system with its version, its kind, such as relational, document or key-value, the languages it is reached in and the extensions the design needs |
| What is kept | always | each thing the database keeps data on, what it means to the users of the product, and how the things are related |
| Structure | always | each table, collection or other record, with its fields, their types and meanings, its keys and its relations, or the reference to the schema that shows them |
| Rules the database keeps | the database itself rejects or changes data | each such rule, such as a constraint, a trigger or a cascade, and what the software gets when it is broken |
| Rules kept elsewhere | a rule on the data is kept by the software or by people | each, with who keeps it and what follows when it is broken |
| Physical design | the way of storing matters to speed, size or safety | what is chosen for it, such as indexes or partitions, each with its purpose |
| Access | always | each program, job and group of people that reads or changes the data, what each may do, and through which screens, reports, commands or interfaces, with the reference to its design |
| Who decides on a change | several programs or teams rely on the database | who decides on a change of it, and who has to know of it |
| Work on the data | the speed of a query matters, or data is changed by several at the same time | the main queries and changes with the time they may take, and what keeps parallel changes from harming each other |
| Size | the data grows | how much there is, how fast it grows, and up to what the design holds |
| Protection | the data has to be protected | which data, against whom, and how, such as by separate accounts or encryption |
| Retention | data is not kept for ever | what is deleted or archived, when and by what |
| Backup and recovery | the data cannot be made anew | what the design needs of the backup, how much may be lost, how the database comes back, its restart included, and the reference to the procedure |
| Errors | always | the failures of the database the software has to expect, such as a rejected change, a full disk or a lost connection, and what then happens |
| Creation | always | how an empty database is created, with the data it needs at the start |
| Way to the next version | the database holds data that must outlive a change of the schema | how each version of the schema still in use is brought to the new one, which programs keep working meanwhile, and what is done when it fails |
| Limits and peculiarities | the design limits those who use the database, or behaves otherwise than they expect | each such point, with what follows from it |
| Decisions | always | the main choices of the design, those on how the database behaves for its users included, each with its reason |
| Requirements | always | the requirements the database meets, each with the part of the design that meets it |
| History | an earlier version of the schema is in use, or explains the present one | the versions with what changed in each, and what use and upkeep showed that bears on the design |

## States

The states below belong to a version of the description.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Evaluated: Evaluate
    Evaluated --> Reviewed: Review
    Evaluated --> Draft: Rework
    Reviewed --> Draft: Rework
    Reviewed --> Baselined: Baseline
    Baselined --> Superseded: Supersede
    Draft --> Retired: Retire
    Evaluated --> Retired: Retire
    Reviewed --> Retired: Retire
    Baselined --> Retired: Retire
    Superseded --> [*]
    Retired --> [*]
```

| State | The version of the description |
|---|---|
| Draft | is being formed or revised; its new and changed content is not yet evaluated |
| Evaluated | has its design evaluated, with no problem left open |
| Reviewed | has passed the reviews the step Reviews of `design-definition` requires |
| Baselined | is accepted; the database is built and changed to this version |
| Superseded | is replaced by a later version, and is kept as a record |
| Retired | is no longer in force, and is kept as a record |

## Transitions

Move a version of the description between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a database is to be designed, or one in use has no description and the work needs it | the first version in the place the project keeps its design in, with its identification and the design known |
| Evaluate | the agent | each element Content requires is recorded | the results of the step Evaluation of `design-definition` recorded, no problem left open, and the checks below passed |
| Review | those conducting the reviews the step Reviews of `design-definition` requires | the version is evaluated | the review minutes of each review passed |
| Rework | the agent | a problem is found in a version not yet baselined, or something it rests on changes | the problem or the change recorded, and the parts it concerns open to change |
| Baseline | the agent, through the configuration management process | the version is reviewed | the baseline identified with its version, and those who work to it informed |
| Revise | the agent | a change of the baselined design is decided, such as for a new requirement, a slow query or a defect | a new version in Draft holding the change; the baselined version stays in force until the new one is baselined |
| Supersede | the agent, through the configuration management process | a later version is baselined | the version kept with its baseline |
| Retire | the agent, on the decision that retires it | the database is taken out of use, or another description takes over | the version marked no longer in force and kept with its baselines |

## Work

Do the work on the description by the tasks of `design-definition`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Meaning before tables | Settle what the data means and how it is related before the tables and their types |
| From the schema in use | Where the database exists, take its design from the schema in use, not from an older document |
| Names | You should name a thing in the database as the product and the code name it |
| Rule in the database | You should have the database itself keep a rule whose breach would damage the data |
| Index for a query | Name for each index added for speed the query it serves |
| Hard to undo | Name to the user, before it is accepted, each choice that is costly to change once data is stored, such as a key, a type or the way of splitting the data |
| Data that is there | For a change, state what becomes of the data already stored |
| Extent | You should give the description the extent the database needs, such as a diagram with a few sentences for a small one |

## Checks

Check the description by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element Content requires stands in the description, complete as Content states |
| Agrees with the schema | Check that the description says nothing the schema of the same version contradicts |
| Questions of the product | Check that each query and change the requirements call for can be answered from the structure |
| Change with data | Check that the way to the next version leaves no stored data untreated |
| Tried | Where the schema exists, you should try the rules the database keeps and the change on a copy of it |

## Relations

| Work product | Relation to the description |
|---|---|
| the software requirements specification | holds the requirements on the data the description meets |
| the high level software design | says which software item owns the database |
| the software design description | designs the units that reach the database, holds the requirements its software item sets on it, and refers to the description for the schema |
| the source code | holds the definitions and the migrations that realize it |
| the decision record | records a choice of the design that was decided apart, such as of the database system |
| the capacity plan | takes the growth from it |
| the product operation guide | tells how the database is run, backed up and brought back |
| the change request | asks for a change of a baselined version |

## Example

Where you form the description or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
