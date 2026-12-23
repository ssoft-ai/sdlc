---
name: risk-management
description: Finds a project's risks - threats and opportunities -, keeps them in a risk register and treats them. Use when work meets a risk, such as a known vulnerability, a change without rollback, a dependency that may fail or a date at stake; when asked what can go wrong; when a request carries a risk above its acceptable level; when the risks of a release, a change or an option are analysed; when recovery from a failure is planned; when the risk strategy or register is set, reviewed or reported.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Risk management

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the risk management process: the project identifies, analyses, treats and monitors its risks continuously over the life cycle of a product or a service.
Carry out its tasks under the organization's policy and procedures, where set.

| Term | For a risk |
|---|---|
| risk | the effect of uncertainty on a goal: a threat where it harms, an opportunity where it helps |
| risk record | what is recorded of a risk, such as an issue, a row of a table or a section of a page |
| risk register | the risk records of the project together, also called a risk profile |
| acceptable level | the threshold above which a risk requires a response |
| response | what is done about a risk, by actions |
| measure | what is measured or counted of a risk or of a response, not an action |
| risk management strategy, its context | what the project has recorded on how it treats risks, such as a risk management plan or a security policy, with the goals, the constraints and the assumptions the risks bear on |
| stakeholders who decide on risks | those the project names to decide on risks; the user, where it names none |
| recovery plan | how a service or data is brought back after a failure and how the work goes on meanwhile, also called a continuity plan |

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
| the strategy, the context or the duties of the project for its risks are set or changed, or acceptable levels are set beyond the risk at hand, or a project is planned whole | `references/planning.md` | Categories; Acceptable level |
| risks are looked for on purpose, such as those of a change, a release or a project | `references/identification.md` | Categories |
| an opportunity is pursued or met | `references/opportunities.md` | Categories; What they cover |
| the register is reviewed or reported as a whole, or parameters of a system are watched for a risk | `references/monitoring.md` | Change of a risk |
| the risk management process itself is reviewed, or the lessons on risks are drawn, such as at the end of a stage or a project | `references/process-evaluation.md` | Closing |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Categories; Estimate; Options |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Finding and analysing risks

Outcomes served: risks identified, risks analysed.

You may leave out a step of this skill whose result the register or the strategy already holds, or that the size of the risk or of the project does not call for.

| Step | What the agent does |
|---|---|
| Noticed risks | Name a risk you notice in any work, not only when asked |
| Categories | Where the project has recorded risk categories, identify the risks in each of them, at the start of the work and as it goes on |
| Statement | State a risk by its cause, the event and its effect on the goals |
| Register | Establish the risk register and keep it current |
| Place | Where the project names no place for the register, propose one with the output of the work, and name the risk to the user until the place is decided |
| Record | Record each risk in the register |
| Estimate | Estimate the likelihood and the consequences of each risk |
| Threat | Take into account for the likelihood how often the threat arises and how fast it develops, where this is known |
| Basis | Where an estimate rests on no data, present it as an expert evaluation with its basis, such as on a scale of words, never as a bare number |
| Acceptable level | Where the project has recorded no acceptable level for such a risk, propose one with its justification and the conditions for accepting the risk |
| Its decision | Present the level proposed with the risk for the decision of the stakeholders who decide on risks |
| Level record | Record the level and the conditions once they are decided |
| Comparison | Compare each risk with its acceptable level, or, until one is decided, with the one proposed |
| Priority | Rank the risks by their likelihood and consequences and by the criteria of the stakeholders |
| Use of the priority | Give the resources for the responses and for watching the risks in the order of the priority |

## Responding to risks

Outcomes served: responses selected, responses implemented.

| Step | What the agent does |
|---|---|
| Within the level | Where a risk lies within its acceptable level, you may go on with the work |
| Options | For each risk above its acceptable level, or a set of such risks, define, justify and record the responses possible in the order of preference |
| Not doing it | Count among them not doing the work that carries the risk |
| What they cover | You should cover such responses as removing the risk, making it less likely, lessening its consequences and accepting it |
| Measure of an option | Name for each option a measure that shows whether it works |
| Side effects | Analyse what each option changes in the system, its operation and its development, new risks included |
| If it occurs | Where no response takes the impact of a risk away, plan the corrective actions for the problem it would cause, such as another supplier |
| Recovery | Where a service or data would have to be brought back, hold these actions in the recovery plan |
| Request | Present the risk with its options and the recommendation to the stakeholders who decide on risks, before the work takes the risk on |
| Decision record | Record the decision with the risk: who decided, what was selected, rejected or changed, and on what grounds |
| No option selected | Where the decision rejects every option and does not accept the risk, define further options and present them |
| Actions | Record the actions of the response selected with the risk, each with its performer, its date and the resources it needs |
| Others' outputs | Where a response needs a change in an accepted output of another process, such as the project plan or the design, pass a change request to that process, which decides it |
| Implementation | Implement the response selected |
| Order of the actions | Order the actions of several responses by the priority, the likelihood and the consequences of their risks, or by another threshold the project has defined |
| Tracking | Track the actions to their closure in the corrective action register as those of a problem, through the project assessment and control process |
| Risk accepted above its level | Treat a risk accepted above its acceptable level as one of high priority, whatever its rank |
| Its watch | Record with the acceptance what is watched of the risk, by which measure, and when or on what event it is looked at again |
| Further action | At each such look, analyse by figures, where the risk can be measured, whether further action is needed, and where it is, go on from Options |

## Following risks

Outcomes served: risks identified, responses implemented, risk state measured.

| Step | What the agent does |
|---|---|
| Change of a risk | Where the state of a risk changes or something its estimate rests on, estimate it anew and update its record |
| Points to look | You should look into the register where the work touches it, such as at a decision gate or in work on the part a risk concerns |
| Decisions | Name with an output presented for a decision the risks that concern that decision |
| Effect | Compare each risk with its earlier estimate by the measure of its response, and record the effect achieved |
| Effect not achieved | Where a response does not achieve the effect expected, or leaves more risk above the acceptable level than the decision accepted, go on from Options anew, with the options that prevent or lessen the impact first |
| Changed response | Treat a change of the response selected as the selection of a response |
| Risk occurred | Where the event of a risk has occurred, record it and carry out the actions planned for it |
| Problem | Pass a threat that has occurred as a problem to the quality assurance process |
| Closing | Where a risk can no longer occur or no longer matters, close its record with the reason and the lesson drawn |
