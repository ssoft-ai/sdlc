---
name: implementation
description: Builds a specified part of the software - codes and unit-tests its units to the design, trains and tunes an AI model or encodes its knowledge, or reuses or adapts an element - and packages it. Use when code or unit tests are written or changed for a feature or a fix; when a model is trained or tuned or its algorithm chosen; when the knowledge or rules of a heuristic model are encoded; when a library, an algorithm or a build tool the design leaves open is chosen; when the code cannot meet the design. Not for combining parts into the whole.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Implementation

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the implementation process: a specified system
element is realized, and for software the executable software units that properly reflect the
design are produced. The process transforms the requirements, the architecture and the design,
the interfaces included, into actions that create the element by the implementation technology
selected, so that it satisfies the system requirements, the allocated and derived ones included,
the architecture and the design. Carry out its tasks under the organization's policy and
procedures, where set.

| Term | Meaning |
|---|---|
| system element, element | a member of the set of elements that make up a system: in software, a software item and its software units; also a hardware element, a service, or an operational resource such as a procedure or user training |
| software item | source code, object code, control code, control data, or a collection of these |
| software unit | a separately compilable piece of code |
| implement | develop an element - code its software units and databases and test them - or purchase it |
| adapt | configure a reused or modified element for the system |
| accepted | of a requirement, an architecture or a design: accepted by a decision |
| implementation strategy | the approach the implementation of the elements follows |
| implementation constraint | a constraint on the system requirements, the architecture or the design that follows from the implementation strategy and technology, the characteristics of the architecture, the properties of the design or the implementation methods |
| enabling system | a system or a service that supports the implementation without becoming part of the element, such as a build means, a compiler, an environment or a checking tool |
| deliverable product | the product delivered to the acquirer or released to its users |
| non-deliverable item | an item used in development or maintenance and not delivered with the deliverable product, such as a tool, a script, an environment or a test stub |
| anomaly | a condition the work meets that departs from what was expected |

Where a change of an implemented element has been decided, implement it by the tasks of this
skill as a new element, whatever process decided it.

Where a request names a choice of the implementation, such as an algorithm, a component, a
language construct or the placement of code, take that choice as decided.

Where a request names a choice of the implementation, carry out every other task of this skill,
the records included.

Where a choice of the implementation, made by a request or by you, is known to contradict an
accepted requirement, the accepted architecture or design, the coding standard, or the conditions
of an agreement or of a licence, or rests on such a condition not yet confirmed though it can be
checked before acting, name that conflict or that unconfirmed condition before acting on the
choice and wait for a decision, unless the request already names it.

Where a decision on such a conflict departs from an accepted output, the coding standard or a
condition, that decision governs every rule of this skill that has you follow them.

Where the implementation would commit the project to what neither its rules nor its accepted
decisions set - a cost, the conditions of an agreement or of a licence, a component the product
relies on, a standard, a method, a tool or a programming language -, present that commitment for
a decision with its grounds and its options, and do not make it before the decision, unless the
request already names that commitment.

Where a rule of this skill permits or requires an act that another rule of it has you wait
for a decision on, wait for that decision.

Where a rule of the project names who decides a step of this skill, such as a maintainer or a
review board, take a request as that decision only where the user is that party. This rule
governs every rule of this skill that lets a request decide an act or waive a decision.

Where a step of this skill requires a record, keep it as the information management process has
the project keep its information items, in the place the project names for that record, or,
where the project names none, in a place you propose with the output of the work.

## Where the other situations stand

| Situation | File | Enters at |
|---|---|---|
| an element is acquired, reused or adapted rather than developed, or an implemented element is fit for reuse | `references/reuse.md` | Strategy; Procedures; Baseline |
| the element is a model of an AI system, a machine learning model or a heuristic model | `references/ai-model.md` | Strategy; Enabling systems; Plans; Units; Unit tests; Testing; Results |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

Apply the rules of a file wherever its situation holds, in addition to those of this file.

## Preparing for implementation

Outcomes served: constraints identified, element implemented, enabling inputs identified,
enabling systems available.

| Step | What the agent does |
|---|---|
| Strategy | Where the project has recorded an implementation strategy that covers the element, follow it |
| New strategy | Where no recorded strategy covers the element, define the implementation strategy |
| Disposal | Take into account in the strategy the constraints the disposal of the system places on the implementation methods |
| Strategy content | You should name in the strategy, for each element, whether it is built new, acquired new or reused, with or without modification, and provide in it for the implementation procedures, the fabrication processes, the tools and equipment, and the uncertainties of an acceptable implementation and of its verification |
| Repetition | Where an element is to be implemented again, such as a replacement or a replica, you should define in the strategy the implementation procedures and the fabrication processes that give a stable and repeatable result |
| Technology | You should define, as part of the strategy, how the constraints of the implementation technology are implemented |
| Strategy decision | You should present a strategy you defined with the output of the work for a decision |
| Standards | Select, tailor and use the standards, methods, tools and programming languages that the organization has documented and established and that suit the work of this process and of the processes supporting it, unless the agreement sets others |
| Constraints | Identify the implementation constraints |
| Constraint sources | You should take into account the current and expected constraints of the implementation technology selected, of the materials the acquirer provides, of the elements to be adapted, and of the use of the enabling systems the implementation needs |
| Constraints passed | Pass the implementation constraints to the system/software requirements definition, architecture definition and design definition processes |
| Enabling systems | Identify and plan the enabling systems the implementation needs |
| Enabling requirements | You should define the requirements for those enabling systems and for the interfaces with them |
| Inputs for requirements | Identify the inputs for the requirements of the enabling systems and of the system elements that serve the implementation |
| Infrastructure requirements | Pass the inputs for the enabling systems as infrastructure requirements to the infrastructure management process |
| Element inputs | Record the inputs for the system elements that serve the implementation with the implementation results |
| Access | Obtain or acquire access to the enabling systems, services and materials to be used |
| Validation | You should have the validation process confirm, by objective evidence, that an enabling system achieves its intended use |
| Activities | Select the activities and tasks of this skill, place them in the project's life cycle model - the life cycle model the agreement sets, where it sets one - and plan them by its stages, their goals and their outputs |
| Tasks left out | Leave out a binding task of this skill only on a decision of the user, or of the party a rule of the project names, recorded with its reason |
| Activity order | You may have the activities and tasks overlap, interact, and be performed iteratively or recursively |
| Plans | Develop plans for the work of this process, naming the standards, methods, tools, actions and responsibilities for the development and the qualification of every requirement, safety and security included |
| Plan record | Record the plans and carry them out |
| Separate plans | You may develop separate plans for parts of the work |
| Non-deliverable items | You may use non-deliverable items in development and maintenance |
| Deliverable product | Keep the operation and the maintenance of the deliverable product after its delivery independent of the non-deliverable items, or treat an item it depends on as deliverable |

## Performing implementation

Outcomes served: element implemented, element packaged or stored.

| Step | What the agent does |
|---|---|
| Accepted outputs | Build the element to the accepted requirements, architecture and design |
| Open choices | Make in the implementation a choice the accepted design leaves open inside an element |
| Design changes | Where a choice would change the interfaces or the interactions of elements, the data they share or the allocation of requirements, take it through the architecture definition or design definition process rather than in the implementation |
| Procedures | Implement or adapt the element under the implementation procedures defined, with the enabling systems and the resources specified |
| Care | You should implement or adapt it with regard to the safety and security standards, the guidelines or legislation protecting privacy and the environment, and the methods of the technology |
| Units | For each software item, or each configuration item where the project defines them, develop and record each software unit and database as an executable representation that properly reflects the software design |
| Unit tests | Develop and record, for each software unit and database, the verification criteria against its requirements and the procedures that check it satisfies its design requirements: the unit test cases, the unit test data and the code review |
| Testing | Test each software unit and database by those procedures, so that it satisfies its requirements and its design |
| Test results | Record the results of testing each software unit and database |
| Other methods | You may check the code by other methods as well, such as static analysis |
| User documentation | Update the user documentation as necessary |
| Documentation content | You should include in the user documentation the preliminary versions of the installation, operation and maintenance documentation |
| Integration tests | Update the test requirements and the software integration schedule |
| Verification | You should apply the verification process to confirm by objective evidence that the element meets its requirements and quality characteristics, and the validation process to confirm that it is ready for use in its operational environment as the stakeholders require, rather than count the steps above as either |
| Criteria by kind | You should have an element verified against the criteria of its kind: a software element against the system requirements and the design criteria; a hardware element, acquired or fabricated by the methods of its physical technology and its materials, against the system requirements and the critical quality characteristics; a service element against the system requirements and the service delivery criteria; an operational resource against the system requirements and the operational concept |
| Packaging | Package and store the system element |
| Software item | Where an agreement sets the delivery of a software item, package and store it with its build list under that agreement |
| Preservation | You should keep the element so that its transport and its storage preserve its characteristics |
| Storage | Where an element is placed in storage, you should have its final configuration and its product information governed by the configuration management and information management processes |
| Evidence | Record objective evidence that the element satisfies the system requirements |
| Evidence content | You should make the evidence conform to the agreements of supply, the legislation and the organization's policy, include in it the modifications of the element made for the changes or nonconformities verification and validation found, and the results of the tests, analyses, inspections, event reviews, demonstrations, production or technical analyses and other verification actions, and make it part of the element, such as of its implemented baseline |

## Managing implementation results

Outcomes served: constraints identified, element implemented, element packaged or stored,
traceability established.

| Step | What the agent does |
|---|---|
| Results | Record the implementation results and each anomaly met |
| Anomalies | You should look for anomalies in the implementation strategy, the enabling systems, the execution of the implementation and the definition of the system, and name the source of each |
| Anomaly analysis | You should have the project assessment and control process analyse the data of the anomalies for their root cause, corrective actions, improvements and lessons learned |
| Defects | Where an anomaly is a defect of an accepted requirement, architecture or design, pass the correction you propose for it as a change request to the process that owns that output: the system/software requirements definition, the architecture definition or the design definition process |
| Problems | Record the problems and nonconformities found in the software products and in the tasks of this process |
| Problem resolution | Have those problems and nonconformities resolved through the problem resolution of the quality assurance process |
| Evaluation | Evaluate the code and the test results for traceability to the requirements and the design of the software item, external consistency with them, internal consistency between the requirements of the software units, test coverage of the software units, appropriateness of the coding methods and standards used, feasibility of software integration and testing, and feasibility of operation and maintenance |
| Evaluation record | Record the results of the evaluation |
| Traceability | Maintain and record the traceability of the implemented elements, establishing consistency and traceability between the software units, the requirements and the design |
| Traceability extent | You should keep it bidirectional throughout the life cycle, between the implemented elements and the architecture, the design, the system requirements, the interface requirements and the definitions the implementation needs |
| Baseline | Maintain the key information items selected for baselines |
| Baseline candidates | You should offer the implemented elements to the configuration management process as candidates for the baseline, which that process identifies, establishes and maintains |
| Configuration | Pass the implementation results to the configuration management process and manage their changes through it |
| Dates | Where the acquirer and the supplier set dates for them, have the baselines established and the configuration items combined at those dates |
| Supporting processes | Carry out the supporting processes to the extent the agreement requires |
