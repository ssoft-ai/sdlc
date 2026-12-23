---
name: verification
description: Checks by objective evidence that a work product or the software is built to its specified requirements, architecture and design - by test, inspection, analysis, demonstration, technical review or qualification testing - and reports each check failed or not run as such. Use when code, a design, requirements or documents are tested, reviewed or analysed against their specification; when a pull request, a change or a document is reviewed and its findings are written; when test cases and their expected results are chosen; when a test or its expected result would be skipped, removed or changed; when a software item or the system is qualification-tested or declared ready for delivery; when a technical review is held. Not for fitness for the intended use, combining parts, or assuring with independence that the work follows the project's rules.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Verification

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the verification process: objective evidence is provided that a system element or the system fulfils its specified requirements and has its specified characteristics, so that each software work product and service of the project reflects the specified requirements.
By the methods, techniques, standards or rules that suit them, the process identifies the anomalies - errors, defects, faults - in any information item, such as the system requirements or the architecture description, in the implemented elements and in the life cycle processes, and provides the information for the decision on them.
Carry out its tasks under the organization's policy and procedures, where set.

| Term | Stands for |
|---|---|
| verification | confirmation by objective evidence that the specified requirements are fulfilled: the product is built right; whether the right product is built is validation |
| work product verified | what a verification action checks: an information item, such as requirements, an architecture description, a design, the source code or a document; a system element; the system; or a process |
| system element, element | a member of the set of elements that make up a system: in software, a software item, a software component or a software unit; also a hardware element, a manual operation or another system |
| software item | source code, object code, control code, control data, or a collection of these |
| verification action | an action checking a work product by a method: inspection, an independent review included; analysis, modelling, simulation and analogy or similarity included; demonstration; or testing |
| verification criteria | what an action checks a work product against: the requirements, the architectural characteristics and the design properties it is to satisfy, and the expected results of the action |
| verification procedure | the defined way of performing verification actions, such as a test procedure, an analysis run or a review checklist |
| verification strategy | the verification actions with their methods, techniques and tools, the work products or processes verified, the degree of independence and the schedule of the actions |
| verification plan | how the verification actions the strategy sets are carried out |
| regression strategy | the verification actions to be repeated on a verified element, and when, after a change of it or of what it rests on |
| objective evidence | the record of an action performed and of its result, such as a test log, an analysis output or the review minutes |
| anomaly | a condition the work meets that departs from what was expected |
| defect | an imperfection of a work product that keeps it from meeting its requirements or its specification |
| nonconformity | a requirement not fulfilled |
| enabling system | a system or a service that supports verification without becoming part of the system |
| accepted | of an output of a process, such as a requirement, an architecture or a design: accepted by a decision, as the project records it |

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
| the project records no verification strategy, plan or regression strategy covering the work products verified or the work at hand, or any of them is defined or changed; or an enabling system verification needs is not yet available | `references/preparation.md` | Strategy in force; Plans in force; Enabling systems; Access |
| the work products verified include requirements, a design, the source code, an integration of elements or documentation | `references/criteria.md` | Criteria; Performance |
| test cases are derived for a test, or the expected result of a test case is set or changed | `references/test-cases.md` | Criteria; Procedures |
| a software item or the system is qualification-tested, or the system is concluded ready for delivery | `references/qualification.md` | Criteria; Procedures; Performance; Results |
| a work product or a change of it is reviewed, in a review of any kind | `references/reviews.md` | Criteria; Performance; Results; Report |
| a technical review - an evaluation of the project's products or services by the parties taking part, on an agenda and criteria they agree - is planned, held or followed up | `references/technical-reviews.md` | Plans in force; Access; Procedures; Performance; Results; Problems; Report |
| the project supplies the product or a service under an agreement, or an element verified is acquired from a supplier | `references/agreement.md` | Performance |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Strategy in force; Criteria; Performance |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Tasks

Outcomes served: constraints identified, approach defined, enabling inputs identified, enabling systems available, element verified, report made, evidence provided, traceability established.

The tasks apply whenever a work product is verified, whatever process produced or changed it, from a run of the tests of a change - "check that the fix passes the tests" - to the verification of the whole system.

| Step | What the agent does |
|---|---|
| Strategy in force | Follow the verification strategy and the regression strategy the project records for the work products verified |
| Plans in force | Carry out the verification plan the project records |
| Constraints | Identify the constraints the verification strategy places on the system that are to enter the system requirements, the architecture or the design |
| Constraint content | You should include among them the practical constraints of accuracy, uncertainty, repeatability, verification means, measurement methods, the needs of system integration, suitability, availability and the interactions with the enabling systems |
| Constraints passed | Record the verification constraints and pass them to the system/software requirements definition, architecture definition and design definition processes |
| Enabling systems | Identify and plan the enabling systems and services verification needs |
| Enabling kinds | You should count among them verification equipment, simulators, test tools and facilities |
| Enabling inputs | Identify the inputs for the requirements of the enabling systems and of the system elements that serve verification |
| Access | Obtain or acquire access to the enabling systems and services to be used |
| Criteria | Develop, for each work product verified, the verification criteria it lacks: the criteria of each requirement, architectural characteristic and design property in the scope, with the expected results of each action |
| Changed criteria | Where a decided change alters what the actions check a work product against, change the criteria and the actions |
| Procedures | Define the verification procedures the actions lack, a procedure supporting any number of actions |
| Procedure content | You should define in a procedure its expected results, the verification techniques applied, the enabling systems it needs, such as services and equipment, and the conditions of its performance, such as the environment, the resources and the qualified personnel |
| Performance | Perform the verification procedures, verifying the work products the strategy defines |
| Conditions | You should verify on the schedule, in the environment, with the enabling systems and with the resources defined |
| Evidence | Conclude on the conformance of a work product from objective evidence alone, whatever a request names: capture the results of the procedures performed, compare them with the expected results, and conclude the degree of conformance of the work product |
| Not performed | Report an action not performed, not completed or whose result cannot be observed as not performed, with its reason and, where a command performs it, the command, never as passed, and count a result not known to have passed as not passed |
| Regression | Where a verified work product, or the requirements, the design or the code it rests on, change, repeat the verification actions the change affects, under the regression strategy |
| Others' outputs | Where the work needs a change in an accepted output of another process, such as a requirement, the architecture, the design, the project plan or a rule on quality the organization sets, such as the coding standard, or the correction of a defect found in it, and no decision opening an act of this skill, such as an agreed change request, carries that change, pass a change request to that process, which decides it, rather than changing that output |
| Results | Record the results of verification, the test logs among them, as a quality record, and each anomaly met in a problem report, as the information management process has the project keep its information items |
| Anomalies | Look for anomalies in all that the results rest on, such as the verification itself, the enabling systems, the execution of verification and the definition of the system |
| Source of an anomaly | Name the source of each anomaly found |
| Anomaly analysis | You should have the project assessment and control process analyse the data of the anomalies, passed in a problem report, for their root cause, corrective actions, improvements and lessons learned |
| Defects | Identify and record each defect found in a defect report, and pass it to the problem resolution of the quality assurance process and, for a defect in an element, to the implementation process with the element |
| Problems | Record the incidents and problems met, each test incident in a test incident report and each problem in a problem report |
| Problems passed on | Pass the incidents, the problems and the nonconformities found to the problem resolution of the quality assurance process, so that each problem is resolved and each nonconformity eliminated |
| Problems resolved | Follow each of them to its resolution before concluding that the work product has passed verification |
| Resolution | You should leave the resolution of the problems to the quality assurance and project assessment and control processes, and the changes of the requirements, the architecture, the design or the elements to the other technical processes |
| Report | Make the verification report available to the acquirer and the other stakeholders, customers included, by the procedure for forwarding reports the verification plan sets, and record what was made available, to whom and when, in the communication record |
| Traceability | Maintain and record the traceability of the verified elements in the traceability record |
| Traceability extent | Keep it bidirectional throughout the life cycle, between the verified elements and the verification strategy, the architecture, the design and the system requirements |
| Baseline | Change an information item of this process that stands in a baseline only through change control, and do so when what it describes changes |
| Baseline candidates | You should offer the verification strategy, the typical baseline item of this process, and the other information items of verification to the configuration management process as candidates for the baseline, which that process identifies, establishes and maintains |
