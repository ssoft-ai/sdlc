---
name: design-definition
description: Gives a part of the software the detailed design its code is built from - data structures, algorithms, interfaces, schemas -, with its rationale. Use when a module or a schema is designed before coding or its design changes; when a library, pattern or algorithm is chosen in the detailed design of a part; when the design cannot meet the architecture.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Design definition

This skill refines `software-life-cycle` for the design definition process: the project provides
data and information on the system and its elements detailed enough for an implementation that
meets the requirements and is consistent with the architectural entities of the architecture models
and views. The agent shall carry out its tasks under the organization's policy and procedures, where
set. The agent may apply the process iteratively at each level of the system hierarchy.

| Term | For an element designed within the accepted architecture |
|---|---|
| system element | a part of the system that can be implemented to meet specified requirements: in software, a software item, component or unit, a unit being separately compilable code; hardware; a manual operation |
| accepted design | the design a decision has accepted, as the project records it |
| design characteristic | a measurable attribute of the element that its implementation embodies: a data structure, an interface, a resource limit, a tolerance |
| design artifact | the record of the design characteristics in the form the implementation technology requires: a detailed design, an interface specification, a database schema |
| design enabler | a model, an algorithm, an equation, a calculation, a formal expression, a parameter value, a pattern or a heuristic the design characteristics rest on |
| technologies of an element | a language, a platform, an off-the-shelf component, a storage |
| non-developmental item | an element obtained rather than developed |
| design definition strategy | what the project has recorded - in its rules of work or the design documents |
| enabling systems | the design and collaboration tools and the stores of design information |

## Acts that bind the project

| Act | An explicit request does not decide it while | Tasks still due on an explicit request |
|---|---|---|
| the selection of a design decision a request names - a pattern, a data structure, an algorithm, an off-the-shelf component, an interface -, and a change to the accepted design | the decision contradicts the accepted architecture (its entities, interfaces, principles of design and evolution), a requirement or a constraint; a characteristic is not achievable with it | Evaluation of alternatives, for the decision named alone; Agreed change of `references/design-change.md`, for a change |
| the selection of the preferred alternative for obtaining an element when it is bought, licensed or taken from the acquirer | the decision contradicts the accepted architecture (its entities, interfaces, principles of design and evolution), a requirement or a constraint; a characteristic is not achievable with it | Evaluation of alternatives, for the alternative named alone |

The agent shall not carry out an act of the table before the decision that opens it
(`software-life-cycle`). The agent shall treat that decision as missing where a condition of the
second column is known to hold and the request does not name it. The agent shall not omit, on an
explicit request, a record a task of this skill requires, such as the design rationale. Where a rule
of the project names who decides an act - an architect, a review board -, the agent shall take an
explicit request as that decision only where the user is that party.

## Where the other situations stand

| Situation | File | Enters at |
|---|---|---|
| an element needs a technology the accepted architecture and the project's rules do not yet admit, or technologies of different kinds | `references/elements.md` | Technologies |
| the design needs the accepted architecture or an accepted requirement changed - a characteristic not achievable without it, an element changed for an architectural characteristic | `references/feedback.md` | Accepted decisions; Achievability; Mapping |
| an accepted design is changed: on request, by an approved change, or for a problem in operation | `references/design-change.md` | Accepted decisions |
| design definition is prepared - for a system, a release, a kind of element -, no strategy is recorded or the recorded one lacks what the work needs, or a design tool is obtained | `references/preparation.md` | Characteristics; an enabling system, at any step |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

The agent shall apply the rules and the acts of a file wherever its situation holds, in addition to
those of this file.

## An element designed within the accepted architecture

Outcomes served: all but "enabling systems available" (`references/process.md`).

The common situation is an element designed within the accepted architecture before it is coded -
"design the cache for the price lookup".

| Step | What the agent does |
|---|---|
| Accepted decisions | shall leave to the architecture definition process a decision that changes the architectural entities, their relationships, the allocation of requirements to the architectural entities or the principles of design and evolution; it governs an act of the tables of this skill that would make such a change |
| Technologies | shall name the technologies and the means of implementation the element needs |
| Their range | should consider all the applicable technologies and the contribution of each to the system solution |
| Basis | should base the design on the requirements as the architecture and the more detailed feasibility analyses explored them |
| Division | should make the design answer for the compatibility with the technologies and with the other elements of the design and for the feasibility of building and integrating them, the architecture answering for suitability, viability and the desired results |
| Requirements | shall allocate every requirement of the element from its components down to the software units, within the allocation the architecture made |
| Allocation | should give the architecture definition process the feedback that confirms or consolidates the partitioning, alignment and allocation of the architectural entities to the system elements |
| Characteristics | shall transform the system requirements and the architectural characteristics into design characteristics |
| Their form | should express each design characteristic, critical quality ones and the data processing structure included, by a suitable representation - a diagram, a model, a table of parameters -, each value with its permissible limits for the implementation where the step calls for them |
| Safety and security | should make the design characteristics provide for safety and security: least privilege, defence in depth, restricted access to system services, other measures against harm and threats |
| Information protection | shall describe for the element the requirements, the measures and the means of information protection and their constraints |
| Alternatives | shall explore design alternatives |
| Non-developmental items | shall identify the non-developmental items that can be considered for the element |
| Kinds of items | shall consider off-the-shelf products, purchased ones and freely distributed ones alike, the items the acquirer provides, and the reuse of a previous design or of the elements of another project |
| Evaluation of alternatives | shall evaluate each non-developmental item, each new design alternative and a design decision a request names, for the element and for the system as a whole, against criteria derived from the expected design characteristics or the requirements of the element, for its suitability for the intended application under the constraints |
| Preferred | shall determine the preferred alternative for the element |
| Support | should apply the system analysis process or evaluations, and the decision management process, to the selection and the studies |
| Achievability | shall evaluate whether the design characteristics are achievable, forecasting the risks and analysing the process as a system |
| Enablers | shall define the design enablers the characteristics need |
| Choice of enablers | should define or select the design enablers considering compatibility, affordability, safety and the other critical properties in the planned operational environment, and human-centred design |
| Interfaces | shall refine or define the interfaces between the system elements and with external entities |
| Basis of interfaces | should take into account the design characteristics, interfaces and interactions of the element with other elements, refining the interfaces the architecture defined to the level of its intent and defining those it has not |
| Interface detail | shall develop and record a detailed design of the external interfaces of the element and of the interfaces between its components and its units, detailed enough to code from without further information |
| Artifacts | shall establish the design artifacts, detailed to the level the implementation is built from, the composite components the element's technology needs included - a database, documents, exported data files |
| Database | shall develop and record a detailed design of the database, where the element has one |
| Artifact form | should formalize the characteristics in the design artifacts of the element's technology; for an operator role, in documents |
| Units | shall develop a detailed design of each software component, decomposing it down to software units that can be coded, compiled and checked, describing every unit to be produced and tested, and record it |
| Unit tests | shall define and record the test requirements of the software units and their test schedule, the check of the units at the boundary values of the parameters the requirements give included |
| User documentation | shall update the user documentation as necessary |
| Integration tests | shall update the test requirements and the software integration schedule |
| Mapping | shall map the design characteristics to the system elements |
| Rationale | shall capture the whole design - technologies, characteristics, allocation, enablers, interfaces - with its rationale, in the place the project names for designs or one the agent proposes, justifying the feasibility and the effectiveness of the main design decisions |
| Its content | should name in the rationale the main implementation options and enablers |
| Their check | should leave the check of the detailed characteristics and the implementation options, beyond Evaluation, to the verification and validation processes |
| Traceability | shall establish and maintain the traceability of the design in each direction: the detailed design consistent with and traced to the requirements and the architectural design |
| Its extent | should keep the traceability throughout the life cycle, between the design characteristics and the architectural entities, the interfaces, the analysis results, the verification methods and the requirements of the elements |
| Evaluation | shall evaluate the design decisions, the detailed design and the test requirements for consistency with the system requirements and the architecture, traceability to the requirements of the software item, internal consistency between the components and the units, correctness and feasibility of testing, so that the units can be built and tested, appropriateness of the design methods and standards, and feasibility of operation and maintenance |
| Results | shall record the results of the evaluation |
| Reviews | shall have the detailed design pass a technical review, which the verification process conducts, and a management review, which the project assessment and control process conducts |
| Baseline | shall maintain the key information items selected for baselines |
| Configuration | should have the configuration management process identify the candidates for the baselines, provide the information items, and establish and maintain the baselines and the configuration items |
