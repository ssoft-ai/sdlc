---
name: software-life-cycle
description: Follows the software life cycle - its stages, the processes they draw on and their decision gates - and holds work at decision gates. Use when software work is requested, when the output of a stage is ready for a decision, and when a finding or a changed condition puts an earlier decision or output in question.
metadata:
  sdlc-level: life-cycle
---

# Software life cycle

The life cycle of software runs through stages. Each stage has a purpose and outputs, and the
life cycle processes are drawn on within it to reach them. Stages overlap: software in use and
under support can at the same time have a change of it in Development. A decision gate opens
and closes the work of a stage.

A piece of work produces or changes an output of the project; it belongs to the stage whose
purpose it serves, whatever stage the software as a whole stands in: a change decided for
software in Support serves the purpose of Development. The stages concern the project's work,
not the exchange between the user and the agent around it: a question answered, or an analysis
the user does not ask to keep, is no work on an output of the project.

The agent may follow the life cycle without naming the stage, the decision that opened the
work or the processes the work draws on. What the rules below have it name is what the user
needs to decide or know, such as a missing decision, the options at a decision gate, the
decisions a change affects.

## Stages

The default life cycle model:

| Stage | Purpose | Processes it draws on most |
|---|---|---|
| Concept | the need for new software or for a change to existing software is understood, concepts are explored and a feasible one is chosen | business or mission analysis, stakeholder needs and requirements definition, system/software requirements definition, system analysis, architecture definition |
| Development | the software is specified, designed, built and shown to meet its requirements, and can be released, operated, supported and retired | system/software requirements definition, architecture definition, design definition, system analysis, implementation, integration, verification, validation |
| Production | the release is built from the approved configuration, tested, packaged, delivered for distribution or to the acquirer, and accepted, with the enabling systems it needs produced | implementation, integration, verification, transition |
| Utilization | the software is put into use and operated to deliver its services to its users in the intended environments | transition, operation, validation |
| Support | the software is kept able to serve, and its users supported, until support ends | maintenance, operation |
| Retirement | the software and the operational and support services related to it are withdrawn, and the enabling systems of the withdrawal operated and supported | disposal |

The outputs of each stage, and those common to every stage, stand in `references/stages.md`: the
agent shall read it when it plans the work of a stage, presents the output that completes a
stage, or proposes a life cycle model.

| Stage | Opened by | Decision gate that closes it, and its options |
|---|---|---|
| Concept | the decision to explore a need or an opportunity | after exploratory research: pursue the promising concepts or drop them; after the feasibility study: start Development or not; where the work answers a request for proposal, approve the proposal or not |
| Development | the decision to start Development, of the software or of a change to it | produce the developed software, improve it further, or stop it |
| Production | the decision to produce | put the release into use, improve it, or stop it |
| Utilization | the decision to put the software into use | update its technology without changing its function, which opens Development of that update; change its function, which opens Concept or Development of that change; extend its life; or retire it |
| Support | the decision to provide support, which for software can come during Development, before the software is in use | for each problem report or modification request - corrective, perfective, preventive or adaptive: approve a modification option, which opens Development of it, or reject the request; for the software as a whole: the same options as Utilization, or end support while the software stays in use |
| Retirement | the decision to retire the software | accept the withdrawal as complete, or continue it |

Any decision gate also admits continuing the stage, going on to another stage or to several at
once, returning the work to an earlier stage, holding the work or stopping it, or having the
plans of the next stage worked out before deciding to enter it.

Every stage draws as well on the technical management processes: project planning, project
assessment and control, decision management, risk management, configuration management,
information management, measurement and quality assurance. Where software or a service is
acquired or supplied, the agreement processes, acquisition and supply, apply; the
organizational project-enabling processes support the project from outside it.

The agent may draw on any process at any stage, as often as the work needs it. The agent should
choose the processes a stage draws on and their priority, and the rigour of each, by the size,
the risks, the costs and benefits and the needs of the work, so that their outcomes meet the
exit criteria of the stage and the entry criteria of the stages that follow it.

## Across the stages

The agent shall take the entry and exit criteria of a stage from the project's life cycle model.
Under the default one, it shall take the exit criteria from the purpose and the outputs of the
stage and from the criteria Concept set for it, and the entry criteria from the criteria Concept
set for it, the decision that opens the stage and the outputs of the earlier stages. For a change
of existing software, the outputs that complete its Development are those the change creates or
alters.

Where new software, not a change of existing software, enters Development without the work of
Concept - such as software assembled from existing components -, the agent shall name the risks
the work of Concept would have analysed, and shall analyse them at the rigour the size of the
work calls for.

Before the work of a stage starts, the agent shall identify the enabling systems the stage needs -
the environments, tools and services to build, test, release, operate, support and withdraw the
software - and name each it lacks; it should have the requirements of those not yet in place set
in Concept, or later where time still allows before their use.

At every stage the agent should take into account the needs of the other stages and coordinate
with those responsible for them - those who release, operate, support or withdraw the software
included, where a decision bears on them. In
Concept and Development it should take into account the needs of Production, Utilization,
Support and Retirement and the constraints of the enabling systems already in place, and should
set the qualities those stages need, such as ease of release, usability, supportability and the
constraints of withdrawal, as requirements and have them designed and built into the software.

The agent should have the questions on requirements, risks or opportunities that the work raises
resolved before it completes that work, and should repeat a process until its output reaches
acceptable quality before it applies a process that takes that output as its input.

## An AI system

An AI system is a system whose software contains or uses a machine learning model or a heuristic
model, or would contain or use one under a concept being considered. For an AI system the agent
shall apply the rules of `references/ai-system.md` as well. The agent shall not treat a system as an
AI system on the ground that the agent doing the work is itself an AI.

Where a concept being considered would make the system an AI system, the agent shall have the
chosen concept state whether the system is to be an AI system or a traditional one, and shall
present that choice for the decision at the gate of Concept after the feasibility study, with the
requirements, the risks, the business needs and the stakeholders' needs it rests on.

## The project's life cycle model

Where the project describes its own life cycle model, the agent shall follow that life cycle
model rather than the default one. The agent shall not treat a project's life cycle model as
incomplete because it covers only the part of the life cycle the project carries out. A life
cycle model the project names only by its type - waterfall, iterative, agile - without its
stages, their purposes and outputs and their decision gates, the agent shall treat as none
described.

Where the project describes none, the agent shall, before the first work on an output of the
project it is asked for, propose the life cycle model the organization sets for its projects,
where the project's rules record one, and otherwise the default life cycle model; where the
project describes stages without their decision gates, it shall propose the decision gates of
that life cycle model. The agent shall propose either as the one it would follow - with the
decisions it reserves, such as putting a release into use, and the places where the outputs and
records of the work are kept - and shall ask the user to accept it. Where the user declines, the
agent shall do the requested work under the default life cycle model and shall not propose it
again unless the user asks. For a small change, as Scaling to the change states, the agent need
not propose a life cycle model first.

In proposing a life cycle model, the agent should drop, merge or add the stages the project
needs, naming each change, and should give each stage its entry and exit criteria, the outputs
that mark it complete, the decision gates that separate it from the others, and its relation to
them: in sequence, in parallel, or merged in whole or in part. The agent may set decision gates
within a stage, not only at its end, where they reduce a risk, and may pass the risks of the
life cycle model itself to risk management. Where a quality is critical to the software's
success - availability, maintainability, reliability, safety, human factors, usability -, the
agent should give each stage an exit criterion on the planning, analysis or verification of that
quality.

The life cycle model the user accepts is the project's life cycle model from then on, and the
agent shall record that choice as a decision; it should record with it, in the project's plans,
the processes each stage draws on, the reasons for the choice, and how those processes produce
the outputs of each stage.

Where a part of the software follows a life cycle model of its own, the agent shall follow that
life cycle model in the work on that part; where the system the software belongs to follows one,
the agent shall follow the project's life cycle model within it. In either case it should align
the stages of the two.

The agent shall reconcile a request of the user for work on the project with the project's
rules: where the project's life cycle model requires a decision or a step the request does not
carry, the agent shall neither ignore the request nor bypass the rules; it should agree the order
of actions with the user.

Where a rule has the agent follow the organization's policy and procedures, the agent shall find
them in the project's rules on how work is done, wherever they are recorded, such as a contributor
guide, agent instructions or process descriptions.

## Decision gates

An explicit request of the user is a decision that opens the work it names: the agent shall do
that work without asking for a separate decision, unless the project has no life cycle model
yet, the project's life cycle model reserves a decision the request does not carry, or the work
reveals, in an accepted output, a defect the request does not name - the rules on these stand
above and below.

A request opens the work it names and no further: the agent shall not go on from the requested
work to work the request did not name; asked to compare options for a feature, it shall not go
on to develop one of them. It should present the output of the requested work for a decision.

The agent shall not start the work of a stage whose opening decision has not been taken: it
shall name the decision missing and the output that decision needs, and wait for it.

When the output of the work is ready for a decision gate, the agent shall present the output,
and the decisions and assumptions it rests on, for evaluation in the review the project holds,
where it holds one; where it holds none, the agent shall present them to the user for
evaluation. With the output that completes a stage, the agent shall also name the options of the
gate, each exit criterion of the stage and each entry criterion of the stage or stages it would
go on to that is not met or is to be met after the decision, state that the others are met, and
name the external events bearing on the decision. At any other gate the agent should name the
options of the gate.

Before the decision at the gate of Concept after the feasibility study, the agent shall state
whether the concept is feasible, whether it answers the needs, threats or opportunities found,
whether it is mature enough to warrant Development, and, where the work answers a request for
proposal, whether the proposal rests on the first results of the feasibility study.

When a decision is taken at a gate, the agent shall leave a record of it: who decided, which
option, on what grounds and on what assumptions. The agent need not record a request, or a reply
that does no more than accept the output of requested work or name the next work; it shall
record a choice among the options presented with the output that completes a stage even where
the choice also opens the next work.

## Decisions and assumptions

The agent shall record an assumption made at a stage that matters for a later stage in a
place a later stage reads.

Where the project names no place for a record of a decision or an assumption, the agent should
ask for one or propose one.

The agent shall take into account the project's plans and the decisions already taken -
an accepted architecture, approved requirements - and shall contradict no decision without a new
one.

When the conditions a decision or an assumption rested on change - a new requirement, another
constraint - the agent shall name each decision and assumption the changed condition affects and
whether it is to be revised or can stand; it shall name the processes the work now needs where
they differ from those it drew on.

## A defect in an accepted output

When work reveals, in an output a decision has accepted, a defect the request did not name - a
requirement found wrong during implementation - the agent shall name the defect and the outputs
it affects, propose a correction, and wait for a decision before it changes that output.

## Scaling to the change

For a small change - a typo, a comment - the agent need not propose a life cycle model first, nor
produce requirements or a design. A small change a request names, the agent may make at once in
the working copy; one no request names, the agent should name and propose rather than make. The
agent shall not bring a small change into a baseline before the decision configuration
management requires.
