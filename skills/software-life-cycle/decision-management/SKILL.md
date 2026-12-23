---
name: decision-management
description: Prepares and records a project's decisions - criteria, alternatives evaluated, a recommendation, the decision with its rationale. Use when work meets a choice that binds the project beyond the task - between designs, libraries, tools or ways to meet a requirement; when options are compared or a recommendation asked for; when the user is to be asked for a decision, or a plan or an idea is to be questioned; when the user picks an option; when a decision taken is checked or changed.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Decision management

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the decision management process: the alternatives of a decision met at any point of the life cycle are identified, characterized and evaluated, and the most beneficial course of action is selected.
Carry out its tasks under the organization's policy and procedures for decision management, where set.

| Term | Stands for |
|---|---|
| decision management strategy, decision making strategy | what the project has recorded on who makes its decisions and how |
| decision maker | the party the strategy gives authority for decisions of that category; where none is named, the user (`software-life-cycle`) |
| the process whose decision it is | the process whose work meets the decision |

Do not select an alternative in the decision maker's place, except as the next sentence permits.

You may select, with no analysis of alternatives, within the work a request opened, where the selection binds the project to nothing beyond that work, contradicts no decision taken and is reversible within that work, such as a name, the order of steps or the internal structure of a change.
Going on by an option until the decision, by the rules of `software-life-cycle` on waiting, selects no alternative.

A decision not yours to select needs an analysis of alternatives, unless changing it later costs little and undoes no accepted work.
Ask the decision maker for a decision that needs no such analysis by a question that carries the recommended answer and its grounds.
Record the decision taken on such a question in a decision record.
Look for a fact a decision rests on in the project, its environment and other sources, and ask the decision maker only for what they do not show.
Where a decision depends on another decision, ask for it only once that decision is taken.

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
| the project records no decision management strategy, or none covering the decision at hand, or the strategy is defined or changed | `references/strategy.md` | Circumstances |
| a plan or an idea is to be questioned, or the decisions it leaves open are to be settled with the user | `references/questioning.md` | before Naming |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Naming; Criteria |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Tasks

Outcomes served: decisions identified, alternatives evaluated, course selected, rationale recorded.

The tasks apply whenever the work meets a decision that needs analysis of alternatives, from a choice between libraries - "should we use library A or B?" - to a change of the project's course.

| Step | What the agent does |
|---|---|
| Naming | Name a decision that needs analysis of alternatives as soon as the work meets it, before the work selects an alternative |
| Circumstances | Name the problem, the adverse trend or the opportunity that requires the decision, and its category where the strategy sets categories |
| Problems and opportunities | You should record, classify and communicate, in time and objectively, the problems, opportunities and the alternative courses of action that can resolve them and predetermine the outcome |
| Other work | Until the decision, go on with the work by the rules of `software-life-cycle` on waiting |
| Stakeholders | Name the stakeholders whose experience and knowledge the decision needs - the owner of the affected part, a domain expert - and involve them |
| Expert evaluation | Obtain from the stakeholders involved the expert evaluation that the analysis and the decision require |
| Strategy of the decision | Select and announce for each decision who decides, how and with what rigor |
| Rigor | You should make the rigor of the analysis proportionate to the decision's significance - its cost, reversibility and risks - where the organization's or project's guidelines do not set it |
| Analysis needed | You should define for each decision the system analysis and the data needed to evaluate its alternatives, by trade studies or engineering analysis where they fit |
| Criteria | Define and justify the desired outcomes and the objective, measurable selection criteria by which each alternative is analysed, with the acceptable values of each, beyond which a value is unsatisfactory, and select or develop the methods of the analysis |
| Desired values and weights | You should give each criterion its desired value and its weight |
| Scope of the criteria | You should cover by the criteria the matters that apply to the decision, such as the cost, the dates, the programmatic constraints, the regulations the request, the requirements or the records state, the technical performance characteristics, the critical quality characteristics and the risks |
| Data | Collect and process the data the decision needs, and analyse their quality with the information management process |
| Alternatives | Identify, classify and define the alternatives and the trade space and the constraints of the decision |
| Other alternatives | Consider alternatives, more than the first one found, or name with its reason that no other alternative is real |
| Screening | Where the alternatives are too many to analyse each in detail, you should screen them qualitatively, such as by the impact of risks, the cost, the dates and the regulations the request, the requirements or the records state, down to a number that can be analysed in detail |
| Evaluation | Evaluate, under the strategy of the decision, each alternative against the criteria and the balance of consequences of the alternative actions, so as to optimize or improve the situation the decision is made for |
| Risks forecast | Forecast the risks of each alternative |
| Process as a system | Analyse how each alternative and the work it takes act on the parts, the people and the work around what is decided, and record it with the evaluation |
| System analysis | Pass the system analysis of the alternatives to the system analysis process, at the rigor of the decision, as an analysis question naming the problem, the goals and the fidelity required |
| Its content | You should include in the analysis question, where the decision needs them, the quantification of the criteria for each trade-off - new project parameters, characteristics of the architecture -, the detailed evaluation of a parameter against a criterion, and the analysis of the sensitivity of each alternative over the range of the critical parameters |
| Feasibility | You should establish the feasibility of the alternatives from the results of the system analysis |
| Estimates | Present a criterion value no check has established as an estimate or an assumption with its basis, never as a fact |
| Comparison | You should compare the alternatives against the criteria quantitatively, through a selection model such as a weighted sum |
| Optimization | Where the decision is formalized as an optimization problem, solve that problem for the alternatives |
| Recommendation | Determine the preferred alternative by the criteria and recommend it, in real time where the work needs the decision so |
| Benefit | You should recommend an alternative that optimizes or improves the situation the decision is made for |
| Presentation | Present a decision not your own to the decision maker with the alternatives, criteria, evaluation of each, the recommended one with its grounds, and the assumptions the evaluation rests on |
| Record | Record each decision of this process - a selection among the alternatives it analysed, or the alternative an explicit request names - in a decision record with who decided, the criteria, the alternatives considered and their evaluation, the rationale and assumptions; a request only naming work is no such decision |
| Communication | Communicate the decision record to the stakeholders |
| Return | Pass the decision to the process whose decision it is |
| Others' outputs | Where a decision changes an accepted output of another process, such as the project plan, pass a change request to that process, which decides it |
| Tracking | Track and evaluate each decision once it is implemented, and report whether the problem is resolved, the adverse trend corrected or the opportunity used |
| Result not achieved | Name a result the work shows a decision has not achieved, together with that decision |
| Keeping | Keep the records of the problems and opportunities - their circumstances and how each was resolved - where the agreements or the organization's procedures place them, otherwise in the decision record, for audit and learning |
