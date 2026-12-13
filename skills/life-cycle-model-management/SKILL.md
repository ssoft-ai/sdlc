---
name: life-cycle-model-management
description: Establishes and improves the organization's rules on how work is done - contributor guide, agent instructions, process descriptions, life cycle models, templates. Use when such a rule is added, changed, tailored or cancelled, not work done under it; when a rule fails in practice; when processes are assessed or a finished project's lessons come in. Not for a project's plans or rules on quality.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Life cycle model management

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the life cycle model management process: the
organization's policy, life cycle processes, life cycle models and procedures are defined,
maintained and improved. This process establishes the life cycle models the organization sets for
its projects - the one `software-life-cycle` has the agent propose where the project describes
none - and the processes from which project planning selects the project's own. Carry out its tasks under the organization's policy and procedures, where set.

The organization is whoever sets the project's rules: the owner, the maintainers; in a
single-owner project, the project itself. The policy, the processes, the life cycle model and the
procedures are the project's rules on how work is done, wherever recorded: a guide for
contributors, instructions to the agent, a process description, a development methodology, a coding
standard, templates of information items. An improvement is a change to such a rule, a new rule or a
cancelled one included. A reference process set is a set of life cycle processes the organization
adopts from outside, in an agreement or for its own use.

| Term of the process | For a change to a project rule |
|---|---|
| process strategy | what the project has recorded - how its rules are established and changed, in the information item where the project keeps its rules |
| improvement opportunity | the case that calls for the change, a rule that did not work in practice included |
| improvement goal | what the change is to achieve |
| process change | the new wording of the rule |
| implementing an improvement | putting the rule into effect where those who apply it read it |
| commitment of resources | the decision that opens the change |
| confirming the effect | naming how the effect will show, and checking it when the rule next applies |

## Acts that bind the project

| Act | An explicit request does not decide it while | Tasks still due on an explicit request |
|---|---|---|
| establishing, changing or cancelling a policy, a process or a procedure - a project rule on how work is done that the strategy of no particular process covers | - | Change to Wider use |
| establishing, changing or cancelling a life cycle model the organization sets for its projects, a criterion of a stage's decision gate in it, or a tailoring guideline | - | Change to Wider use |
| establishing, changing or cancelling a role or an authority the organization sets for its projects | - | Change to Wider use |
| introducing an improvement - putting into effect a change of a rule that an act above establishes | - | Change to Wider use |

Do not carry out an act of the table before the decision that opens it
(`software-life-cycle`). Apply the rule in force until that decision. Do not omit, on an explicit request, a record a task of this skill requires, such as the
evaluation under "Wider use". Where a rule of the project names who decides a change to its rules -
the maintainers, a steering group -, take an explicit request as that decision only
where the user is that party.

A rule recorded for all the work of the project - a contributor guide, instructions to the agent, a
process description - is a rule of this process rather than of project planning, also where the
organization is the project itself; of those rules, setting, changing or cancelling a rule on
quality, and assigning duties and authority for quality, is an act of the quality management
process, and setting or changing the recorded strategy of a particular process is an act of that
process. Selecting, tailoring or changing, from those rules, the life cycle model, the gate
criteria, the processes or the roles of a project, a release or a stage, recorded in its plans, is
an act of the project planning process. Tailoring a reference process set the project applies
directly is the act of `references/tailoring.md`.

## Where the other situations stand

| Situation | File | Enters at |
|---|---|---|
| the project's rules are set up as a whole, a reference process set is adopted, or a policy, processes, a life cycle model, roles, business criteria or a tailoring guideline is established where the project has none | `references/establishing.md` | "Change" |
| a reference process set the organization adopts, or a project applies directly, is tailored | `references/tailoring.md` | "Change" |
| the processes are monitored or reviewed: their execution, their use data, historical data, the cost of quality | `references/monitoring-and-review.md` | before "Opportunity"; "Effect" |
| a process assessment is planned, performed or reported | `references/process-assessment.md` | before "Opportunity" |
| the life cycle model management process itself is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

Apply the rules and the acts of a file wherever its situation holds, in addition
to those of this file. Where the rule being changed is of the kind a row of
`references/establishing.md` establishes - the policy and procedures for managing the rules, a
standard process, a role, a business criterion, a life cycle model, the tailoring guideline -, apply that row to the change.

## Changing a project rule

Outcomes served: processes maintained, improvements implemented.

The common situation is a project rule added, changed or cancelled -
"add to the agent instructions that the agent states its plan before acting".

| Step | What the agent does |
|---|---|
| Opportunity | Identify an improvement opportunity, with a justified reason for the change, from the assessment results and from matters arising inside or outside the organization, such as assessment and audit results, customer satisfaction, organizational effectiveness measures, costs, quality, the lessons a completed project passes on; an explicit request states its own |
| Rule that failed | Name, where a project rule did not work in practice, that rule - it contradicts another rule or a decision, does not fit the case, or caused rework - as an improvement opportunity with the rule, the case and the consequence, and propose a correction |
| Goals | Analyse the current state of the processes where an incentive for improvement or a process risk has arisen, such as an assessment finding, and establish improvement goals aligned with the business needs, for the organization's effectiveness and efficiency; an explicit request states its own |
| Priority | Prioritize the improvement goals and opportunities with a justification |
| Change | Define and plan the process changes |
| Consistency | Check the new wording against the other rules of the project and the decisions taken, and name each contradiction found for a decision |
| Resources | Obtain, before improvement actions, a commitment of resources for them from whoever controls the resources |
| Implementation | Implement an improvement adopted by a decision and communicate it to those it concerns |
| Documentation | You should update the process documentation held apart from the rule to reflect the improvement |
| Availability | Support the use of the standard processes by the purpose of each: a rule put into effect is available to those who apply it |
| Effect | Monitor, measure and confirm the effects of the change against the improvement goals, recording the measures used as the process measures |
| Lessons | Generalize the lessons learned and the positive experience from improvements and from the projects that pass their lessons on, and communicate them, and the effects once confirmed, to the parts of the organization and the stakeholders they concern |
| Wider use | Evaluate whether the solution of an improvement can be applied in other processes and parts of the organization, and record the evaluation |
