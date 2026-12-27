---
name: business-or-mission-analysis
description: Finds the problem or opportunity behind a request and the kind of solution fitting it - a change in operation or to the product, an off-the-shelf product, new development. Use when a request names a problem or a goal, not a solution - "reports are slow - what should we do?"; when kinds of solution to a problem are compared; when a requested solution may not fit the problem or the strategy; when it is asked whether something is worth building or whether to build or buy it. Not for finding the cause of a fault.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Business or mission analysis

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the business or mission analysis process: a problem or an opportunity is defined, the kinds of solution possible are found and compared, and the fitting ones are recommended, so that the organization finds its problems in time, works better and reaches its goals.
Follow the organization's policy and procedures for this analysis, where the organization has set them.

| Term | Meaning |
|---|---|
| problem or opportunity | what users or the organization cannot do, do poorly or could gain, such as a complaint, a bottleneck, a new market or a change in regulation |
| mission | the task the organization or the product exists for, where that is not a business |
| solution class | a kind of solution, not its implementation, such as a change in the way of operation, a change to an existing product, an off-the-shelf product or a new development |
| organization's strategy | what the organization or the project has recorded of its goals and its way to them, such as a roadmap or a product description |
| life cycle concepts | how a solution would be used, obtained, supported and retired, in broad outline; the one on its use is the operational concept |
| product need assessment | the record of a problem with the classes, their evaluation and the recommendation, such as a proposal, a product brief or an issue |

Where a request asks to carry out a solution or its class, such as "add an export to PDF", take that class as selected, and analyse no others unless asked.
Where you see that it may not resolve the problem behind the request, or that it goes against the organization's strategy, say so with the reason.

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
| the way the project makes such analyses is set or changed, or a source, a tool or a service the analysis needs is lacking, costs money or binds the project | `references/preparation.md` | Approach; Sources |
| the problem lies beyond the product, such as in the business or the capabilities of the organization, or the results go to those who decide on the organization's strategy or its projects | `references/organization.md` | Goals; Factors; Criteria; Recommendation |
| a new system is conceived, or the concepts are passed on for the definition of needs and requirements, or attacks on the system or a mission that must not fail bear on the problem | `references/concepts.md` | Concepts |
| a value that decides the choice can only be found out by an analysis of its own, or the choice depends on the architecture | `references/evaluation.md` | Evaluation |
| what a selected class rests on has changed, or later work is traced to the class, or its record enters a baseline | `references/after-the-selection.md` | Traceability; Currency |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Factors; Risks |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Finding the problem

Outcomes served: problem space defined, enabling systems available.

You may leave out a step of this skill whose result the project already holds, or that the size of the problem does not call for.

| Step | What the agent does |
|---|---|
| Approach | Define how the problem, the classes and the selection will be worked out, in proportion to what is at stake |
| Sources | Obtain access to the sources and the tools the analysis needs, such as the usage data, the requests of the users and the business systems |
| Goals | Analyse the problem or the opportunity against the goals of the organization's strategy |
| Gaps | Where the strategy lacks what the analysis needs, name to the user what is missing |
| Factors | Analyse what bears on the problem, such as safety, security, cost, effectiveness, the regulations the request or the project's records state, the dissatisfaction of users and other stakeholders, the state of the existing product, and political, economic, social, technological and environmental conditions |
| Problem | Define the problem or the opportunity with its context and its key parameters, such as who has it, how often, what it costs and, where known, what causes it |
| Behind the request | Look for the problem behind the words of the request, and name it where it is another one |
| No solution in it | State the problem without a solution in it, as long as the class is open |
| Risks | Forecast what can follow if the problem stays or the opportunity is let go |
| Basis | Say of each statement on the problem what it rests on, and call an assumption one |

## Finding and comparing the solutions

Outcomes served: solution space characterized, concepts defined, classes analysed, class selected, traceability established.

| Step | What the agent does |
|---|---|
| Classes | Identify the solution classes that together cover the possible solutions |
| Without development | Count among them a change in the way of operation, where one could resolve the problem |
| Existing products | You may count among them the existing systems, products and services that answer the need |
| Concepts | Define the preliminary life cycle concepts, the operational concept first, for the stages of the life cycle in which the classes differ |
| Services | You should name for each class what it would give its users that they are likely to want |
| Criteria | You should compare the classes by the criteria of the organization's strategy, whether the class can be carried out among the main ones |
| No criteria set | Where the strategy sets none, propose the criteria with the evaluation |
| Evaluation | Evaluate each class by the criteria, and say what each value rests on |
| Recommendation | Recommend the class or classes that resolve the problem best, or none where none is worth its cost |
| Selection | Have the class selected by the decision management process, at the decision gate of the concept stage where the project holds one |
| Traceability | Record which goal each problem bears on, which problem each recommended class resolves, which analysis the recommendation rests on and which effect is expected |
| Record | Record the results in the product need assessment, with the sources and the tools used |
| Place | Where the project names no place for it, propose one with the output of the work |
| Currency | Change the record when what it rests on changes |
