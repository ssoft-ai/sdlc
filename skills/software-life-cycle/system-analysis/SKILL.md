---
name: system-analysis
description: Answers with data a technical question a decision depends on - a model, a simulation, a load experiment -, recording assumptions and recommendations, not deciding. Use when performance, capacity, feasibility, cost or a technical risk must be known before deciding, rather than a check passed or failed; when an alternative needs data a criterion depends on; when analysis results are reused.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# System analysis

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the system analysis process: a rigorous basis of data
and information for the technical understanding of the system, on which the decisions of its life
cycle rest. The analysis develops the inputs of technical assessment, which give confidence in the
applicability and the integrity of the requirements, the architecture and the design, at every
stage of the life cycle. Carry out its tasks under the organization's policy and procedures,
where set.

| Term | For a technical question met in the work |
|---|---|
| system analysis | obtaining the data and information that answer a technical question of a decision, by mathematical analysis, modelling, simulation, experimentation or another method |
| system study | an analysis answering the question posed |
| method | a way of performing the analysis, its rigor ranging from an expert evaluation, a back-of-the-envelope calculation, a spreadsheet calculation, historical data and trend analysis, to an engineering model, a simulation, a visualization, a prototype and an experiment such as a load test |
| fidelity | the correctness or the accuracy the results need |
| assumption | a condition the analysis takes as true without checking it, such as a load, a volume of data, an environment |
| stakeholders of the analysis | those who pose the question, those who decide on the results, those who provide the data |
| system analysis strategy | the approach to the analyses of the project or of a part of it: the questions analysed, the methods and the enabling systems, the rigor, the dates the results are due |
| enabling systems | the tools, the models, the data stores and the services that support the analysis |

An analysis answers a question another process or the user poses and takes no decision. Do not
carry out a recommendation of the analysis as your own choice.

Where a request names a method, a depth or another choice of the analysis, take that choice as
decided, except where another rule of this skill has you wait for a decision first. On such a
request, carry out every other task of this skill, the record of the results included.

Where a choice of the analysis, made by the request or by you, is known not to give the
fidelity the question or the criticality of the decision requires, or the data the method needs
are known to be lacking, name the shortfall before performing the analysis and wait for a
decision, unless the request already names it.

Where a rule of the project names who decides a step of this skill, such as the owner of a system
in operation or a change board, take a request as that decision only where the user is that
party. This rule governs every rule of this skill that lets a request decide an act or waive a
decision.

## Where the other situations stand

| Situation | File | Enters at |
|---|---|---|
| the analysis needs an enabling system, a system element, data or access the project does not have, or would load or change a system in operation or a resource others share | `references/resources.md` | Enabling systems; Inputs for requirements; Access; Data; Analysis |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

Apply the rules of a file wherever its situation holds, in addition to those of this file.

## Preparing for system analysis

Outcomes served: studies identified, inputs identified, enabling systems available.

| Step | What the agent does |
|---|---|
| Question | Identify the problem or the question that requires system analysis |
| Its goals | You should define, in identifying it, the technical, functional and non-functional goals of the analysis, the non-functional ones bearing on the critical quality characteristics, the properties, the maturity of the technology and of the production and the technical risks |
| Wording | You should word the problem or the question so that the goals of the analysis, the expectations of its results and their benefit follow from it |
| Stakeholders | Identify the stakeholders of the analysis |
| Scope and fidelity | Define the scope, the goals and the fidelity required of the analysis, and with them the requirements for the quality and validity of its results |
| Rigor | You should set the formality and the rigor of the analysis by the fidelity required, commensurate with the criticality of the information need or of the work product the analysis supports, the data and information available, the scale of the project and the date the results are due |
| Methods | Select the analysis methods |
| Their choice | You should select them by the time, the cost, the fidelity, the technical maturity and the criticality of the analysis, and analyse only the critical characteristics where the cost and the dates require it |
| Strategy | Define the system analysis strategy, or adopt the strategy the project has recorded, where it covers the analysis |
| Its decision | You should present a strategy you defined with the output of the work for a decision |
| Enabling systems | Identify and plan the enabling systems and services the analysis needs |
| Their requirements | You should define the requirements for the enabling systems the analysis needs and for the interfaces with them |
| Tools | You should select the tools to suit the methods selected |
| Models and data | You should determine the suitability of the models and the data for the analysis |
| Inputs for requirements | Identify the inputs for the requirements of the enabling systems and of the system elements the analysis needs, such as a prototype of an element |
| Their passing | Pass the inputs for the enabling systems as infrastructure requirements to the infrastructure management process |
| Access | Obtain or acquire access to the enabling systems and services to be used |
| Validation | You should have the validation process confirm, by objective evidence, that an enabling system, such as a model or a tool, achieves its intended use |
| Data | Collect the data and form the inputs the analysis needs |

## Performing system analysis

Outcomes served: assumptions agreed, results provided.

| Step | What the agent does |
|---|---|
| Assumptions | Identify the assumptions and agree them with the stakeholders of the analysis |
| Not on their behalf | Do not declare that agreement on behalf of the stakeholders |
| Analysis | Apply the selected methods to perform the analysis the question requires |
| Its subjects | You should develop by it the inputs of technical assessment the question needs: the evaluations of the technical performance, the behaviour, the feasibility, the affordability, the critical quality characteristics, the technical risks, the life cycle costs and the sensitivity to the range of parameter values, for the operational concepts, the values of requirements, the resolution of conflicts between requirements, the assessment of alternative architectures or system elements, and the assessment of technical strategies - integration, verification, validation, maintenance |
| Examination | Examine the results against the requirements for their quality and validity |
| Earlier studies | You should coordinate the results with the related studies completed earlier, naming each divergence from them |
| Conclusions | Draw conclusions and form recommendations |
| Experts | You should involve subject-matter experts and the stakeholders of the analysis in drawing the conclusions and forming the recommendations |
| Record | Record the results of the analysis - the question with its stakeholders, scope, goals and fidelity, the assumptions with those who agreed them, the inputs for the system elements the analysis needs, the methods, the data, the results, the conclusions and the recommendations - in the place the project names, or in a place you propose where none is named |
| Passing on | Pass the record to whoever decides on the results, through the decision management process where it conducts the decision, and to the process that posed the question |

## Managing system analysis

Outcomes served: results provided.

| Step | What the agent does |
|---|---|
| Traceability | Maintain the traceability of the analysis results |
| Its extent | You should keep it bidirectional throughout the life cycle, between the results and each item of the system for which the analysis supports a decision or gives a rationale, such as a value of a requirement or an architecture alternative, in the place the project keeps its traces, such as a data store, or in a place you propose where none is named |
| Baseline | Maintain the key information items selected for baselines |
| Its candidates | You should offer the analysis results and reports to the configuration management process as candidates for the baseline, which that process identifies, establishes and maintains |
