---
name: operation
description: Runs software in use so that it delivers its services - operates it in its environment, monitors its services and performance, responds to incidents and contingencies, and supports its customers and users. Use when an alert, an outage, an incident or a measure out of limits is met in a running service; when a restart, a failover, a switch to a backup mode or a restore is considered to keep the service going, rather than a fault corrected; when how a service is operated, monitored, staffed or supported is set up; when a new release is tested in operation against the criteria for operational use; when a user asks for help, reports a problem or makes a request, or their satisfaction is assessed. Not for installing or commissioning a release, correcting or changing the software, judging its fitness for its intended use, monitoring an AI model for drift, or providing the means the project works with.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Operation

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the operation process: the system is used to deliver
its services. The process establishes the requirements for operation, assigns personnel to
operate the system, monitors the services and the performance of the operators with the system,
and identifies and analyses the operational anomalies against the agreements, the stakeholder
requirements and the organizational constraints, so that the services are sustained. For
software, the product is used in its intended environment, its correct and efficient operation is
ensured, and its customers are supported at an acceptable level of service. Carry out its tasks
under the organization's policy and procedures, where set.

| Term | Meaning |
|---|---|
| operation | the use of the system to deliver its services: running it by its strategy and its documentation, monitoring its services and its performance, responding to anomalies and contingencies, and supporting its customers |
| operational environment | the environment the system is used in, such as the servers or the cloud resources that run it, or the users' machines |
| operator | a person or an organization that performs the operations of the system; the agent, where the operator functions are assigned to it |
| operator action | an action on the system in its operational environment, such as stopping or starting a service, a switch to a backup mode, a restoration from a copy, a contingency operation or a step of an operating procedure |
| operating procedure | an approved instruction for a case of operation, such as an incident instruction, a recovery plan or a continuity plan |
| operation strategy | the approach to operation and support the project records: the duties of the operators and of support, the environments and the constraints of operation, the operational standards, the operating procedures, the limits of the performance parameters and the plan of operation |
| performance parameter | a measure of the system or of its services with the permissible limits the operation strategy sets, such as an error rate, a response time or an availability |
| criteria for operational use | the criteria by which the conformance of the system to the agreed requirements is shown and each release is evaluated in its operational testing |
| contingency operation | an operation for special conditions, such as a backup mode while the normal mode is restored, a shutdown of the system or of its elements, or a recovery procedure |
| enabling system | a system or a service that supports operation without becoming part of the system, such as the hosting, the monitoring service or the place the project keeps its problem reports |
| operated element | a system element in operation, with its version and its configuration |
| anomaly | a condition the work meets that departs from what was expected |
| operational incident | an event in operation that disrupts or can disrupt the services, such as a failure of the system or an error in its data |
| customers | the acquirer and the users of the services of the system; parties, not processes |
| acquirer | the other party to the agreement under which the system or its services are provided; a party, not a process |
| supplier organization | the organization that supplied the product; a party, not a process |

Where a system, a release or a change of the system in operation is to be operated, operate it by
the tasks of this skill, whatever process brought it into operation or changed it, such as the
transition process or the maintenance process.

Perform an operator action only where the operator functions are assigned to you or a request
names that action.

Where a request names an operator action and the operator functions are not assigned to you, take
the request as assigning you that action alone.

Where the work would change an element of the system in operation - correct it, add a function or
a feature omitted before, enhance it, or repair or replace it, preventively included -, make that
change only as work of the maintenance process, not as a task of this skill.

Where the work would install a release in its operational environment, make that installation
only as work of the transition process, not as a task of this skill.

Where obtaining an enabling system or applying a resource of operation would acquire an element of
the infrastructure, or put into service or change an element of the infrastructure others use,
make that change as work of this process and of the infrastructure management process.

Where an operational incident or a problem would be accepted as it is, deferred or closed without
resolution, make that response only as work of the problem resolution of the quality assurance
process, not as a task of this skill.

Where a change falls under rules above that send it to different processes, make it as work of
each of those processes.

Where an agreement covers the operation or the support of the system, carry out the duties of
operation and support it sets, such as the assistance, the service levels and the reports it
requires. This rule governs every rule of this skill that permits another option.

Where a step of this skill requires a record, keep it as the information management process has
the project keep its information items, in the place the project names for that record, or, where
the project names none, in a place you propose with the output of the work.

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
| a release of the system, a modification included, is to be taken into operational use, or the system replaces a system being retired | `references/release.md` | Testing procedures; Criteria; Use; Results; Baseline |
| the system is an AI system, as `software-life-cycle` defines one | `references/ai-system.md` | New strategy; Missing parts; Constraints; Resources; Use; Monitoring |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Preparing for operation

Outcomes served: constraints identified, enabling systems available, operators available, services
delivered, performance monitored, customer supported.

| Step | What the agent does |
|---|---|
| Strategy | Where the project has recorded an operation strategy that covers the system and its operational environment, follow it |
| New strategy | Where no recorded strategy covers them, define and record the operation strategy - the duties, the environments and the constraints of operation and support -, with the operational standards and the plan of operation, and carry out that plan |
| Missing parts | Add to a recorded strategy the parts operation needs and it lacks |
| Strategy decision | Before you follow a strategy you defined, or a part you added to a recorded one, have it decided |
| Strategy content | You should define in the strategy the approaches, the work schedules, the resources and what operation specifically requires |
| Capacity | Where the load expected may exceed what the service is known to carry and no capacity plan covers it, you should propose one with the output of the work |
| Capacity passed | Where a capacity plan is in force, pass it to the infrastructure management process |
| Strategy scope | You may include in the strategy the suitability of the services as they are put in place, perform as intended and are withdrawn, with their coordination with the earlier, parallel or continuing services of other systems |
| Operators planned | You may include in the strategy the staffing and the work schedules of the operators |
| Modifications planned | You may include in the strategy the release and re-acceptance criteria and the schedules of the modifications that sustain or enhance the services |
| Modes planned | You may include in the strategy the approach to the modes of operation in the concept of operations, normal and for the contingencies foreseen |
| Measures planned | You may include in the strategy the performance measures that give insight into the levels of performance |
| Safety planned | You may include in the strategy the operational and occupational safety of the operators and of the other persons using the system or in contact with it, under the safety rules |
| Environment planned | You may include in the strategy the protection of the environment and the sustainability of operation |
| Threats monitored | You may include in the strategy the monitoring of changes in the threats, with the results of the monitoring of operation |
| Service requirements | Where the acquirer sets the service requirements, record those the strategy serves |
| Added service requirements | Where the strategy adds service requirements to those the acquirer sets, give them to the acquirer |
| Constraints | Identify and record the constraints operation places on the system that are to enter the system requirements, the architecture or the design |
| Constraints passed | Pass the operation constraints to the system/software requirements definition, architecture definition and design definition processes |
| Enabling systems | Identify and plan the enabling systems and services operation needs |
| Their requirements | Define the requirements for the enabling systems and for the interfaces with them |
| Infrastructure requirements | Pass the requirements of the enabling systems as infrastructure requirements to the infrastructure management process |
| Access | Obtain or acquire access to the enabling systems and services to be used |
| Their fitness | You should have the validation process confirm, by objective evidence, that an enabling system achieves its intended use in providing its functional capabilities |
| Qualification requirements | Define and record the qualification and training requirements of the personnel operation needs |
| Requirements passed | Pass the qualification and training requirements, with the number of operators needed, to the human resource management process, which obtains and trains the personnel |
| Assignment | Have the operator functions assigned to personnel whose training and qualification a record shows |
| Qualification content | Include in the training and the qualification the understanding of the system in its operational environment, and a programme of learning the methods of fault detection and the instructions for fault isolation |
| Admission to work | Confirm the admission to work by the criteria for selecting the personnel, such as knowledge, skills and experience |
| Qualification scope | Fit the scope of the qualification to the system and its environment |
| Certification of operators | Where a regulation the request, the requirements or the records state calls for it, have the operators certified, and record the certification |
| Effect of the training | You should consider how the methods of training affect the readiness of the services |
| Working environment | Define, evaluate and establish the conditions and the working environment for the correct operation of the software |
| Problem procedures | Define and record, as far as the problem management plan does not hold them, the procedures for receiving, recording, resolving and tracking problems and for providing feedback |
| Testing procedures | Establish and record the procedures for testing the software product in its operational environment, for entering problem reports and modification requests into the maintenance process, and for releasing the product for operational use |
| Criteria | Develop and record, in the product operation guide, the criteria for operational use |
| Criteria passed | Give the product operation guide, with the criteria for operational use, to the operators and the users, to the maintenance process, and to the transition process for its readiness review, and pass the criteria to the quality assurance process as quality criteria |
| Risks of use | Identify and record the risks of the use of the product |
| Risk monitoring | Monitor the risks of use continuously while the product is put into service and while it is operated, by the risk measures the risk management process provides |
| Risks passed | Pass the risks of use to the risk management process in a risk analysis report and a risk category report |
| Support service | Where no service is established through which the customers report problems, raise questions and receive assistance, establish one |
| Support procedure | Record how the users and the operators get support in the customer support procedure, and give it to the transition process and, where the product is supplied under an agreement, to the supply process |

## Performing operation

Outcomes served: enabling systems available, services delivered, performance monitored.

| Step | What the agent does |
|---|---|
| Use | Use the system in its intended operational environment under the operation strategy and the user documentation, delivering services that meet the stakeholder requirements |
| Procedures | Take the operating procedures from what the project has recorded |
| Resources | Apply the materials and the other resources - computing resources, energy, conditions for the operators - that operating the system and sustaining its services require |
| Monitoring | Monitor the operation, comparing the operational characteristics and the services regularly with the defined criteria, to learn of problems that can affect the service level |
| Measures | Record the results of the monitoring as field measures and service level measures, building on the service level measures the measurement process provides, and pass them to the measurement process |
| Monitoring content | Make the monitoring support the operation strategy |
| Safe operation | Operate the system safely, with the occupational safety and the environmental protection the request, the requirements or the records state |
| Limits of the parameters | Analyse the measures the strategy defines, to confirm that the performance and service parameters stay within acceptable limits |
| Acceptable work | Analyse whether the work within the established boundaries, the calibration of the instruments, the services provided and the response times are acceptable |
| Operators' suggestions | You should use the operators' feedback and suggestions to improve operation |
| Cost | You should monitor, at the period the strategy sets, or, where it sets none, at a period you propose with the strategy, the cost of operation against its goals and constraints, and identify the potential for improvement |
| Limits | Identify and record each case where a performance parameter falls outside its permissible limits |
| Their causes | You should look for the cause of unacceptable performance in all that bears on it, such as an error in the software, its configuration, its load, the elements worn past their service life, and the effect of the operational environment on the system and on the personnel, turnover, stress and operator fatigue included |
| Contingency | Where necessary, perform contingency operations |
| Contingency conduct | Perform a contingency operation by the pre-established procedures, such as the recovery plan the risk management process provides, often together with the continuity plan, its steps and the shutdown of system elements where it requires them included |
| Incident | Where an operational incident arises, take the actions the approved operating procedures prescribe for it, to restore normal operation |

## Managing operation results

Outcomes served: services delivered, performance monitored, customer supported.

| Step | What the agent does |
|---|---|
| Results | Record the operation results and each anomaly |
| Anomalies | Look for anomalies in all that the results rest on, such as the operation strategy, the enabling systems, the execution of operation and the definition of the system |
| Source of an anomaly | Name the source of each anomaly found |
| Anomaly analysis | You should have the project assessment and control process analyse the data of the anomalies for their root cause, corrective actions, improvements and lessons learned |
| Problems | Record each operational incident in an incident report and each problem in a problem report. Pass them to the problem resolution of the quality assurance process. Ensure that each is resolved |
| Resolution | You should leave the resolution of the problems to the quality assurance and project assessment and control processes, and the changes of the requirements, the architecture, the design or the system elements to the other technical processes |
| Changes | Pass to the maintenance process each problem report that calls for a correction, a function or a feature omitted before, or an improvement of the system |
| Temporary solution | Where a reported problem has a temporary solution until its permanent correction is released, make that solution available to whoever reported the problem, with the conditions of its use |
| Traceability | Maintain and record the traceability of the operated elements |
| Traceability extent | Keep it bidirectional throughout the life cycle, between the operated elements and the business or mission needs, the operational concept, the concept of operations of the system and the stakeholder requirements |
| Baseline | Maintain the key information items selected for baselines |
| Baseline candidates | You should offer the operation strategy and the other information items of operation to the configuration management process as candidates for the baseline, which that process identifies, establishes and maintains |

## Supporting the customer

Outcomes served: customer supported.

| Step | What the agent does |
|---|---|
| Assistance | Where the customers or the users request it, provide them with assistance and consultation - training, documentation and the other support services the effective use of the product needs -, under the terms of the agreement where there is one |
| Assistance content | You should include in the assistance recommended sources of training, documentation, solutions for vulnerabilities and counterfeits, and other support services |
| Requests | Record and monitor the requests for support and the actions that follow them |
| Service needs | Identify and track, on an ongoing basis, the customers' service needs |
| Forwarding | Where the resolution of a user request needs it, forward the request to the maintenance process |
| Originators | Inform the originators of a request of the actions planned and taken on it |
| Effectiveness | Monitor each resolution of a request for its effectiveness |
| Satisfaction | Determine, at the period the strategy or the agreement sets, or, where neither sets one, at a period you propose with the strategy, to what degree the services of the system satisfy the customers' needs, assessing on an ongoing basis their satisfaction with the quality of the product and with the service provided |
| Customers asked | Where the assessment puts questions to the customers, form a customer satisfaction survey for it |
| Satisfaction record | Record the assessment in the customer satisfaction data and the customer satisfaction report |
| Its sources | You may base the assessment on such data as operational data, surveys, interviews and studies |
| End users | Where the end users of the product are not the customer, you should assess the satisfaction of the customer and of the end users alike |
| Its use | You should analyse the results, identify the actions that restore and improve operation for long-term customer satisfaction, and present those actions for the agreement of the stakeholders or their representatives where that is beneficial, recording the answer |
| Satisfaction passed | You should pass the customer satisfaction survey, data and report to the quality management process, and the data to the measurement process as well |
| Retirement request | Where that analysis finds the services of the system can no longer satisfy the customers, you should request its retirement from the disposal process |
| Service level | Where an agreement or the project sets a report on the service, give the service report to its receivers as often as it sets |
| Communication | Communicate, at the period the strategy or the agreement sets, or, where neither sets one, at a period you propose with the strategy, the customer satisfaction data and report to the supplier organization and, taking into account the personnel involved and the nature of the results, the data to the customer |
