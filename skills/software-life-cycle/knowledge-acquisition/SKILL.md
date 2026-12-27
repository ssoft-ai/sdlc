---
name: knowledge-acquisition
description: Elicits the knowledge of the domain and of the problem an AI model is built from - studying publications, analysing data, interviewing or observing experts -, within a scope and criteria set first, stored and traced to its sources. Use when the rules, facts or expertise a heuristic or rule-based model is to encode must be gathered, or the understanding of the domain that guides the data and the development of a machine learning model; when experts, stakeholders or the literature of a domain are consulted to build a model. Not for preparing the data sets themselves, nor for knowledge kept for the organization at large.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Knowledge acquisition

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the knowledge acquisition process of an AI system: the
knowledge needed to build its models is obtained, for a machine learning model as for a heuristic
model. Carry out its tasks under the organization's policy and procedures, where set.

The knowledge this skill acquires is the knowledge of the domain and of the problem that building
the models needs. The knowledge, skills and assets of the organization at large, the elements of an
AI system included, are managed by the knowledge management process; the data of a machine learning
model are collected and prepared by the AI data engineering process.

| Term | For knowledge acquired to build a model |
|---|---|
| source of knowledge | a publication or another document, data, or a person holding the knowledge: a domain expert, a stakeholder |
| scope and criteria of knowledge acquisition | the domain and the aspect of it the knowledge concerns, and how current the knowledge has to be |
| knowledge engineer | the role that usually takes part in knowledge acquisition, whoever the project assigns to it |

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
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Defining the knowledge needed

Outcomes served: knowledge identified.

| Step | What the agent does |
|---|---|
| Scope | Define the scope and the criteria of knowledge acquisition before any other task of this skill, taking into account the requirements of the model |
| Sources | Find the sources from which the knowledge the scope names can be extracted or obtained |
| Selection | Select the sources from which the knowledge the scope names can be acquired under its criteria |
| Way | You may acquire the knowledge by research, by involving domain experts, or by combining them |

## Eliciting and collecting the knowledge

Outcomes served: knowledge identified, knowledge stored.

| Step | What the agent does |
|---|---|
| Elicitation | Acquire the knowledge from the sources selected so as to elicit it: study the publications, analyse the data, interview or observe the experts |
| Collection | Collect the knowledge of the domain and of the problem the scope names by study, by interviews or another elicitation method, by data analysis, by acquiring documented knowledge, by involving the stakeholders who hold the knowledge, or by a combination of these |
| Data analysis | You may draw, in collecting and refining the knowledge, on the analysis of data that the AI data engineering process does |
| Reuse | You should consider, in collecting the knowledge, reusing the knowledge of proven typical solutions applicable to developing the model |

## Managing the results of knowledge acquisition

Outcomes served: knowledge stored, traceability ensured.

| Step | What the agent does |
|---|---|
| Results | Manage the results of knowledge acquisition - the scope and criteria, the sources selected and the knowledge collected -, storing them in the place the project names, or in one you propose where none is named |
| Traceability | Keep each piece of knowledge collected traceable to its source and to the scope and criteria it was acquired under |
| Passing on | Pass the knowledge acquired to the processes that build the model: the implementation process, which after acquisition formalises it within a heuristic model, procedurally or declaratively, so that the algorithms of the model can use it - the conversion into a form a knowledge-based system can process further -, and develops a machine learning model under its guidance; the maintenance process, which updates a heuristic model by it; the AI data engineering process, which selects and prepares the data of a machine learning model by it |
| Sharing | You may share the knowledge collected for the project with other project teams through the knowledge management process: the repositories where sets of knowledge are kept and the registries recording the use of each set |
