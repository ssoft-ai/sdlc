---
name: analysis-report
description: Forms and keeps the analysis report - the answer to a technical question with the data, the method and the assumptions it rests on -, such as a feasibility study, a load or performance study, a comparison of options by measurement, a spike or trial write-up, a market analysis report or the analysis of a data set for an AI model, what it holds, its states, how it is checked, and an example. Use when the results of a study, a benchmark, a simulation, a prototype or an investigation are written up, corrected or used for another decision; when it is asked what such a report must hold or whether its conclusions can be relied on. Not for the choice made on the results, the experiments and trials by which an AI model is built or chosen, a test that a requirement is met, the cause of a reported problem kept in its report, or a product idea to be justified.
metadata:
  sdlc-refines: system-analysis
  sdlc-level: work-product
---

# Analysis report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `system-analysis` for its work product, the analysis report - "the report" below: the record of an analysis with its question, its results and what follows from them; also called a study, a market analysis report where it analyses a market, and data analysis results where it analyses the data an AI model is built or tested with.
It takes the form the project keeps such results in, such as a page, a file beside the scripts of the measurement or a comment on the issue that asked the question.
An analysis that another process calls for, such as of a deviation, of the results of a review or of a modification, takes the same form: its question is what that process has to know.
The decision record, the verification report and the problem report are other work products.
The terms and the tasks of `system-analysis` apply to it; the rules below add what concerns the report itself.

## Before the work

1. Where the rules of `system-analysis` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The report lets those who decide rely on an answer they did not work out, and lets others repeat, question or reuse it.
It serves the outcomes assumptions agreed and results provided.
It is read by those who asked the question, by those who decide on it, and later by someone who meets a similar question.

## Content

Hold in the report each element below whose condition holds, complete as its last column states.
For a small question, an element may take a few words, and several may share a sentence.
What stands elsewhere, such as the scripts and the raw data, is referred to.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | a title that names the question, the date, the state where it is not plain, and an identifier where the project gives one |
| Performed by | always | who did the analysis, for which organization where that is not plain, and who else contributed, such as an expert asked |
| Question | always | the question, who asked it, which decision depends on it and who takes it, and the goals and the accuracy the answer needs |
| Answer | always | the answer in a sentence or a few, and how sure it is |
| Scope | always | what was analysed, in which version and environment, and what was left out |
| Method | always | how the results were obtained, with the tools, the models and their versions, so that another can repeat it; why this method, where another was at hand; and why a model can be relied on here |
| Data | always | the data used, their origin and their date, and where the raw data and the scripts are kept |
| Assumptions | always | each condition taken as true without a check, who agreed to it, and what changes where it does not hold; or that there is none |
| Criteria | alternatives are compared or ranked, or a result is judged | each criterion with its limit or its weight, those by which alternatives were taken in or left out included |
| Results | always | what was found, with units and with the spread or the uncertainty, the results that speak against the answer included |
| Alternatives | alternatives were considered | each one with its results, and for each one dropped the reason |
| Sensitivity | the answer depends on a value that is uncertain or can change | how the answer changes with it |
| Market | a market is analysed | the opportunities and the time they are open, what drives the business, the costs and the benefits, the possible customers and what marks them, the restrictions, such as by regulation, and the product proposed with its target date |
| Data for a model | the data an AI model is built or tested with are analysed | whether their quantity, their completeness, their distribution and the edge cases in them fit what the model will meet in use; the bias and the signs of poisoning found; which features serve the model; and which other data or processing it needs |
| Earlier analyses | an earlier analysis bears on the question | the reference, and each difference from its results with the reason, or that the reason is not known |
| Conclusions | always | what follows from the results, and what does not |
| Risks | acting on the answer can do harm where it is wrong, or something known beyond the assumptions can make it wrong | each risk, and what would show it |
| Recommendations | the results call for something to be done | what is recommended and why, and who decides on it |
| Needs of the analysis | the analysis brought about requirements for a tool, an environment or a part of the system | each one, and whom it was passed to |
| Terms | a term can be read in different ways | its meaning |
| Changes | the report changed after it was issued | what changed, when and why |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Issued: Issue
    Draft --> Dropped: Drop
    Issued --> Issued: Correct
    Issued --> Issued: Use again
    Issued --> Superseded: Supersede
    Dropped --> [*]
    Superseded --> [*]
```

| State | The report |
|---|---|
| Draft | is being formed, and is no ground for a decision |
| Issued | is with those who asked, and can be relied on within its scope and its assumptions |
| Dropped | was given up, as nobody needs the answer any more |
| Superseded | does not hold or has been replaced by a later analysis, and is kept with a word on that |

## Transitions

Move a report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent, or whoever does the analysis | the question and its scope are set | a draft holding the elements known, the question and the criteria first |
| Issue | the agent | the draft passes the checks below, and the assumptions have the agreement `system-analysis` requires or are marked as not agreed | the report with those who asked and those who decide |
| Drop | those who asked the question; the agent, who records it | the answer is no longer needed | what was found so far kept, where it can serve a later question |
| Correct | the agent | an error is found that can be put right from the data at hand, by the same method | the report corrected, the change noted under Changes, and those who relied on the former version told what it means for them |
| Use again | the agent | another question is to be answered by it | the scope, the assumptions and the versions compared with those of the new question, each difference named to those who ask, and said whether the answer holds for the new question, holds in part, or a new analysis is needed |
| Supersede | the agent | a later analysis gives another answer, or the answer no longer holds or never did, such as after a change of an assumption or an error in the method, and a correction does not mend it | the report marked with the reason, and with the reference to what replaces it where there is one, and those who relied on it told |

## Work

Do the work on the report by the tasks of `system-analysis`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Question first | Write down the question, the criteria and the limits before the results are known; where the results are there already, say which criteria were set after them |
| Answer on top | You should put the answer before the way to it |
| As measured | Give a result as it was obtained, and mark what is measured, calculated, estimated or taken from someone else |
| Against the answer | Name each result that speaks against the answer, and each run left out with its reason |
| Repetition | Repeat a measurement that varies, and give its spread |
| Raw data | Keep the raw data and the scripts where the report can refer to them, without data of persons that the analysis does not need |
| Finding and proposal | Keep what was found apart from what you recommend |
| Negative answer | That something does not work is an answer too: give it, with the conditions it was tried under |
| No answer | Where the data do not answer the question, say so, and what would answer it |

## Checks

Check the report by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the report, complete as Content states |
| Answers the question | Check that the answer is one to the question asked, at the accuracy asked for |
| Follows | Check that each conclusion follows from the results given, and claims no more than the scope covers |
| Repeatable | Check that another could repeat the analysis from the report and what it refers to |
| Figures | Check each figure against the raw data, and each calculated one by calculating it |
| Consistent | Check that no part of the report contradicts another |
| Understood | Check that those who decide can follow the answer without the raw data |
| Can be done | Check that what is recommended can be carried out |

## Relations

| Work product | Relation to the report |
|---|---|
| the decision record | holds the choice made on the report, with its reasons; the report may hold the choice too, where the process that calls for the analysis asks for it or the project keeps no decision record |
| the modification request; the progress report; the review minutes | refer to the report for the analysis of the request, of a deviation or of the results of the review |
| the problem report | holds the analysis of a problem, or refers to the report where that is kept apart |
| the measurement report | tells the values of a measure; the report may draw on them |
| the AI model description | holds the experiments made in building a model; the report answers a question that goes beyond the model |
| the verification report | says whether a requirement is met; the report says what holds and why |
| the system analysis strategy | sets which questions are analysed, by which methods and with which rigor |
| the requirements specification; the architecture description; the design description | take values and choices from the report, and refer to it as their ground; an analysis of the requirements themselves is a report too |
| the capacity plan; the product need assessment; the risk record | rest on figures of the report |
| the data set description | says what a data set is and how it came to be; the report says what an analysis of it showed |
| the traceability record | holds the traces between the results and what they were used for |
| the configuration item | is the report itself, where it stands in a baseline |

## Example

Where you form the report and the project sets no form of its own, read `references/example.md` and follow its form.
