# Requirements: a skill

The requirements a skill of the catalog meets once it is reworked under the accepted records
(ADR-0009). The requirements of the catalog as a whole stand in `catalog.md`, the decisions
behind them in `docs/adr/`. A statement below is a requirement; a statement saying "should" is a
recommendation, and a statement saying "may" a permission. Where they disagree, the accepted
records stand above this file.

## Form

- A skill follows the [Agent Skills specification](https://agentskills.io/specification), each
  of its rules at the force the specification gives it.
- A skill is a folder named after the skill, holding `SKILL.md`. The folder of the root stands
  directly in `skills/`; the folder of any other skill stands inside the folder of the skill it
  refines.
- The name of a skill uses the ASCII letters `a-z`, the digits `0-9` and the hyphen only, and no
  other skill of the catalog carries it.
- The `description` says what the skill does and when an agent applies it, in the words a
  request for that work carries. Where another skill's description shares its words, the
  description names the feature that tells them apart, never the neighbour.
- The metadata of `SKILL.md` carries the keys `catalog.md` states for the refinement chain.

```
---
name: test-report
description: ...
metadata:
  sdlc-refines: verification
  sdlc-level: work-product
---
```

## Rules and their force

- A rule is an imperative sentence carrying no other rule, its condition first.
- A bare imperative binds; a weaker rule names its force:

| Form | Force | Chosen where |
|---|---|---|
| "Where X, do Y." | binding | the work is wrong or harmful without the rule |
| "Where X, you should Y." | recommended | the agent may depart from the rule, stating the reason |
| "Where X, you may Y." | permitted | the rule permits an option and imposes no duty |

- A skill states this convention before its rules, even where a skill above it states it, and
  nowhere else.
- A binding rule carries no force word, and no heading, column or marker states the force of a
  rule.
- The force follows what the rule protects. The verbal form of the standard a rule comes from is
  a hint, never the deciding ground, and a rule is never weaker than a clear requirement it
  carries.
- Where rules of a skill could apply to the same case and disagree, the skill says which
  governs.

## What a skill holds

- `SKILL.md` teaches the work: its workflow, and the rules by which its result is told to be right.
  A line stands there because the work needs it; where it came from is no reason.
- Each step of the workflow states what it takes, what it gives and what holds before the next
  begins. The workflow states what has to exist before the work, and what the agent does where that
  is missing. A work-product skill takes what has to exist from the skill of its process, and says
  only what is done where it is missing. A language-or-tool skill holds what it changes of the
  workflow it refines.
- A rule by which content is told to be right leads different readers of the same text to the same
  answer.
- What the standards list stands in the reference files, complete: every item of its process in a
  process skill, the inputs and the outputs apart, every element of its work product in a
  work-product skill (`catalog.md`). `SKILL.md` takes from it what a step or a rule needs, and holds
  the inputs and the outputs of a process.
- A statement stands in the most general skill whose work it belongs to. A statement whose subject
  is a particular work product, language or tool stands in the skill of that subject, and in no
  other skill. The `description` may still use any word a request for the skill's work carries.
- The question a work product answers, what it is formed from and when it is needed are statements
  about a process. They stand in the skill of the process whose purpose the work product serves, and
  in no other skill.
- A narrower skill builds on the statements of the skills above it without restating them, the
  convention of force and the section "Before the work" excepted.
- A skill holds no item bound to the regulation of a particular jurisdiction.
- An item stands in a skill where every element of it can be restored from the skill's lines:
  who acts, what is done, to what, under which condition, with which criterion or result, each
  member of an enumeration, each limit and each exception. A line may carry items where each can
  be restored from it whole.
- An item of the reference material is removed only on a trace of a real task showing it unused,
  misleading or in conflict with another, and the change removing it cites that trace. No such item
  is removed before the skeleton is complete. The size of a skill is never capped.
- A statement holding alike for the work products of several processes, such as how a review or
  debugging is done, stands in the skill of the process whose purpose it serves.
- A rule a development method sets holds where the project has chosen the method; a method takes
  no skill of its own.
- A skill states general provisions and holds no rule written for a particular situation that a
  provision can be generalized to cover.
- Where a list of cases in a skill is not fixed, the skill states what the cases share and gives the
  cases as examples, such as after "such as".
- A skill may hold what no standard states, such as a convention, a practice of the field or the
  command of a tool, where its work needs it.
- A skill holds in any project of any user. It names no source of its rules - no standard,
  clause or document - and no remark on a rule's source or its verification. It names no file,
  branch or path of this repository outside its own folder, and no rule of it relies on a part
  read by a particular agent.
- A skill does not depend on how many do the work. A line that assumes an agent working alone,
  or assumes several agents sharing the work, stands in no skill, the section "Before the work"
  excepted.

## Terms

- Apart from the names below, a skill uses the terms of ISO/IEC/IEEE 12207 and ISO/IEC/IEEE
  24765. Where neither has a term, it uses the term of the standard refining the process, then
  the term of the documentation of the language or the tool, then the term agreed in the issue of
  the skill.
- A process is named as the row of its level in `catalog.md` states, and a work product by the
  name that suits its work, chosen with ISO/IEC/IEEE 15289, the process assessment model and
  ISO/IEC 5338 as references, alike in every skill.

## Parts of a process skill

| Part | Holds |
|---|---|
| Purpose | the goal of performing the process, stated in a sentence |
| Workflow | the steps by which the process is performed on the work at hand, and the decisions taken on the way |
| Checks | the rules, holding alike for the outputs of the process, by which they are told right from wrong |
| Outcomes | the outcomes the life cycle standards give the process; each named and observable as an artifact produced, a change of state or a constraint met, with the inputs and the outputs that serve it |
| Activities and tasks | the activities and tasks the life cycle standards give the process, its base practices among them; each task tied to the outcomes it contributes to |
| Inputs | the work products the process uses, each with what the process uses it for and its source: the process or the party outside the life cycle it comes from |
| Outputs | the work products the process produces, and those serving its purpose that other processes produce, each with what the process says of it, as below, and its receiver: the process or the party outside the life cycle it passes to |

Purpose, Workflow, Checks, Inputs and Outputs stand in `SKILL.md`, the other parts in reference
files. Inputs and Outputs stand under the headings `## Inputs` and `## Outputs`, each a table whose
first column, headed "Work product", names the work product and whose last column, headed "Source"
or "Receiver", names where it comes from or goes to. A process skill not yet reworked holds these
tables in its `references/work-products.md`.

| The output serves the purpose of | The process says of it |
|---|---|
| this process | the question it answers; what it cannot be formed without and, told apart from it, what is taken only where it exists; when it is needed |
| another process | what this process puts into it, and when |

A work product serving the purpose of this process that only other processes produce names them in
its row, and "this process" as its receiver.

```
## Outputs

| Work product | Question, or what is put into it | Formed from | When | Receiver |
|---|---|---|---|---|
| the test log | what happened in each test run | the software item or the source code; where they exist, the test procedure and the test data | a test is run | this process |
| the problem report | puts in the failed test, what came out and what was expected | - | the product fails a test | the quality assurance process |
```

## Parts of a work-product skill

`SKILL.md` holds the parts every work on the product needs:

| Part | Holds |
|---|---|
| Purpose | who reads the work product, and what they act or decide on by it |
| Work | the workflow of the work product: the steps by which it is formed and by which one already formed is changed, the rules by which its parts are written well and the decisions taken on the way |
| Checks | the rules by which its content is told right from wrong, held against it before it is handed over |

The references hold the parts read under a condition:

| Part | Holds | Read where |
|---|---|---|
| Form | the few parts the work product takes, each with what stands in it; for a work product that is no document, how it is laid out; where an example can show it, a typical example | the agent forms one and the project sets no form of its own |
| Content | the elements of the work product, each with the condition under which it is required and what makes it complete | an agreement, a standard or the user asks for particular elements |
| States | the states the work product passes through from its creation to its disposal | the work approves, issues, replaces or ends the work product, or changes one already approved or issued |
| Transitions | each transition between its states: who performs it, the result that completes it and the condition that starts it, such as a change of state of another work product; the condition of its creation stands in the skill of its process | as the states |
| Relations | the work products to check when it changes, and those whose change has it checked, each with what to check | a change in the work product reaches another, or a change in another reaches it |

- The rules name what the readers of the work product act or decide on, and keep out what they do
  not, and what belongs to a work product made to fulfil it: a statement that another right
  implementation would make untrue.
- The rules, and not the form alone, say what a fact has to state to be complete, such as who does
  a task and by when.
- The form gives each fact a place of its own; a part that needs it elsewhere refers to it.
- The form names only what nearly every such work product needs. An element it leaves out
  counts as missing only where an agreement, a standard or the user asks for the elements.

States and Transitions should be given as a state machine diagram where an agent follows it more
readily than prose.

## Parts of a language-or-tool skill

The skill holds what the language or the tool changes in the work-product skill it refines, its
limits included, under the names of the parts below. A part the language or the tool leaves
unchanged is absent; Purpose is always present. What the language or the tool does apart from the
work product stands in its own documentation and in no skill.

| Part | Holds |
|---|---|
| Purpose | the language or the tool, the work product, and the work the skill applies to |
| Form | the parts the language or the tool sets, their order, and a typical example |
| Content | the construct, the field or the file that carries an element of the work product |
| States | how the tool shows a state of the work product |
| Transitions | the command or the act that performs a transition, and the result that shows it completed |
| Work | the constructs and the commands to use or to avoid in the steps of the work |
| Checks | the criteria the language or the tool adds, and the command that runs a check, with the result that passes it |

## Files and references

- `SKILL.md` holds what applies whenever the skill is active. Material that applies only under a
  condition, and data consulted rather than followed, stand in reference files that `SKILL.md`
  names together with the condition under which the agent reads each.
- A skill holds the section "Before the work" ahead of every other `##` section stating rules,
  where it refines a skill or names a file under a condition. The section has the agent:
  - load first the skill it refines, where the rules of that skill are not in the conversation;
  - decide on each file named under a condition, in a message to the user and not in the final one,
    and read each file whose condition holds, before the agent changes or judges anything;
  - read a file whose condition comes to hold later, or that a rule carried out refers to, before
    going on.
- A file of the skill, outside the folders of the skills it holds, is reached through
  `SKILL.md`, which names it by its path from the skill's folder, `<directory>/<file>`, alone in
  backticks, the directory standing directly inside the skill's folder.
- Nothing is repeated across the files of a skill, apart from what `SKILL.md` takes from the
  reference material.
- A skill refers in backticks to no skill outside its chain of `sdlc-refines`: it names neither
  a skill below it nor a skill beside it.

## Review of a skill

- A review carries out the workflow on a task of the kind the skill is for, with nothing but the
  skill, the skills above it and the material of the task. A step that cannot be carried out as
  written, or that gives nothing a later step or a reader uses, is a finding.
- It holds the rules against a right result and a wrong one. A wrong result the rules let pass, and
  a right one they turn down, are findings.
- It compares the reference files with the standards last. A missing item is a finding on the
  reference files and no reason to lengthen the workflow.
- Agreement with the standards is no reason to accept a skill.
