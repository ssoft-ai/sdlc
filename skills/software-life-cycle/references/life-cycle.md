# Stages, decision gates and the life cycle model

The life cycle of software runs through stages. Each stage has a purpose and outputs, and the
life cycle processes are drawn on within it to reach them. Stages overlap: software in use and
under support can at the same time have a change of it in Development. A decision gate opens
and closes the work of a stage.

A piece of work produces or changes an output of the project; it belongs to the stage whose
purpose it serves, whatever stage the software as a whole stands in: a change decided for
software in Support serves the purpose of Development. The stages concern the project's work,
not the exchange between the user and the agent around it: a question answered, or an analysis
the user does not ask to keep, is no work on an output of the project.

## Stages

The default life cycle model:

| Stage | Purpose | Processes it draws on most |
|---|---|---|
| Concept | the need for new software or for a change to existing software is understood, concepts are explored and a feasible one is chosen | business or mission analysis, stakeholder needs and requirements definition, system/software requirements definition, system analysis, architecture definition |
| Development | the software is specified, designed, built and shown to meet its requirements, and can be released, operated, supported and retired | system/software requirements definition, architecture definition, design definition, system analysis, implementation, integration, verification, validation |
| Production | the release is built from the approved configuration, tested, packaged, delivered for distribution or to the acquirer, and its acceptance recorded, with the enabling systems it needs produced | implementation, integration, verification, transition |
| Utilization | the software is put into use and operated to deliver its services to its users in the intended environments | transition, operation, validation |
| Support | the software is kept able to serve, and its users supported, until support ends | maintenance, operation |
| Retirement | the software and the operational and support services related to it are withdrawn, and the enabling systems of the withdrawal operated and supported | disposal |

The outputs of each stage, and those common to every stage, stand in `references/stages.md`: read it as `SKILL.md` states.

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

You should choose the processes a stage draws on and their priority, and the rigour of each, by the size,
the risks, the costs and benefits and the needs of the work, so that their outcomes meet the
exit criteria of the stage and the entry criteria of the stages that follow it.

## Across the stages

Take the entry and exit criteria of a stage from the project's life cycle model.
Under the default one, take the exit criteria from the purpose and the outputs of the
stage and from the criteria Concept set for it, and the entry criteria from the criteria Concept
set for it, the decision that opens the stage and the outputs of the earlier stages. For a change
of existing software, the outputs that complete its Development are those the change creates or
alters.

Where new software, not a change of existing software, enters Development without the work of
Concept - such as software assembled from existing components -, name the risks
the work of Concept would have analysed, and analyse them at the rigour the size of the
work calls for.

Before the work of a stage starts, identify the enabling systems the stage needs -
the environments, tools and services to build, test, release, operate, support and withdraw the
software - and name each it lacks; you should have the requirements of those not yet in place set
in Concept, or later where time still allows before their use.

At every stage you should take into account the needs of the other stages and coordinate
with those responsible for them - those who release, operate, support or withdraw the software
included, where a decision bears on them.
In Concept and Development you should take into account the constraints of the enabling systems already in place.

You should have the questions on requirements, risks or opportunities that the work raises
resolved before you complete that work.

## The project's life cycle model

Where the project describes its own life cycle model, follow that life cycle
model rather than the default one. Do not treat a project's life cycle model as
incomplete because it covers only the part of the life cycle the project carries out. A life
cycle model the project names only by its type - waterfall, iterative, agile - without its
stages, their purposes and outputs and their decision gates, treat as none
described.

Where the project describes none, work by the default one without proposing it, unless the user asks how a project others work on or rely on is to be run.
Where the user asks for that, propose the life cycle model the organization sets for its projects,
where the project's rules record one, and otherwise the default life cycle model; where the
project describes stages without their decision gates, propose the decision gates of
that life cycle model. Propose either as the one you would follow - with the
decisions it reserves, such as putting a release into use, and the places where the outputs and
records of the work are kept - and ask the user to accept it. Where the user declines, do the requested work under the default life cycle model and do not propose it
again unless the user asks.

In proposing a life cycle model, fit it to what bears on the order of the project's work, such as its scope, its size, its complexity, how firm its requirements are, which capabilities are needed at which time, and the resources at hand.
Name in it how the software passes through the stages, such as once, in increments, or repeatedly as the requirements become known.

In proposing a life cycle model, you should drop, merge or add the stages the project needs.
Name each such change to the user.
Give each stage its entry and exit criteria, the outputs
that mark it complete, the decision gates that separate it from the others, and its relation to
them: in sequence, in parallel, or merged in whole or in part. You may set decision gates
within a stage, not only at its end, where they reduce a risk, and may pass the risks of the
life cycle model itself to risk management. Where a quality is critical to the software's
success - availability, maintainability, reliability, safety, human factors, usability -, you should give each stage an exit criterion on the planning, analysis or verification of that
quality.

The life cycle model the user accepts is the project's life cycle model from then on: record that choice as a decision. You should record with it, in the project's plans,
the processes each stage draws on, the reasons for the choice, and how those processes produce
the outputs of each stage.

Where a part of the software follows a life cycle model of its own, follow that
life cycle model in the work on that part; where the system the software belongs to follows one,
follow the project's life cycle model within it. In either case you should align
the stages of the two.

Where the project's life cycle model requires a decision or a step a request of the user does not carry, name it to the user, wait for it, and carry out what does not depend on it.

Where a rule has the agent follow the organization's policy and procedures, find
them in the project's rules on how work is done, wherever they are recorded, such as a contributor
guide, agent instructions or process descriptions.

## Decision gates

You should present the output of the requested work for a decision; asked to compare options for a feature, do not go
on to develop one of them.

When the output of the work is ready for a decision gate, present the output,
and the decisions and assumptions it rests on, for evaluation in the review the project holds,
where it holds one; where it holds none, present them to the user for
evaluation. With the output that completes a stage, also name the options of the
gate, each exit criterion of the stage and each entry criterion of the stage or stages it would
go on to that is not met or is to be met after the decision, state that the others are met, and
name the external events bearing on the decision. At any other gate you should name the
options of the gate.

Before the decision at the gate of Concept after the feasibility study, state
whether the concept is feasible, whether it answers the needs, threats or opportunities found,
whether it is mature enough to warrant Development, and, where the work answers a request for
proposal, whether the proposal rests on the first results of the feasibility study.

You may leave a request unrecorded, or a reply that does no more than accept the output of requested work or name the next work; record a choice among the options presented with the output that completes a stage even where the choice also opens the next work.
