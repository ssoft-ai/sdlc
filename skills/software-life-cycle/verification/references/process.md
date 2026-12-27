# The verification process

| Name | Statement | Observable as |
|---|---|---|
| purpose | the purpose the opening of `SKILL.md` states, with the purposes of qualification testing and of technical reviews the openings of `references/qualification.md` and `references/technical-reviews.md` state | - |
| constraints identified | the verification constraints that influence the requirements, the architecture or the design are identified | the constraints recorded and passed to the system/software requirements definition, architecture definition and design definition processes |
| approach defined | a verification strategy is developed and implemented; the verification criteria of all the required work products are identified, the criteria for evaluating conformance to the system requirements and the criteria by which the integrated software demonstrates compliance with the software requirements among them; a regression strategy is developed and applied for retesting the integrated software when its software items change | the verification strategy, the verification plan and the regression strategy recorded, and the criteria and the expected results of each action defined |
| enabling inputs identified | the inputs for the requirements of any enabling systems or system elements that serve verification are identified | the enabling systems planned, and the inputs for their requirements passed as infrastructure requirements |
| enabling systems available | any enabling systems or services verification needs are available | access obtained to each enabling system and service planned |
| element verified | the system or the system element has passed verification: the required verification actions are performed, the integrated system and the integrated software are tested against the criteria defined and the test results recorded, and the integrated software is retested under the regression strategy when its software items change | the results of each action performed recorded against its criteria, each requirement in scope reported as passed, failed or not performed |
| readiness confirmed | the readiness of the system for delivery is assured | the conclusion on readiness recorded with the qualification test results, and those results communicated to the stakeholders |
| report made | a report giving the information for corrective actions is made: the defects are identified and recorded, and the verification report is made available to the acquirer and the other stakeholders | each anomaly, defect and problem recorded with its source and passed to its resolution; the record of the report made available, to whom and when |
| evidence provided | objective evidence that the realized system fulfils the requirements, the architecture and the design is provided | the records of the procedures performed, their results compared with the expected ones |
| traceability established | traceability of the verified system elements is established | the traceability record, bidirectional, between the verified elements and the verification strategy, the architecture, the design and the system requirements |
| technical reviews held | technical reviews are held on the needs of the project: the status and the products of an activity are evaluated through them, their results are made known to all the participating parties, their action items are tracked to closure, and the risks and problems they find are identified and recorded | the review minutes of each technical review, with the evaluation of its adequacy, distributed; each action item closed by its criteria; the risks and problems recorded and passed on |

## Terms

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

## Tasks

Outcomes served: constraints identified, approach defined, enabling inputs identified, enabling systems available, element verified, report made, evidence provided, traceability established.
Carry them out under the policy and the procedures of the project, where set.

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
