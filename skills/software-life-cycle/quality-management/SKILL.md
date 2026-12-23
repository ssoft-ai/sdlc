---
name: quality-management
description: Sets and improves the project's rules on quality - quality goals, readiness criteria, review requirements, pipeline checks - and acts when a goal is missed. Use when such a rule is established, changed or cancelled, rather than work checked against it; when duties for quality are defined; when quality assurance results or customer feedback are analysed; when a quality goal is missed or at risk.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Quality management

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the quality management process: products, services and
the implementation of quality management meet the quality goals of the organization and of the
project, meet the requirements of the customer and the users of the system, and achieve, as the records show, the satisfaction of the
customer. Follow the organization's policy and procedures, where the organization
has set them.

The organization is whoever sets the project's rules on quality: the owner, the maintainers; where
no other party sets them, the project. Quality assurance, part of quality management, checks the
project's work against these rules; the measurement process defines the measures a criterion applies
and how their data are collected; the infrastructure management process sets up the check a rule of
this process needs in the automated build and verification system. Setting a threshold of a measure
by which the project acts is also an act of the measurement process, and a measure a criterion needs
that the project does not collect joins its set by an act of that process.

| Term | For a rule on quality set or changed |
|---|---|
| the rules on quality | the quality policy, goals and procedures and the quality evaluation criteria and methods, wherever the project records them: readiness criteria, the checks every change must pass, review requirements |
| quality goal | what the rule is to achieve, stated so that its achievement can be checked |
| quality evaluation criterion and method | the check measuring the achievement of the goal, with its threshold: a check every change must pass - a check at a decision gate, a static analysis check, a threshold of a measure, a review requirement |
| customer | the acquirer; for a product published to everyone, its users |
| quality manual | where the project records its rules on quality and makes them available |

## Before the work

1. Where the rules of `software-life-cycle` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file, or, for that situation, in place of the steps the table names after "instead of".

| Situation | File | Enters at |
|---|---|---|
| the quality policy or procedures are set as a whole, duties or authority for quality are assigned, resources for quality are provided, or the work needs a recorded quality policy the project lacks | `references/planning.md` | Goal |
| quality assurance results, customer feedback, the state of quality improvements or the quality management process itself are analysed, the achievement of the quality goals is reviewed, or the quality policy is reviewed | `references/assessing.md` | instead of Customer's requirements to Information |
| a quality goal is not achieved or is at risk, or an unacceptable risk to the reliable performance of the quality management process is found | `references/corrective-actions.md` | instead of Customer's requirements to Information |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Goal; Criteria; Review of the policy of `references/assessing.md` |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## A rule on quality set or changed

Outcomes served: quality policy implemented, evaluation criteria established, resources provided.

The common situation is a rule on quality established, changed or cancelled - "require an approving
review by a maintainer for every change".

| Step | What the agent does |
|---|---|
| Customer's requirements | Base the rules on quality on the quality requirements the customer states and on the implicit ones of the customer's environment; an explicit request states its own |
| Customer's environment | You may count all stakeholders, society as a whole, and the applicable legislation and regulations as part of the customer's environment |
| Business strategy | You should base the quality policy and procedures on the business strategy for customer satisfaction |
| Satisfaction strategy | Base the quality goals on the strategy for customer satisfaction |
| Goal | Establish, on the basis of the business goals, ultimate and current quality goals for the processes and the projects whose achievement can be checked |
| Project goals | You should establish quality goals for each project from the requirements of its stakeholders |
| Criteria | Establish and record the quality evaluation criteria and methods - the standards, references and measures by which the achievement of the quality goals is measured and checked -, an agreement's acceptance criteria included |
| Consistency | Check the new rule against the other rules of the project, the decisions taken and the agreement with the acquirer, and name each contradiction found for a decision |
| Into effect | Put the rules on quality into effect, so that the project's processes are performed under them |
| Information | Make the rules on quality available where they are applied, as the project's quality manual |
