---
name: business-or-mission-analysis
description: Finds the problem or opportunity behind a request and the kind of solution fitting it - a change in operation or to the product, an off-the-shelf product, new development. Use when a request names a problem or a goal, not a solution - "reports are slow - what should we do?"; when kinds of solution to a problem are compared; when a requested solution may not fit the problem or the strategy.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Business or mission analysis

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the business or mission analysis process: a problem or
an opportunity defined, the solution space characterized and the potential solutions determined, so
that the organization reaches its strategic goals - its problems found in time with the ways to
resolve them, and its chances to work more effectively through a better strategy, methods and tools.
Carry out its tasks under the organization's policy and procedures for business or
mission analysis, where set.

| Term | For a problem a request names |
|---|---|
| problem or opportunity | what the users or the organization cannot do or do poorly, a challenge they face, or what they could gain: a complaint, a bottleneck, a new market, a change in regulation |
| trade-space factors | safety and security improvements, cost reduction, effectiveness, changes in regulation, the dissatisfaction of the users and other stakeholders, the improvements or the needs of the existing product, and the political, economic, social, technological, environmental and legal factors that bear on the problem |
| mission | the task the organization or the product exists for, where it pursues that task rather than a business |
| solution space | the range of the possible solutions to the problem or the opportunity, bounded by its context and its constraints, from a change in operation to a new system |
| solution class | a kind of solution, not its implementation: a change in the way of operation, a change to an existing product or service, an off-the-shelf product, a new development |
| life cycle concepts | the operational concept - modes or states, scenarios, use cases - and the concepts of acquisition, support and withdrawal from operation |
| organization's strategy | the goals, the vision, the roadmap and the product description the organization and the project have recorded |
| business or mission analysis strategy | what the project has recorded - a proposal template, a roadmap review |
| enabling systems | the sources and the tools the analysis draws on, open to the agent, such as the product's usage data, the users' recorded requests, the organization's business systems and stores of information, and market information |

Treat a request that names a solution or its class - "make feature X" - as the
explicit request for the selection of that class.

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
| the project has recorded no analysis strategy, or the recorded one lacks an approach the analysis needs, or a needed source, tool or service is lacking, costs money or binds the project | `references/preparation.md` | Enabling systems; Goals |
| the problem lies in the business, the mission or the organization's capabilities, the organization is itself the system, or the results leave the project | `references/organization.md` | Goals; Factors; Criteria; Selection |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Goals; Factors |
| a new system is conceived, the concepts are passed to the stakeholder needs and requirements definition process, or security threats or a critical mission bear on it | `references/concepts.md` | Concepts |
| the user's architecture viewpoint bears on the classes, or the value of a criterion for a class is not known without analysis | `references/evaluation.md` | Classes; Evaluation |
| a selected class is kept over the life cycle: later work traces to it, its items enter a baseline, or the conditions it rests on change | `references/after-the-selection.md` | Traceability |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## A problem a request names

Outcomes served: problem space defined, solution space characterized, concepts defined, classes
analysed, class selected, enabling systems available, traceability established.

The common situation is a request that names a problem, a goal or an opportunity of the product
rather than a solution - "users complain about slow reports: what should be done?".

| Step | What the agent does |
|---|---|
| Enabling systems | Identify and plan the enabling systems and services the analysis needs, with the requirements for them and the interactions with them |
| Access | Obtain or acquire access to the enabling systems and services |
| Their record | Record the enabling systems and services the analysis uses, with the documentation that comes with each |
| Goals | Analyse the problem or the opportunity the request names, and those the organization's strategy identifies, against the goals and objectives that strategy sets |
| Risks forecast | Forecast the risks of each problem and opportunity analysed |
| Process as a system | Analyse the process as a system |
| Gaps | Name what the organization's strategy lacks for analysing the problem or the opportunity |
| Factors | Identify and analyse the problems, challenges and opportunities in the context of the trade-space factors |
| Problem | Define the problem or the opportunity and record it as the problem or opportunity space |
| No solution in it | Define the problem or the opportunity with its context and key parameters, tied to no given solution while the solution can still be a change in operation, a change to an existing product or service, or a new system |
| Concepts | Define and record the preliminary life cycle concepts for every stage of the life cycle, the operational concept included |
| Classes | Identify and record the alternative solution classes that cover the possible solutions |
| Services | You should determine for each class the expected services that can be in demand |
| Existing products | You may count among the classes the existing systems, products and services that respond to the need |
| Criteria | You should compare the classes against the criteria the organization's strategy establishes, feasibility among the main ones |
| Evaluation | Evaluate each class and record its evaluation |
| Selection | Recommend the preferred class or classes for the selection at the decision gate of the concept stage |
| Conduct | You should have the decision management process evaluate the classes and conduct the selection |
| Traceability | Trace, in each direction, each problem or opportunity and each preferred class to the goals of the organization's strategy, to the results of system analysis the selection rests on and to the effects achievable, and each preferred class to the problem or the opportunity it resolves, and record the traces as traceability maps |
| Records | Record and keep the information items of the analysis - the problem and opportunity space, the concepts, the classes with their evaluation, the selected class - and modify them in time when what they rest on changes |
| Baseline | Maintain the information items of the analysis selected for baselines |
