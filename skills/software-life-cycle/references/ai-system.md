# An AI system

These rules add to `SKILL.md` for an AI system.
Do not treat a system as an AI system on the ground that the agent doing the work is itself an AI. For an element of an AI
system that is traditional software or a traditional information system, you may do the work
without them.

| Term | Meaning |
|---|---|
| model | a machine learning model or a heuristic model of the system |
| machine learning model | a model trained from data |
| heuristic model | a model designed from human knowledge: procedural, by explicit computation, declarative, by rules or probabilities, or a combination of them |
| knowledge acquisition | locating, collecting and refining knowledge, and converting it into a form a knowledge-based system can process further |
| data drift | operational data departing from the data the model was trained on |
| concept drift | a change bearing on the outcome the model is meant to give |

## The choice of an AI system

Where a concept being considered would make the system an AI system, have the
chosen concept state whether the system is to be an AI system or a traditional one, and present that choice for the decision at the gate of Concept after the feasibility study, with the
requirements, the risks, the business needs and the stakeholders' needs it rests on.

## Stages

| Stage of an AI system | Stage of the default life cycle model | Processes added to the default stage |
|---|---|---|
| inception | Concept | - |
| design and development | Development | knowledge acquisition, AI data engineering |
| verification and validation | Development | - |
| deployment | Production, for the release made ready; Utilization, for putting it into use through transition | - |
| operation and monitoring | Utilization, Support | - |
| continuous validation | Utilization, Support | continuous validation |
| re-evaluation | Utilization, Support | stakeholder needs and requirements definition; validation, for Support |
| retirement | Retirement | - |

Where you follow or propose the default life cycle model for an AI system, place
the stages of the AI system as the table maps them and draw on the processes the table adds. You may draw on a process the table adds at any other stage where its work is needed.

Do not verify a capability of the system before it is implemented, nor deploy it
before it is verified. The stages do not fully separate the work between organizations either.

Where you follow or propose a life cycle model for an AI system in use, you should provide
for the system's re-evaluation, drawing on quality assurance, stakeholder needs and requirements
definition and validation, and leading to the decision gate of Utilization or of Support, whose
options include a return to Concept.

Retraining or updating a model in use is a change of the software: do not start it
before the decision that opens its Development. You may proceed without a new decision for
retraining that the decision putting the model into use already set, together with the criterion
for replacing the model, nor for learning that is part of the system's design, which is continuous
learning in the maintenance process, watched by continuous validation.

Where the domain of the system has a life cycle of its own, such as that of a medical device, apply these rules together with that life cycle.

You may propose entry and exit criteria for the stages of the project's life cycle model for
an AI system, taken from the system's specific requirements.

Where the project leaves a process, an activity or a task out of its life cycle of an AI system as
not relevant to the system, name it with the reason and record the reason.

You should treat development and operations as integrated from design and development to
re-evaluation, and you should place the work of every stage under the organization's governance.

## Work on a model

| Work | Machine learning model | Heuristic model |
|---|---|---|
| the requirements of the model | system/software requirements definition | system/software requirements definition |
| the data or the knowledge it is built from | AI data engineering: collecting, updating and preparing the data | knowledge acquisition |
| building it | implementation, maintenance: training, retraining and tuning | implementation, maintenance: creating and updating it |
| testing it before deployment | verification | verification |
| deploying it | transition | transition |
| testing it after deployment | continuous validation | continuous validation |

You should carry out the work on a model in the process the table gives it.

For a machine learning model you should draw on knowledge acquisition, to understand the
context the model is used in and to select and prepare the data for training and testing. For a
heuristic model you should draw on data, for testing the model and for the analysis that yields
knowledge; the knowledge acquired is encoded in a heuristic model and determines its correctness, so
you should give knowledge acquisition particular attention, usually with a knowledge engineer
taking part.

See that the data for training, testing, verification and validation of a machine learning model
are sufficient and representative. You should give the data, their quality among others,
particular attention: the behaviour of the model is learnt from them, not programmed.

Before a trained or retrained model is verified, set the criteria it has to meet,
and do not deploy the model before it meets them. You should repeat training until the
model meets them. You should take a retrained model to verification for replacing the model
in use only where it outperforms that model by a criterion set beforehand, such as winning an A/B
test against it.

You should provide for continuous validation of the inputs and outputs of an AI system in
use, whether or not the system learns continuously, to detect data drift, concept drift and
technical failures.

## Requirements and stakeholders

You should specify the requirements of an AI system iteratively and flexibly - specification,
demonstration prototype, refinement -, with knowledge specifications, behaviour modelling and design
for usability. A gap or an unforeseen situation found in use is a changed condition, as
"What waits for a decision" of `SKILL.md` treats one.

When you present to stakeholders the decisions of a system using a machine learning model, or
the test results of a model, state that those decisions are probabilistic and not always
correct, and that tests of a model give no certain guarantee of its correctness.

The behaviour of a model of either kind is emergent: an indirect result of knowledge engineering, or
learnt from data, not explicitly programmed. Stakeholders can find such a system less predictable,
explainable, transparent, robust and understandable than programmed software, which lowers their
trust; you should name this to them and pass it to risk management.

At every stage, you should give attention to the qualities that make an AI system trustworthy, such
as fairness, safety, security, privacy and personal data, reliability, transparency and
explainability, accountability, availability, integrity and
maintainability - the more attention, the likelier the system is to cause harm - and you should pass
the risks they raise to risk management.

Where the organization or the users are new to AI, you should name the knowledge and skills
the work needs, the users' unfamiliarity that bears on trust and adoption, the risk of
overconfidence and enthusiasm, and the stakeholders' expectations shaped by beliefs that AI will
replace people or show intelligence, and you should pass these risks to risk management.

Where another organization owns, manages or provides the life cycle or some of its stages, a
capability the life cycle needs, the data, the models, the code of components or the
infrastructure - local, cloud or hybrid -, you should name each of them as acquired, with the
supply chain risks it brings.
