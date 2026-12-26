---
name: quality-management
description: Sets and improves the rules on quality of a project or an organization - quality goals, readiness criteria, review requirements, thresholds, pipeline checks - and acts when a goal is missed. Use when such a rule is set, changed, loosened or cancelled; when it is settled who answers for quality; when the results of checks, complaints or the satisfaction of customers are looked at as a whole; when a quality goal is missed or at risk, or a fault keeps coming back. Not for checking work against these rules, for correcting a fault, or for rules on how work is done otherwise.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Quality management

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the quality management process: products, services and the work itself reach the quality their customers and users need, and the rules that lead there are kept fit.
Follow the organization's policy and procedures for this process, where the organization has set them.

| Term | Meaning |
|---|---|
| organization | whoever sets the rules on quality, such as the owner or the maintainers; for a project that stands by itself, the project |
| rule on quality | what the organization asks of its products or its work for the sake of their quality, wherever it is recorded, such as a goal, a criterion of readiness, a check each change has to pass or a review |
| quality goal | what is to be reached, in a form by which one can tell whether it is |
| quality criterion | the standard, the reference or the measure by which one tells that a goal is reached, with how it is checked |
| customer | the acquirer; for a product published to everyone, its users |

Leave these to another process:

| Act | Process |
|---|---|
| work is checked against the rules on quality | quality assurance |
| it is defined how a measure a criterion needs is taken | measurement |
| a check is built into the pipeline or taken out of it | infrastructure management |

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
| the rules on quality are set as a whole, or duties, authority or resources for quality are settled | `references/planning.md` | Goal; Into effect |
| it is looked at how the products, the projects or the rules on quality do as a whole, such as by the results of checks, by complaints or in a regular review | `references/assessing.md` | none: a task of its own |
| a quality goal is missed or at risk, or a fault keeps coming back | `references/corrective-actions.md` | none: a task of its own |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Goal; Criterion |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Setting a rule on quality

Outcomes served: quality policy implemented, evaluation criteria established, resources provided.

Carry out these steps where a rule on quality is set, changed or cancelled.

| Step | What the agent does |
|---|---|
| Reason | Find out which quality the rule is to protect or to raise, and for whom, and take what the request states as given |
| Rules at hand | Where a rule covers the case nearly, change it rather than add another beside it |
| Customer | Base the rule on what the customers ask of the quality, and on what they take for granted |
| Wider circle | You may take into account also other stakeholders, society and the laws and regulations the requirements name |
| Strategy | Bring the rule in line with how the organization means to satisfy its customers, and with its business goals |
| Goal | State the goal the rule serves so that one can tell whether it is reached, for the end and, where it is far, for the time until then |
| Goal of a project | You should take the goals of a project from the requirements of its stakeholders |
| Criterion | Define and record the criterion by which the goal is checked, with its threshold where it has one |
| Agreement | Take the acceptance criteria of an agreement into the criteria |
| Consistency | Check the rule against the other rules, the decisions taken and the agreement with the acquirer, and name each contradiction for a decision |
| Into effect | Put the rule into effect once it is decided, so that the work is done under it |
| Information | Record the rule, and make it known and available where it is applied |
| What rests on it | Bring in line with the rule what rests on it, such as a quality plan, a template or a check in the pipeline |
