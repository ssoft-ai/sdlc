---
name: life-cycle-model-management
description: Establishes and improves the rules on how work is done - contributor guide, agent instructions, process descriptions, life cycle models, templates. Use when such a rule is added, changed or cancelled, or one fails in practice; when a way of working is set up, described, tailored, compared with a standard or improved; when lessons of finished work are to change how the next is done; when processes are reviewed or assessed. Not for work done under these rules, for the plan of a project, or for rules on quality.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Life cycle model management

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the life cycle model management process: the rules on how work is done are set, kept fit for use and improved.
Follow the organization's policy and procedures for this process, where the organization has set them.

| Term | Meaning |
|---|---|
| organization | whoever sets the rules a project works by, such as its owner or its maintainers; for a project that stands by itself, the project |
| project rule | a rule on how work is done that holds for all the work of a project, wherever it is recorded, such as in a guide for contributors, the instructions to the agent, a process description, a coding standard or a template |
| improvement | a change of the project rules or of the tools for them, a new rule or a cancelled one included |
| reference process set | a set of life cycle processes taken over from outside the organization, such as from a standard |

Leave these to another process:

| Act | Process |
|---|---|
| a rule on quality is set, changed or cancelled, or duties and authority for quality are assigned | quality management |
| the recorded strategy or plan of another process is set or changed, such as that of testing | that process |
| a life cycle model, processes, roles or gate criteria are selected or tailored from the project rules for a project, a release or a stage | project planning |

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
| a way of working is set up where the project has none, or a part of it that other rules rest on is established or changed, such as a process, a life cycle model, a role, the criteria of a decision gate, the rules on tailoring or the way the rules themselves are changed | `references/establishing.md` | Wording |
| a reference process set is taken over or tailored, or the work is said to conform to one | `references/tailoring.md` | Wording |
| a way of working is to become better and not only a rule changed, such as after a retrospective or an assessment, or an improvement costs people, time or money of its own | `references/improving.md` | Reason; Putting into effect; Effect |
| it is looked at how the processes work in practice, such as at the end of a project or at a set interval | `references/monitoring-and-review.md` | Reason |
| processes are assessed for how well they are performed, or such an assessment is planned or reported | `references/process-assessment.md` | Reason |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Changing a project rule

Outcomes served: processes maintained, improvements implemented.

| Step | What the agent does |
|---|---|
| Reason | Find out from the request or the case what the rule is to achieve, or what went wrong without it |
| Rule that failed | Where a project rule does not do what it is for, such as where it is not followed, contradicts another rule, does not fit the case or causes rework, name the rule, the case and the consequence, and propose a correction |
| Rules at hand | Look for a rule that covers the case |
| Case covered | Where a rule covers the case already, leave the rule and say so |
| Case nearly covered | Where a rule nearly covers the case, change it rather than add another beside it |
| Extent | You should make a rule no wider than the reason for it calls for |
| Wording | Word the rule so that whoever applies it can tell when it applies and what to do |
| Consistency | Check the new wording against the other project rules and the decisions taken, and name each contradiction for a decision |
| Place | Put the rule where those who apply it read it before they need it |
| What rests on it | Bring in line with the rule what rests on it, such as a template, a check in the pipeline or a description held elsewhere |
| Putting into effect | Put the change into effect once it is decided |
| Communication | Tell those the change concerns what is different for them, and from when |
| Sign of success | Say how it will show whether the rule does what it is for |
| Effect | Once the rule has been applied, look whether it does |
