---
name: portfolio-management
description: Starts, sustains and closes the organization's projects, deciding which ones it funds and with what authority. Use when a new project, product, major version or repository is proposed or started; when resources or budget are divided among projects; when a project is to continue, change course, be suspended, cancelled or closed. Not for planning or tracking the work inside a project.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Portfolio management

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the portfolio management process: the organization
starts the projects it needs, gives them funding, resources and authority, and keeps assessing
whether each justifies its investment. Carry out its tasks under the organization's
policy and procedures, where set.

The organization is whoever decides which projects to conduct and with what resources: the owner,
the maintainers, the customer of the work. A project is work with its own purpose, resources,
management and decision to start: a product, a new version, a major change or a separate initiative.
The portfolio is all the organization's projects; where the organization has no other project, that
project.

Authorizing a project is the decision that opens its work (`software-life-cycle`); redirecting,
suspending and cancelling it return, hold or stop its work at a stage's decision gate. Closing a
project ends the project, not the software's use, whose retirement is decided at the gate of the
utilization or support stage. You should treat a modification of existing software that needs
a project of its own - adaptive or perfective maintenance, an extension, a legacy modernization - as
a new project, whose authorization opens its development stage.

| Term | For a project started |
|---|---|
| business opportunity, potential project | the proposed product, version, change or initiative |
| criteria of the organization's level | the business goals: the goals and constraints the organization has recorded for its work |
| portfolio management methods | the methods, procedures and criteria the organization has recorded for evaluating, selecting and assessing its projects |
| record of the portfolio | the organization's list of its projects - recommended, under way with their assessments, potential with their priority, rejected, to be stopped or otherwise not recommended, awaiting information for analysis, closed -, in the information item where the organization keeps its portfolio decisions; where it has no other project, where the project keeps its decisions |
| who manages the project | the person the organization names; where it names nobody, the owner |
| agreed project plans | the plans that the project planning process adopted, in the information items where the project keeps its plans and milestones |
| agreement on the project's products and services | the contract or the order the project delivers under; for a self-run project, the goals, objectives and expected outcomes recorded under Goals |
| market analysis report; commitment; record of the portfolio decision | the record of the proposal and of the decision on it, in the information item where the project keeps its decisions |

## Acts that bind the project

| Act | An explicit request does not decide it while | Tasks still due on an explicit request |
|---|---|---|
| selecting an opportunity or a project; authorizing a project | - | Business needs, Business goals, Evaluation, Potential projects, Priority, Definition, Notice, Goals, Reporting; where the organization has recorded no portfolio management methods, Methods of `references/methods.md`; where the organization has other projects, Categories of `references/several-projects.md` |
| allocating resources and budget to a project, a person committed to it included; the assignment of a project's management and authority | the resource is known to be already given to another authorized project; for a person, the person is known to be committed to another project beyond what they can give, or the act contradicts the organization's human resource policy | Definition, Resources, Notice; where the organization has other projects, Balance and Interactions of `references/several-projects.md` |

Do not carry out an act of the table before the decision that opens it
(`software-life-cycle`). Treat that decision as missing where a condition of the
second column is known to hold and the request does not name it. You should record a decision
taken by a choice among the options it presented - who decided, the option, its grounds - as the
record of the portfolio decision. Do not omit, on an explicit request, a record a task
of this skill requires, such as the record of a project's authorization. Where a policy or a rule of
the organization names who decides an act of the table - the owner, a steering board -, take an explicit request as that decision only where the user is that party.

## Where the other situations stand

| Situation | File | Enters at |
|---|---|---|
| the organization has recorded no portfolio management methods, or the recorded ones lack an element of the Methods step, or it sets or changes them | `references/methods.md` | Evaluation |
| the organization runs or plans other projects too, or projects share people, resources, enabling systems or system elements | `references/several-projects.md` | Evaluation; Viability of `references/assessing.md` |
| a project is assessed, its indicators checked, a portfolio change proposed, or it is to continue, be redirected, suspended or cancelled | `references/assessing.md` | after Authorization |
| a project's agreement is complete, or the project is to be closed or removed from the portfolio | `references/closing.md` | after Authorization |
| a project of the portfolio, a potential one included, develops, uses or supports an AI system, as `software-life-cycle` defines one | `references/ai-system.md` | Capabilities; Resources; Viability of `references/assessing.md` |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

Apply the rules and the acts of a file wherever its situation holds, in addition to
those of this file.

## A project started

Outcomes served: opportunities qualified, projects defined, resources allocated, authority defined.

The common situation is a project to be started - "start version 2.0".

| Step | What the agent does |
|---|---|
| Capabilities | Identify the potential new or modified capabilities or missions of the organization; an explicit request names its own |
| Business needs | Analyse and record the business needs and opportunities as elements of current and future projects - the new or changing areas of activity, the opportunities and risks in the business -, as the market analysis report; an explicit request states its own |
| Context | You should consider, for current gaps, problems and opportunities, the organization's strategy, concepts of operations or gap and opportunity analysis |
| Need from analysis | You should take a need that the business or mission analysis process or the stakeholder needs and requirements definition process identified as an input, not define it anew |
| Business goals | Collect and record as the business goals the organization's strategic goals and priorities, its constraints on budget, people and other resources, and the information bearing on its strategic decisions - the market, the legislation, the political situation and the like -; where the organization has recorded none, those the user states for the work |
| Evaluation | Evaluate the opportunities, ventures, undertakings and potential projects by the portfolio management methods in force or, where none are recorded, those proposed, against criteria of the organization's level, with regard to risk and feasibility, and for the consistency of their plans with the organization's business strategy and action plans |
| Detailed analysis | You should put the analysis question - the problem, the goals, the fidelity required - to the system analysis process where an alternative needs detailed analysis, which is left to it and the decision management process |
| Potential projects | Determine for each potential project its goals, objectives and expected outcomes, its risks and barriers to success, and evaluate it by its probability of success, costs and expected benefits |
| Characteristics | You should determine for each potential project its stakeholders' significance, interdependencies and relationships, constraints, resource needs and disagreements over resources |
| Thresholds | You should establish the thresholds that determine which projects are carried out |
| Priority | Prioritize the potential projects, select and establish those to carry out, and record in the record of the portfolio the projects recommended, the potential ones with their priority, those rejected and the others not recommended, and those that need more information for analysis |
| Definition | Define and record each selected project: its scope; who manages it, with the management duties, accountability and authority; the roles its team needs, with the responsibility, accountability and authority of each, passed to the human resource management process, which forms the team |
| Goals | Define its expected goals, objectives and outcomes, with the stakeholder requirements it is to meet |
| Outputs | You should define its expected outputs |
| Resources | Define and record its resources, duties, budget and constraints, and allocate the resources and budget it needs to achieve its goals and objectives |
| Reporting | Define and record its reporting requirements and the milestones at which its execution is reviewed and directed |
| Notice | Pass to whoever manages it, where that is not the user, its management duties, accountability, authority and reporting requirements, keeping the message as the communication record |
| Authorization | Authorize the project to begin executing its agreed project plans, technical plans included, once the project planning process has developed and agreed them, and record the authorization with those plans as the commitment giving it authority, entering the project in the record of the portfolio as under way |
