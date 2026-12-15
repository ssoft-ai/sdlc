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
| enabling system | a system or a service that supports operation without becoming part of the system, such as the hosting, the monitoring service or the place the project keeps its problem records |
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

Where a request names a choice of the operation, such as an operator action, the service, the time,
or the operation strategy or a part of it, take that choice as decided.

Where a request names a choice of the operation, carry out every other task of this skill that the
work the request names involves, the records included.

Where an act of this skill would change a system in operation or an environment others use, or
would engage parties beyond the user - such as an operator action, a contingency operation,
admitting a release to operational use, ending a parallel operation or assigning the operator
functions -, name before the act its known consequences, such as an interruption of the services
and its length, data that cannot be restored, and the parties and systems affected.

Where you choose such an act yourself, rather than a request or an accepted decision naming it -
such as an approved operating procedure prescribing it for the case that has arisen, or the accepted
operation strategy -, do it only once it has been decided, with its known consequences named.

Where an act of this skill rests on a condition not met, or not confirmed though it can be checked
before the act - such as a release meeting the criteria for operational use, the data kept
restorable, or the acceptance test an agreement requires passed before a parallel operation ends -,
name that condition before the act and wait for a decision, unless the request, or an accepted
decision such as the accepted operation strategy, already names it.

Where a condition of an act can be confirmed only by the checks of acceptance, name it before the
act and leave it to those checks.

Where a limit of a performance parameter, a criterion for operational use, an operating procedure
or another operational criterion or threshold is already set, change, narrow, weaken, disable or
remove it only on a decision naming that change, never as your choice to make a measurement pass.

Where a request names such a change of a limit, a criterion, a procedure or a threshold, take the
request as the decision on it.

Where a limit, a criterion, a procedure or a threshold is to be changed, narrowed, weakened,
disabled or removed, name before the change what it leaves unmonitored or unchecked and its risk,
and record the change with its reason and its decision where that limit, criterion, procedure or
threshold is kept.

Where a decision on such an act, its consequences, such a condition or such a change departs from
the operation strategy, an operating procedure or a task of this skill, that decision governs every
rule of this skill that has you follow that strategy or that procedure or carry out that task.

Where the operation would commit the project to what neither its rules nor its accepted decisions
set - a cost, or the conditions of an agreement or of a licence, such as for access to an enabling
system or a service -, present that commitment for a decision with its grounds and its options,
and do not make it before the decision, unless the request already names that commitment.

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

Where a rule of this skill permits or requires an act that another rule of it has you wait for a
decision on, wait for that decision.

Where this skill, the agreement or a rule of the project names who decides or agrees a step of
this skill, such as the acquirer for the service requirements, the owner of the operational
environment, or the approver of the operating procedures, take a request as that decision or that
agreement only where the user is that party. This rule governs every rule of this skill that lets a
request decide an act or waive a decision.

Leave out a binding task of this skill that the work involves, such as monitoring the operation,
only on a decision of the user, or of the party the agreement or a rule of the project names,
recorded with its reason.

Where a request would leave out a record a task of this skill requires, such as the record of an
operational incident, keep that record. This rule governs the rule on leaving out a binding task.

Where a step of this skill requires a record, keep it as the information management process has
the project keep its information items, in the place the project names for that record, or, where
the project names none, in a place you propose with the output of the work.

## Where the other situations stand

| Situation | File | Enters at |
|---|---|---|
| a release of the system, a modification included, is to be taken into operational use, or the system replaces a system being retired | `references/release.md` | Testing procedures; Criteria; Use; Results; Baseline |
| the system is an AI system, as `software-life-cycle` defines one | `references/ai-system.md` | New strategy; Missing parts; Constraints; Resources; Use; Monitoring |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

Apply the rules of a file wherever its situation holds, in addition to those of this file.

## Preparing for operation

Outcomes served: constraints identified, enabling systems available, operators available, services
delivered, performance monitored, customer supported.

| Step | What the agent does |
|---|---|
| Strategy | Where the project has recorded an operation strategy that covers the system and its operational environment, follow it |
| New strategy | Where no recorded strategy covers them, define and record the operation strategy - the duties, the environments and the constraints of operation and support -, with the operational standards and the plan of operation, and carry out that plan |
| Missing parts | You should add to a recorded strategy the parts operation needs and it lacks |
| Strategy decision | Before you follow a strategy you defined, or a part you added to a recorded one, have it decided |
| Strategy content | You should define in the strategy the approaches, the work schedules, the resources and what operation specifically requires |
| Strategy scope | You may include in the strategy the suitability of the services as they are put in place, perform as intended and are withdrawn, with their coordination with the earlier, parallel or continuing services of other systems; the staffing and the work schedules of the operators; the release and re-acceptance criteria and the schedules of the modifications that sustain or enhance the services; the approach to the modes of operation in the concept of operations, normal and for the contingencies foreseen; the performance measures that give insight into its levels; the operational and occupational safety of the operators and of the other persons using the system or in contact with it, under the safety rules; the protection of the environment and the sustainability of operation; and the monitoring of changes in the threats, with the results of the monitoring of operation |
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
| Assignment | Have the operator functions assigned to trained, qualified personnel |
| Qualification content | You should include in the training and the qualification the understanding of the system in its operational environment and a programme of learning the methods of fault detection and the instructions for fault isolation, confirm the admission to work by the criteria for selecting the personnel - knowledge, skills, experience -, fit the scope of the qualification to the system and its environment, obtain the operators' certification where regulations require it, and consider how the methods of training affect the readiness of the services |
| Working environment | Define, evaluate and establish the conditions and the working environment for the correct operation of the software |
| Problem procedures | Define and record the procedures for receiving, recording, resolving and tracking problems and for providing feedback |
| Testing procedures | Establish and record the procedures for testing the software product in its operational environment, for entering problem reports and modification requests into the maintenance process, and for releasing the product for operational use |
| Criteria | Develop and record, in the product operation guide, the criteria for operational use |
| Criteria passed | Give the product operation guide, with the criteria for operational use, to the operators and the users, to the maintenance process, and to the transition process for its readiness review, and pass the criteria to the quality assurance process as quality criteria |
| Risks of use | Identify and record the risks of the use of the product |
| Risk monitoring | Monitor the risks of use continuously while the product is put into service and while it is operated, by the risk measures the risk management process provides |
| Risks passed | Pass the risks of use to the risk management process in a risk analysis report and a risk category report |
| Support service | Where no service is established through which the customers report problems, raise questions and receive assistance, establish one |
| Support procedure | Record in the customer support procedure how the users and the operators get support, from whom and by what channel, and give it to the transition process and, where the product is supplied under an agreement, to the supply process |

## Performing operation

Outcomes served: enabling systems available, services delivered, performance monitored.

| Step | What the agent does |
|---|---|
| Use | Use the system in its intended operational environment under the operation strategy and the user documentation, delivering services that meet the stakeholder requirements |
| Procedures | You should take the operating procedures from what the project has recorded |
| Resources | Apply the materials and the other resources - computing resources, energy, conditions for the operators - that operating the system and sustaining its services require |
| Monitoring | Monitor the operation, comparing the operational characteristics and the services regularly with the defined criteria, to learn of problems that can affect the service level |
| Measures | Record the results of the monitoring as field measures and service level measures, building on the service level measures the measurement process provides, and pass them to the measurement process |
| Monitoring content | You should make the monitoring support the operation strategy; operate the system safely, with the occupational safety and the environmental protection the law sets; analyse the measures the strategy defines to confirm that the performance and service parameters stay within acceptable limits; analyse whether the work within the established boundaries, the calibration of the instruments, the services provided and the response times are acceptable; and use the operators' feedback and suggestions to improve operation |
| Cost | You should monitor, at the period the strategy sets, or, where it sets none, at a period you propose with the strategy, the cost of operation against its goals and constraints, and identify the potential for improvement |
| Limits | Identify and record each case where a performance parameter falls outside its permissible limits |
| Their causes | You should look for the cause of unacceptable performance in the elements worn past their service life and in the effect of the operational environment on the system and on the personnel, such as turnover, stress and operator fatigue |
| Contingency | Where necessary, perform contingency operations |
| Contingency conduct | You should perform a contingency operation by the pre-established procedures, such as the recovery plan the risk management process provides, often together with the continuity plan, its steps and the shutdown of system elements where it requires them included |
| Incident | Where an operational incident arises, you should take the actions the approved operating procedures prescribe for it, to restore normal operation |

## Managing operation results

Outcomes served: services delivered, performance monitored, customer supported.

| Step | What the agent does |
|---|---|
| Results | Record the operation results and each anomaly |
| Anomalies | You should look for anomalies in the operation strategy, the enabling systems, the execution of operation and the definition of the system, and name the source of each |
| Anomaly analysis | You should have the project assessment and control process analyse the data of the anomalies for their root cause, corrective actions, improvements and lessons learned |
| Problems | Record each operational incident and problem, pass it to the problem resolution of the quality assurance process, and ensure that it is resolved |
| Resolution | You should leave the resolution of the problems to the quality assurance and project assessment and control processes, and the changes of the requirements, the architecture, the design or the system elements to the other technical processes |
| Changes | Pass to the maintenance process each problem record that calls for a correction, a function or a feature omitted before, or an improvement of the system |
| Temporary solution | Where a reported problem has a temporary solution until its permanent correction is released, make that solution available to whoever reported the problem, with the conditions of its use |
| Traceability | Maintain and record the traceability of the operated elements |
| Traceability extent | You should keep it bidirectional throughout the life cycle, between the operated elements and the business or mission needs, the operational concept, the concept of operations of the system and the stakeholder requirements |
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
| Satisfaction record | Record the assessment in the customer satisfaction survey, the customer satisfaction data and the customer satisfaction report |
| Its sources | You may base the assessment on such data as operational data, surveys, interviews and studies |
| End users | Where the end users of the product are not the customer, you should assess the satisfaction of the customer and of the end users alike |
| Its use | You should analyse the results, identify the actions that restore and improve operation for long-term customer satisfaction, and agree those actions with the stakeholders or their representatives where that is beneficial |
| Satisfaction passed | You should pass the customer satisfaction survey, data and report to the quality management process, and the data to the measurement process as well |
| Retirement request | Where that analysis finds the services of the system can no longer satisfy the customers, you should request its retirement from the disposal process |
| Service level | Where an agreement requires a service level, report the service level performance to the acquirer as often as the agreement requires |
| Communication | Communicate, at the period the strategy or the agreement sets, or, where neither sets one, at a period you propose with the strategy, the customer satisfaction data and report to the supplier organization and, taking into account the personnel involved and the nature of the results, the data to the customer |
