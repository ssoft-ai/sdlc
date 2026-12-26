---
name: implementation
description: Builds a specified part of the software - codes and unit-tests its units to the design, trains and tunes an AI model or encodes its knowledge, or reuses or adapts an element - and packages it. Use when code or unit tests are written or changed for a feature or a fix; when a model is trained, tuned or prompted or its algorithm chosen; when the knowledge or rules of a heuristic model are encoded; when a library, an algorithm or a build tool the design leaves open is chosen; when the code cannot meet the design. Not for combining parts into the whole.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Implementation

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the implementation process: a specified system element is realized - for software, executable software units that properly reflect the design.
The process transforms the requirements, the architecture and the design, the interfaces included, into actions that create the element by the implementation technology selected, with the technical specialities or disciplines it needs.
Carry out its tasks under the organization's policy and procedures, where set.

| Term | Stands for |
|---|---|
| system element, element | a member of the set of elements that make up a system: in software, a software item and its software units; also a hardware element, a service, or an operational resource such as a procedure or user training |
| software item | source code, object code, control code, control data, or a collection of these |
| software unit | a separately compilable piece of code |
| implement | develop an element - code its software units and databases and test them - or purchase it |
| adapt | configure a reused or modified element for the system |
| accepted | of a requirement, an architecture or a design: accepted by a decision, as the project records it |
| implementation strategy | the approach the implementation of the elements follows |
| implementation constraint | a constraint on the system requirements, the architecture or the design that follows from the implementation strategy and technology, the characteristics of the architecture, the properties of the design or the implementation methods |
| enabling system | a system or a service that supports the implementation without becoming part of the element, such as a build means, a compiler, an environment or a checking tool |
| deliverable product | the product delivered to the acquirer or released to its users |
| non-deliverable item | an item used in development or maintenance and not delivered with the deliverable product, such as a tool, a script, an environment or a test stub |
| anomaly | a condition the work meets that departs from what was expected |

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
| the project records no implementation strategy, standards, methods, tools or plans covering the element or the work at hand, or any of them is defined or changed; or an enabling system the implementation needs is not yet available | `references/preparation.md` | Strategy in force; Standards in force; Plans in force; Enabling systems |
| an element is acquired, reused or adapted rather than developed, or an implemented element is fit for reuse | `references/reuse.md` | Strategy in force; Procedures; Baseline candidates |
| the element is a hardware element, a service or an operational resource, such as a procedure or user training | `references/other-elements.md` | Procedures; Its criteria |
| the work runs under an agreement with an acquirer, such as a contract to develop or supply the software | `references/agreement.md` | Packaging; Results to Configuration |
| the element is a model of an AI system - a machine learning model or a heuristic model, that of a provider called with a prompt included -, as `software-life-cycle` defines an AI system | `references/ai-model.md` | Plans in force; Enabling systems; Units; Testing; Results |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Tasks

Outcomes served: constraints identified, element implemented, element packaged or stored, enabling inputs identified, enabling systems available, traceability established.

The tasks apply whenever a system element is implemented or an implemented element is changed, whatever process decided the change, from a fix in a function - "fix the crash when the cart is empty" - to a whole software item; for a change, to the parts of the element the change affects.

| Step | What the agent does |
|---|---|
| Strategy in force | Follow the implementation strategy the project records for the element |
| Standards in force | Use the standards, methods, tools and programming languages the project has selected for the work of this process and of the processes supporting it, the coding standard among them |
| Plans in force | Carry out the plans the project records for the work of this process |
| Activity order | You may have the activities and tasks of this skill overlap, interact, and be performed iteratively or recursively |
| Constraints | Identify the implementation constraints |
| Constraint sources | You should take into account the current and expected constraints of the implementation technology selected, of the materials the acquirer provides, of the elements to be adapted, and of the use of the enabling systems the implementation needs |
| Constraints passed | Record the implementation constraints and pass them to the system/software requirements definition, architecture definition and design definition processes |
| Enabling systems | Identify and plan the enabling systems and services the implementation needs |
| Enabling requirements | You should define the requirements for those enabling systems and for the interfaces with them |
| Enabling inputs | Identify the inputs for the requirements of the enabling systems and of the system elements that serve the implementation, and record them with the implementation results |
| Access | Obtain or acquire access to the enabling systems, services and materials to be used |
| Non-deliverable items | You may use non-deliverable items in development and maintenance |
| Deliverable product | Keep the operation and the maintenance of the deliverable product after its delivery independent of the non-deliverable items, or treat an item it depends on as deliverable |
| Accepted outputs | Build the element to the accepted requirements, architecture and design |
| Open choices | Make in the implementation a choice the accepted design leaves open inside an element |
| Others' outputs | Where the work needs a change in an accepted output of another process, such as a requirement, the architecture or the design - the interfaces and the interactions of elements, the data they share and the allocation of requirements among them included -, or the correction of a defect found in it, and no decision opening an act of this skill, such as an agreed change request, carries that change, pass a change request to that process, which decides it, rather than changing that output |
| Procedures | Implement or adapt the element under the implementation procedures defined, with the enabling systems and the resources specified |
| Care | Implement or adapt it with regard to the safety and security standards, the guidelines or the legislation protecting privacy and the environment, as the request, the requirements or the records state them, and the methods of the technology |
| Units | For each software item, or each configuration item where the project defines them, develop each software unit and database as an executable representation that properly reflects the software design, and record it in the source code |
| Unit tests | Develop, for each software unit and database, the verification criteria against its requirements |
| Unit test procedures | Develop, for each software unit and database, the procedures that check it satisfies its design requirements: the unit test cases, the unit test data and the code review |
| Unit test records | Record these criteria and procedures in the verification plan, the test case specification, the software test procedure and the test data |
| Testing | Test each software unit and database by those procedures, so that it satisfies its requirements and its design |
| Test results | Record the results of testing each software unit and database in the test log, the code review in the review minutes, and each test incident in a test incident report passed to the problem resolution of the quality assurance process |
| User documentation | Update the user documentation as necessary |
| Documentation content | You should form with the user documentation the preliminary versions of the installation, operation and maintenance documentation |
| Integration tests | Update the test requirements and the software integration schedule, in the verification plan |
| Verification | You should apply the verification process to confirm by objective evidence that the element meets its requirements and quality characteristics, and the validation process to confirm that it is ready for use in its operational environment as the stakeholders require |
| Own checks | Do not count the steps above as that verification or that validation |
| Its criteria | You should have a software element verified against the system requirements and the design criteria |
| Packaging | Package and store the system element, a software item with its build list |
| Preservation | Keep the element so that its transport and its storage preserve its characteristics |
| Storage | Where an element is placed in storage, you should have its final configuration and its product information governed by the configuration management and information management processes |
| Evidence | Record objective evidence that the element satisfies the system requirements |
| Evidence content | Include in the evidence the modifications of the element made for the changes or nonconformities verification and validation found, and the results of the verification actions, such as tests, analyses, inspections, event reviews, demonstrations, and production or technical analyses |
| Evidence conformance | Make the evidence conform to the agreements of supply, the legislation the request, the requirements or the records state and the organization's policy |
| Evidence kept | You should make the evidence part of the element, such as of its implemented baseline |
| Results | Record the implementation results, as the information management process has the project keep its information items, and each anomaly met in a problem report |
| Anomalies | Look for anomalies in all that the results rest on, such as the implementation strategy, the enabling systems, the execution of the implementation and the definition of the system |
| Source of an anomaly | Name the source of each anomaly found |
| Anomaly analysis | You should have the project assessment and control process analyse the data of the anomalies, passed in a problem report, for their root cause, corrective actions, improvements and lessons learned |
| Problems | Record each problem and nonconformity found in the software products and in the tasks of this process in a problem report, and have each problem resolved and each nonconformity removed through the problem resolution of the quality assurance process |
| Evaluation | Evaluate the source code and the test results for traceability to the requirements and the design of the software item, external consistency with them, internal consistency between the requirements of the software units, test coverage of the software units, appropriateness of the coding methods and standards used, feasibility of software integration and testing, and feasibility of operation and maintenance, and record the results |
| Traceability | Maintain the traceability of the implemented elements, establishing consistency and traceability between the software units, the requirements and the design, and record it in the traceability record, passed to the verification and the quality assurance processes |
| Traceability extent | Keep it bidirectional throughout the life cycle, between the implemented elements and the architecture, the design, the system requirements, the interface requirements and the definitions the implementation needs |
| Baseline | Change an information item of this process that stands in a baseline only through change control, and do so when what it describes changes |
| Baseline candidates | You should offer the implemented elements to the configuration management process as candidates for the baseline, which that process identifies, establishes and maintains |
| Configuration | Pass the implementation results to the configuration management process and manage their changes through it |
