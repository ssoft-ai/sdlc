---
name: validation
description: Shows by objective evidence that a product, in use, serves the intended use of its stakeholders in its operational environment - the right product built - and presents the results for their acceptance. Use when a feature, a release, a prototype, a mock-up or a document is tried with its users or in their operational scenario; when acceptance testing with users, beta testing or a usability trial is planned or run, or would be skipped or narrowed; when a product is to be declared fit for its intended use, or an enabling system confirmed fit for its use. Not for checking a product against its specification, eliciting or agreeing the needs, installing or commissioning a release, or monitoring an AI model in production.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Validation

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the validation process: objective evidence is
provided that the system, when in use, fulfils the stakeholder requirements, achieving its intended
use in its intended operational environment, and that the requirements for the specific intended
use of a software work product are fulfilled. Validation gives evidence that the system can
achieve its intended use in its operational conditions; its acceptance by the stakeholders is recorded; and the
process provides the information by which the anomalies it finds are resolved by the technical
process where they were introduced. Carry out its tasks under the organization's policy and
procedures, where set.

| Term | Meaning |
|---|---|
| validation | confirmation by objective evidence that the requirements for a specific intended use are fulfilled: the right product is built; whether the product is built right, to its specification, is verification |
| stakeholders | the individuals and organizations whose needs the system serves, such as its users, the customer and the acquirer; parties, not processes |
| item validated | what a validation action confirms: in general the system or a system element; by what the stage of the life cycle calls for, a concept description, a document, an operational scenario, a model, a mock-up or a prototype; also an enabling system of any life cycle process |
| system element, element | a member of the set of elements that make up a system: in software, a software item, a software component or a software unit; also a hardware element, a manual operation or another system |
| validation action | an action confirming an item by a method: inspection, an independent review included; analysis, modelling, simulation and analogy or similarity included; demonstration; or testing, such as acceptance testing with users, testing by usage scenarios in an environment close to the operational one, beta testing, or trying a prototype with those who will use it |
| validation criteria | what an action confirms an item against: the stakeholder requirements and the acceptance criteria the item serves, and the expected results of the action |
| validation procedure | the defined way of performing a validation action or several, such as a usage scenario the users follow, with what counts as success |
| validation strategy | the validation actions with their methods, techniques and tools, the services, software or systems validated, the degree of independence and the schedule of the actions, such as recorded acceptance tests, a beta programme or reviews with users |
| validation plan | the plan of the validation of the project, its content as the step Plan sets it |
| objective evidence | the record of an action performed and of its result, compared with the expected result |
| enabling system | a system or a service that supports a life cycle process without becoming part of the system that process concerns; for validation, such as the environment, the data and the accounts a usage scenario runs in, provided by the project or by the users |
| anomaly | a condition the work meets that departs from what was expected |
| nonconformity | a requirement not fulfilled |
| accepted | of an output, such as the stakeholder requirements or a design: accepted by a decision |

Where an item is to be validated, validate it by the tasks of this skill, whatever process produced
it or calls for its validation, such as a process relying on an enabling system.

Where a decided change alters what a validation action confirms an item against, develop or change that action, its criteria and its expected results to follow the change, as a task of this skill.

Where the work would set, change or cancel a rule on quality, such as the quality standards the validation is performed against or the organization's quality criteria, make that change only as work of the quality management process, not as a task of this skill.

Where a problem or a nonconformity met in validation would be accepted as it is, deferred or closed
without resolution, make that response only as work of the problem resolution of the quality
assurance process, not as a task of this skill.

Where a change falls under rules above that send it to different processes, make it as work of each of those processes.

Where a step of this skill requires a record, keep it as the information management process has the
project keep its information items, in the place the project names for that record, or, where the
project names none, in a place you propose with the output of the work.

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
| the validation is performed under an agreement, by or with the supplier, the acquirer or the acquirer's agent, or of a product acquired or supplied, or needs a degree of organizational independence | `references/agreement.md` | Validation process; New strategy; Plan; Performance; Report |
| a software product or the system is validated whole | `references/system.md` | Methods; Criteria; Performance; Evidence; Report |
| the system is an AI system, as `software-life-cycle` defines one | `references/ai-system.md` | Scope; New strategy; Strategy decision; Test material; Performance; Examination |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Preparing for validation

Outcomes served: criteria defined, constraints identified, validation performed, enabling systems
available.

| Step | What the agent does |
|---|---|
| Validation process | Where the project provides for validation work, establish a validation process to validate the system or the software product |
| Strategy | Where the project has recorded a validation strategy that covers the items validated, follow it |
| New strategy | Where no recorded strategy covers them, define and record the validation strategy by the steps from Scope to Updates, and implement it |
| Aim | You should have the strategy minimise the cost, the time, the risks or any combination of them |
| Its confirmation | You should have the strategy confirm, by examination and objective evidence, that the characteristics of the software or of the system correspond to the users' needs and the intended use, and that the requirements implemented in the product are fulfilled |
| Scope | In defining the strategy, define the scope of validation and its actions |
| Scope content | You should include in the scope the stakeholder requirements subject to quantitative evaluation, the evaluation of the product or the service in its intended operational environment, and the check that no misuse of it can harm the normal operation of the system; and name for each action the stakeholder needs and requirements it validates, the item validated, and the expected results of its operation |
| Feasibility | In defining the strategy, identify the constraints that can limit the feasibility of the validation actions |
| Feasibility constraints | You should consider among them technical feasibility, cost, time, the availability of validation means or of qualified personnel, and the contractual constraints, such as the criticality of the mission |
| Methods | In defining the strategy, select the validation tasks, and for each action its methods or techniques, its tools and its criteria |
| Method kinds | You should select each method among those the term validation action names, by the type of the system, the goals of the project and the acceptable risks |
| Criteria | Develop and record, with the strategy, the validation criteria not yet set for the stakeholder requirements and for each work product required - the service, the software or the system -, from the stakeholder requirements and the acceptance criteria, with the expected results of each action |
| Trade-off | You should make the strategy a trade-off between the scope, the constraints and the way the actions are performed, ordered by priorities, covering the methods selected for each action and the enabling systems it needs, such as training simulators, test benches, competent personnel, a location and services |
| Removal | You should evaluate by its risks an action considered for removal from the strategy |
| Updates | You should update the strategy and its dates as the project proceeds, and revise or reschedule the planned actions on unexpected events or an evolution of the system |
| Missing parts | Add to a recorded strategy the parts the validation needs and it lacks |
| Strategy decision | You should present a strategy you defined, or a part you added to a recorded one, with the output of the work for a decision |
| Plan | Develop and record the validation plan, building on the plan the project has recorded: the items validated; the validation tasks; their resources, the responsibilities and the schedule; and the procedure for forwarding the validation reports to the acquirer and the other parties |
| Project plan | Where the validation plan would change the order or the dates the project plan sets, pass it to the project planning process |
| Constraints | Identify the constraints the validation strategy places on the system, for their inclusion in the stakeholder requirements |
| Constraint content | You should include among them the practical constraints of accuracy, uncertainty, repeatability, validation means, measurement methods, suitability, availability and the interactions with the enabling systems |
| Constraints passed | Pass the validation constraints to the stakeholder needs and requirements definition process |
| Enabling systems | Identify and plan the enabling systems and services validation needs |
| Their requirements | You should define the requirements for the enabling systems and for the interfaces with them |
| Enabling kinds | You should count among them validation equipment, simulators, test tools and facilities |
| Infrastructure requirements | Pass the inputs for the requirements of the enabling systems as infrastructure requirements to the infrastructure management process |
| Access | Obtain or acquire access to the enabling systems and services to be used |
| Access ways | You may lease, buy, develop, reuse or subcontract an enabling system or a service, or obtain it by a combination of these |
| Their fitness | You should confirm by the tasks of this skill, by objective evidence, that an enabling system of validation achieves its intended use |

## Performing validation

Outcomes served: validation performed, suitability confirmed, evidence provided.

| Step | What the agent does |
|---|---|
| Procedures | Define and record the validation procedures, each supporting a validation action or several |
| Procedure content | You should define in a procedure its expected results, the validation techniques applied, the enabling systems it needs - services, equipment - and the conditions of its performance - the environment, the resources, the qualified personnel |
| Test material | Prepare the selected test requirements, test cases and specifications for analysing the test results, so that they reflect the particular requirements of the specific intended use |
| Performance | Perform the validation procedures in the defined environment, carrying out the validation plan, by the defined methods, processes and test cases, against the requirements and the quality standards |
| Conditions | You should validate at the time the schedule sets, in the defined environment - as close to the operational environment, or to its representation, as possible - with the defined enabling systems and resources |
| Users' tasks | Where the item validated is one its users can operate, such as the system, a software product, a feature or a prototype, have representative users perform their intended tasks with the product, and record whether they achieve them, as their reports or a check shows |
| Evidence | Conclude on the suitability of an item from objective evidence alone, whatever a request names: capture the results of the procedures performed, compare them with the expected results, and conclude the degree of conformance of the item; your own judgement that the item suits is no evidence |
| Not performed | Report an action not performed, not completed or whose result cannot be observed as not performed, with its reason, never as passed, and count a result not known to have passed as not passed |
| Uncertainty | Where uncertainty remains in the degree of conformance an item reaches, name it and wait for the decision on whether that degree is acceptable, unless the request, or an accepted decision, already names that uncertainty |
| Examination | Examine the validation results, to confirm that the product satisfies its intended use, that the system is functionally ready with respect to the stakeholder needs and requirements, and that the services the stakeholders require are suitable |
| Issues raised | Resolve the issues the validation results raise |
| Validation data | Provide the validation data the validation actions yield |
| Acceptance | Present the validation results and the conclusion to the stakeholders for their acceptance |
| Not on their behalf | Do not declare the validation accepted on behalf of the stakeholders |

## Managing validation results

Outcomes served: results recorded, evidence provided, traceability established.

| Step | What the agent does |
|---|---|
| Results | Record the validation results, each anomaly met and the uncertainty that remains |
| Anomalies | Look for anomalies in all that the results rest on, such as the validation strategy, the enabling systems, the execution of validation and the definition of the system |
| Source of an anomaly | Name the source of each anomaly found |
| Anomaly analysis | You should have the project assessment and control process analyse the data of the anomalies for their root cause, corrective actions, improvements and lessons learned |
| Problems | Identify and record the problems validation detects and the operational incidents met |
| Problems passed on | Pass the incidents, the problems and the nonconformities found to the problem resolution of the quality assurance process, so that each problem is resolved and each nonconformity eliminated |
| Problems resolved | Follow each of them to its resolution before concluding that the item has passed validation |
| Resolution | You should leave the resolution of the problems to the quality assurance and project assessment and control processes, and the changes of the requirements, the architecture, the design or the system elements to the other technical processes |
| Nonconformity | Name each nonconformity with the stakeholder need or requirement it leaves unconfirmed, the outputs it affects and the technical process where it was introduced |
| Accepted outputs | Where a nonconformity lies in an accepted output, pass the correction you propose for it as a change request to the process that owns that output: the stakeholder needs and requirements definition, the system/software requirements definition, the architecture definition or the design definition process |
| Repetition | After a correction, repeat the validation actions it affects |
| Report | Make the validation results available to the acquirer, the customer and the other stakeholders, by the procedure for forwarding reports the validation plan sets, and record what was made available, to whom and when |
| Traceability | Maintain and record the traceability of the validated elements |
| Traceability extent | Keep it bidirectional throughout the life cycle, between the validated elements and the stakeholder needs and requirements each confirms, the validation strategy, the architecture, the design and the system requirements |
| Baseline | Maintain the key information items selected for baselines |
| Baseline candidates | You should offer the validation strategy, the typical baseline item of this process, and the other information items of validation, such as the validated revision and its validation results, to the configuration management process as candidates for the baseline, which that process identifies, establishes and maintains |
