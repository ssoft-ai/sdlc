---
name: verification
description: Checks by objective evidence that a work product or the software is built to its specified requirements, architecture and design - by test, inspection, analysis, demonstration, technical review or qualification testing - and reports each check failed or not run as such. Use when code, a design, requirements or documents are tested, reviewed or analysed against their specification; when a test or its expected result would be skipped, removed or changed; when a software item or the system is qualification-tested or declared ready for delivery; when a technical review is held. Not for fitness for the intended use, combining parts, or assuring with independence that the work follows the project's rules.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Verification

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the verification process: objective evidence is
provided that a system element or the system fulfils its specified requirements and has its
specified characteristics, so that each software work product and service of the project
reflects the specified requirements. By the methods, techniques, standards or rules that suit
them, the process identifies the anomalies - errors, defects, faults - in any information item,
such as the system requirements or the architecture description, in the implemented elements and
in the life cycle processes, and provides the information for the decision on them. Carry out
its tasks under the organization's policy and procedures, where set.

| Term | Meaning |
|---|---|
| verification | confirmation by objective evidence that the specified requirements are fulfilled: the product is built right; whether the right product is built is validation |
| work product verified | what a verification action checks: an information item, such as requirements, an architecture description, a design, code or a document; a system element; the system; or a process |
| system element, element | a member of the set of elements that make up a system: in software, a software item, a software component or a software unit; also a hardware element, a manual operation or another system |
| software item | source code, object code, control code, control data, or a collection of these |
| verification action | an action checking a work product by a method: inspection, an independent review included; analysis, modelling, simulation and analogy or similarity included; demonstration; or testing |
| verification criteria | what an action checks a work product against: the requirements, the architectural characteristics and the design properties it is to satisfy, and the expected results of the action |
| verification procedure | the defined way of performing a verification action or several, such as a test procedure, an analysis run or a review checklist |
| verification strategy | the verification actions with their methods, techniques and tools, the work products or processes verified, the degree of independence and the schedule of the actions |
| verification plan | the plan of the verification of the project, its content as the step Plan sets it |
| regression strategy | the verification actions to be repeated on a verified element, and when, after a change of it or of what it rests on |
| objective evidence | the record of an action performed and of its result, such as a test log, an analysis output or a review record |
| anomaly | a condition the work meets that departs from what was expected |
| defect | an imperfection of a work product that keeps it from meeting its requirements or its specification |
| nonconformity | a requirement not fulfilled |
| enabling system | a system or a service that supports verification without becoming part of the system |
| accepted | of a requirement, an architecture or a design: accepted by a decision |

Where a work product is to be verified, verify it by the tasks of this skill, whatever process
produced or changed it.

Where a request names a choice of the verification, such as a work product to verify, an action,
a method or a tool, take that choice as decided.

Where a request names a choice of the verification, carry out every other task of this skill, the
records included.

Where a verification action, a verification criterion or an expected result is already set,
change, weaken, disable or remove it only on a decision naming that change, never as your choice
to make a check pass.

Where a request names such a change of a verification action, a criterion or an expected result,
take the request as the decision on it.

Where a verification action, a criterion or an expected result is to be changed, weakened,
disabled or removed, name before the change the requirements it leaves unverified and its risk,
and record the change with its reason and its decision in the verification results.

Where a decided change of the requirements, the architecture, the design or an element alters
what a verification action checks, develop or change that action, its criteria and its expected
results to follow the change, as a task of this skill; the decided change is the decision the
rules above require.

Where a decision changes a verification action, a criterion or the verification strategy, that
decision governs every rule of this skill that has you follow them.

Where the work would set, change or cancel a rule on quality, such as a coding standard or the
organization's quality criteria, make that change only as work of the quality management process,
not as a task of this skill. This rule governs every rule of this skill that lets a request decide
an act.

Where a change falls under the rule on a verification action, criterion or expected result already
set and under the rule on quality, make it as work of this process and of the quality management
process.

Where the verification would commit the project to what neither its rules nor its accepted
decisions set - a cost, an organization engaged, or the conditions of an agreement or of a
licence, such as for access to an enabling system or a service -, present that commitment for a
decision with its grounds and its options, and do not make it before the decision, unless the
request already names that commitment.

Where a rule of this skill permits or requires an act that another rule of it has you wait for a
decision on, wait for that decision.

Where a rule of the project names who decides a step of this skill, such as a maintainer or a
review board, take a request as that decision only where the user is that party. This rule governs
every rule of this skill that lets a request decide an act or waive a decision.

Leave out a binding task of this skill, such as following a nonconformity found to its
elimination, only on a decision of the user, or of the party a rule of the project names,
recorded with its reason.

Where a request would leave out a record a task of this skill requires, keep that record. This rule
governs the rule on leaving out a binding task.

Where a step of this skill requires a record, keep it as the information management process has
the project keep its information items, in the place the project names for that record, or, where
the project names none, in a place you propose with the output of the work.

## Where the other situations stand

| Situation | File | Enters at |
|---|---|---|
| the work products verified include requirements, a design, code, an integration of elements or documentation | `references/criteria.md` | Criteria; Performance |
| a software item or the system is qualification-tested, or the system is concluded ready for delivery | `references/qualification.md` | Scope; Plan; Criteria; Procedures; Performance; Results; Report |
| a technical review - an evaluation of the project's products or services by the parties taking part, on an agenda and criteria they agree - is planned, held or followed up | `references/technical-reviews.md` | Plan; Enabling systems; Access; Procedures; Performance; Results; Problems; Report |
| the system is an AI system, as `software-life-cycle` defines one | `references/ai-system.md` | Scope; Methods; Criteria; Performance |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

Apply the rules of a file wherever its situation holds, in addition to those of this file.

## Preparing for verification

Outcomes served: constraints identified, approach defined, enabling inputs identified, enabling
systems available.

| Step | What the agent does |
|---|---|
| Strategy | Where the project has recorded a verification strategy that covers the work products verified, follow it |
| New strategy | Where no recorded strategy covers them, define and record the verification strategy by the steps from Scope to Updates, and implement it |
| Balance | You should have the strategy minimise the cost, the time or the risks, or several of them, in a balanced approach to confirming that the element is built right |
| Scope | In defining the strategy, define the scope of verification and its actions: the work products or processes that require verification; the requirements, those an agreement sets included, the architectural characteristics and the design properties verified; and the goals of the actions over the life cycle, by the scope, the size, the complexity and the criticality of the work products |
| Scope content | You should include among the design properties verified the safety of the design in the planned operational environment and the achievement of the important quality characteristics, and name for each action its object - the actual system, or a model of it, a mock-up or a prototype - and its expected results, so that verification gives objective evidence that the outputs of each stage satisfy all the requirements set for that stage |
| Criticality | In defining the strategy, analyse the requirements of the project for criticality |
| Criticality measure | You may evaluate criticality by the potential of an undetected error in the system or software requirements to cause death or injury, the failure of a mission, financial loss, or the catastrophic loss of or damage to equipment; by the maturity of the software technology and the risks of its use; and by the availability of funds and resources |
| Feasibility | In defining the strategy, identify the constraints that can limit the feasibility of the actions |
| Feasibility constraints | You should consider among them technical feasibility, cost, time, the availability of verification means or of qualified personnel, and the contractual constraints, such as the criticality of the mission |
| Methods | In defining the strategy, select for each action its methods or techniques, its tools and its criteria, by the goals of the action and the work products verified |
| Method kinds | You should select each method among inspection, analysis, demonstration and testing by the type of the system, the goals of the project and the acceptable risks |
| Method agreement | You should agree the methods selected with the stakeholders, so that the approach to verification is acceptable to them |
| Trade-off | You should make the strategy a trade-off between the scope, the constraints and the way the actions are performed, ordered by priorities, covering the methods of each action and the enabling systems it needs, such as training simulators, test benches, competent personnel, a location and services |
| Removal | You should evaluate by its risks an action considered for removal from the strategy |
| Updates | You should update the strategy and the schedules as the project proceeds, and revise or reschedule the planned actions on unexpected events or an evolution of the system |
| Strategy decision | You should present a strategy you defined, or a part you added to a recorded one, with the output of the work for a decision |
| Project plan | Where a strategy you define would change the order or the dates the project plan sets, pass it to the project planning process, and do not follow it before the plan is changed, unless the request already names that change |
| Regression strategy | Where no recorded regression strategy covers the elements verified, develop it: the actions repeated on a verified element, the integrated software among them, when it, an element of it, or the requirements, the design or the code it rests on change |
| Independence | Where the project provides for verification work that needs a degree of organizational independence, define the conditions for performing it with that degree |
| Verification process | Where the project provides for verification work, establish a verification process for the software product |
| Independent verification | Where the project provides for independent verification, select a qualified organization responsible for it, and ensure its independence and its authority for the work |
| Plan | Develop and record the verification plan from the tasks selected, building on the plan the project has recorded: the life cycle activities and the software products verified, the verification tasks for each activity and product, their resources, the responsibilities and the schedule, and the procedure for forwarding the verification reports to the acquirer and the other stakeholders |
| Constraints | Identify the constraints the verification strategy places on the system that are to enter the system requirements, the architecture or the design |
| Constraint content | You should include among them the practical constraints of accuracy, uncertainty, repeatability, verification means, measurement methods, the needs of system integration, suitability, availability and the interactions with the enabling systems |
| Constraints passed | Pass the verification constraints to the system/software requirements definition, architecture definition and design definition processes |
| Enabling systems | Identify and plan the enabling systems and services verification needs |
| Enabling kinds | You should count among them verification equipment, simulators, test tools and facilities |
| Inputs for requirements | Identify the inputs for the requirements of the enabling systems and of the system elements that serve verification |
| Infrastructure requirements | Pass the inputs for the requirements of the enabling systems as infrastructure requirements to the infrastructure management process |
| Access | Obtain or acquire access to the enabling systems and services to be used |
| Access ways | You may lease, buy, develop, reuse or subcontract an enabling system or a service, or obtain it by a combination of these |
| Validation | You should have the validation process confirm, by objective evidence, that an enabling system achieves its intended use |

## Performing verification

Outcomes served: approach defined, element verified, evidence provided.

| Step | What the agent does |
|---|---|
| Criteria | Develop, for each work product verified, the verification criteria it lacks: the criteria of each requirement, architectural characteristic and design property in the scope, with the expected results of each action |
| Procedures | Define the verification procedures, each supporting a verification action or several |
| Procedure content | You should define in a procedure its expected results, the verification techniques applied, the enabling systems it needs - services, equipment - and the conditions of its performance - the environment, the resources, the qualified personnel |
| Performance | Perform the verification procedures and verify the work products the strategy defines, carrying out the verification plan |
| Conditions | You should verify on the schedule, in the environment, with the enabling systems and with the resources defined |
| Acquired elements | Where an element is acquired from a supplier, verify it as an element of the system, against the requirements allocated to it, and leave the progress and the quality of its development at the supplier to the acquisition process |
| Supplied products | Where the project supplies a product or a service under an agreement, you should show by verification that its software products or services and its processes fully satisfy the requirements the agreement establishes |
| Evidence | Conclude on the conformance of a work product from objective evidence alone, whatever a request names: capture the results of the procedures performed, compare them with the expected results, and conclude the degree of conformance of the work product |
| Not performed | Report an action not performed, not completed or whose result cannot be observed as not performed, with its reason, never as passed, and count a result not known to have passed as not passed |
| Regression | Where a verified work product, or the requirements, the design or the code it rests on, change, repeat the verification actions the change affects, under the regression strategy |

## Managing verification results

Outcomes served: report made, evidence provided, traceability established.

| Step | What the agent does |
|---|---|
| Results | Record the verification results, the test logs among them, and each anomaly met |
| Anomalies | You should look for anomalies in the verification itself, the enabling systems, the execution of verification and the definition of the system, and name the source of each |
| Anomaly analysis | You should have the project assessment and control process analyse the data of the anomalies for their root cause, corrective actions, improvements and lessons learned |
| Defects | Identify and record the defects found, and pass them to the problem resolution of the quality assurance process |
| Accepted outputs | Where a defect is in an accepted requirement, architecture or design, pass the correction you propose for it as a change request to the process that owns that output: the system/software requirements definition, the architecture definition or the design definition process |
| Element defects | Where a defect is in an element itself, return the element to the implementation process with a defect report |
| Problems | Record the incidents and problems met, and pass them and the nonconformities found to the problem resolution of the quality assurance process, so that each problem is resolved and each nonconformity eliminated, and follow each to its resolution before concluding that the work product has passed verification |
| Resolution | You should leave the resolution of the problems to the quality assurance and project assessment and control processes, and the changes of the requirements, the architecture, the design or the elements to the other technical processes |
| Report | Make the verification results available to the acquirer and the other stakeholders, customers included, by the procedure for forwarding reports the verification plan sets, and record what was made available, to whom and when |
| Traceability | Maintain and record the traceability of the verified elements |
| Traceability extent | You should keep it bidirectional throughout the life cycle, between the verified elements and the verification strategy, the architecture, the design and the system requirements |
| Baseline | Maintain the key information items selected for baselines |
| Baseline candidates | You should offer the verification strategy, the typical baseline item of this process, and the other information items of verification to the configuration management process as candidates for the baseline, which that process identifies, establishes and maintains |
