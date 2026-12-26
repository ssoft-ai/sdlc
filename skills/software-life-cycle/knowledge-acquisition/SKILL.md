---
name: knowledge-acquisition
description: Finds out what an AI model has to know of its field - the rules of a rule-based system, what a prompt tells a language model, what one must understand to choose training data - from experts, documents and data, and keeps it with its sources. Use when an expert is interviewed or observed, or guidelines, papers or data are studied, for a model; when what they say is written down as rules or facts to be encoded; when it is asked where a rule of a model comes from; when sources disagree, or what a model rests on has changed. Not for preparing data sets, for coding the rules, for finding out what users need, nor for keeping for colleagues what a project's own people have learned.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Knowledge acquisition

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the knowledge acquisition process of an AI system: what its models have to be built from is found out, kept, and can be followed back to where it came from.
Follow the organization's policy and procedures for this process, where the organization has set them.

| Term | Meaning |
|---|---|
| knowledge | what one has to know of the domain and of the problem to build a model, such as the rules an expert decides by |
| source | where the knowledge comes from: a document, data, or a person who has it, such as an expert or another stakeholder |
| acquired knowledge | what the project has recorded of the knowledge, such as a page or a file beside the rules |
| expert | a person who knows the domain, such as someone who does the work the model is to take over |

Leave these to another process:

| Act | Process |
|---|---|
| data a model is trained or tested on are collected and prepared | AI data engineering |
| the knowledge is brought into a form a model computes with, such as rules, probabilities or a prompt | implementation; for a model in use, maintenance |
| what the project's own people have learned is kept for others | knowledge management |

## Before the work

1. Where the rules of `software-life-cycle` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

| Situation | File | Enters at |
|---|---|---|
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Gathering the knowledge

Outcomes served: knowledge identified, knowledge stored.

You may leave out a step of this skill whose result the project already holds or whose subject the work does not touch.

| Step | What the agent does |
|---|---|
| Scope | Define first, from the requirements of the model, which domain and which aspect of it the knowledge has to cover |
| Criteria | Define what the knowledge has to meet, such as how current it has to be |
| At hand already | You should look for knowledge that earlier work has gathered, such as on proven solutions that suit the model |
| Sources | Find the sources that can give the knowledge, such as publications, data or experts |
| Selection | Select those that can give it under the criteria |
| Elicitation | Draw the knowledge out of each source in a way that suits it, such as by studying a publication, analysing data, or interviewing or observing an expert |
| Talks | Where you cannot speak with a person yourself, prepare the questions for someone who does |
| Real cases | You should have experts asked how they decided real cases, doubtful ones and exceptions included |
| Confirmed | Have a person confirm what you wrote down from their words, or mark it as not confirmed |
| Data | Where data are a source, you may have them prepared and analysed by the AI data engineering process |
| Own knowledge | Treat what you know of the domain yourself as supposed until a source confirms it |
| Contradiction | Where sources contradict each other, present what each says to the user, or to whoever answers for the domain, for the decision on what holds |
| Gaps | Tell the user what of the scope no source has given |

## Keeping and passing on the knowledge

Outcomes served: knowledge stored, traceability ensured.

| Step | What the agent does |
|---|---|
| Record | Record as the acquired knowledge the scope, the criteria, the sources selected and what was found out |
| Place | Where the project names no place for it, propose one |
| Traceability | Keep each piece of knowledge traceable to its source and to the scope and the criteria it was acquired under |
| Supposed | Mark what is concluded or supposed rather than said by a source |
| Single pieces | You should state each piece so that it can be checked and encoded by itself, such as a rule with its condition and its exceptions |
| Changes | Where a source, the scope or a criterion changes, check the knowledge that rests on it and correct what no longer holds |
| Passing on | Pass the knowledge, and each change of it, to those who build or update the model by it or prepare its data |
| Sharing | You may offer it to other projects through the knowledge management process |
