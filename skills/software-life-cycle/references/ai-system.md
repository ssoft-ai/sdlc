# An AI system

These rules add to `SKILL.md` for an AI system, as `SKILL.md` defines one. For an element of an AI
system that is traditional software or a traditional information system, the agent may do the work
without them.

| Term | Meaning |
|---|---|
| model | a machine learning model or a heuristic model of the system |
| machine learning model | a model trained from data |
| heuristic model | a model designed from human knowledge: procedural, by explicit computation, declarative, by rules or probabilities, or a combination of them |
| knowledge acquisition | locating, collecting and refining knowledge, and converting it into a form a knowledge-based system can process further |
| data drift | operational data departing from the data the model was trained on |
| concept drift | a change bearing on the outcome the model is meant to give |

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

Where the agent follows or proposes the default life cycle model for an AI system, it shall place
the stages of the AI system as the table maps them and draw on the processes the table adds. The
agent may draw on a process the table adds at any other stage where its work is needed.

The agent shall not verify a capability of the system before it is implemented, nor deploy it
before it is verified. The stages do not fully separate the work between organizations either.

Where the agent follows or proposes a life cycle model for an AI system in use, it should provide
for the system's re-evaluation, drawing on quality assurance, stakeholder needs and requirements
definition and validation, and leading to the decision gate of Utilization or of Support, whose
options include a return to Concept.

Retraining or updating a model in use is a change of the software: the agent shall not start it
before the decision that opens its Development. The agent need not wait for a new decision for
retraining that the decision putting the model into use already set, together with the criterion
for replacing the model, nor for learning that is part of the system's design, which is operation
watched by continuous validation.

Where the domain of the system has a life cycle of its own, such as that of a medical device, the
agent shall apply these rules together with that life cycle.

The agent may propose entry and exit criteria for the stages of the project's life cycle model for
an AI system, taken from the system's specific requirements.

Where the project leaves a process, an activity or a task out of its life cycle of an AI system as
not relevant to the system, the agent shall name it with the reason and shall record the reason.

The agent should treat development and operations as integrated from design and development to
re-evaluation, and should place the work of every stage under the organization's governance.

## Work on a model

| Work | Machine learning model | Heuristic model |
|---|---|---|
| the requirements of the model | system/software requirements definition | system/software requirements definition |
| the data or the knowledge it is built from | AI data engineering: collecting, updating and preparing the data | knowledge acquisition |
| building it | implementation, maintenance: training, retraining and tuning | implementation, maintenance: creating and updating it |
| testing it before deployment | verification | verification |
| deploying it | transition | transition |
| testing it after deployment | continuous validation | continuous validation |

The agent should carry out the work on a model in the process the table gives it.

For a machine learning model the agent should draw on knowledge acquisition, to understand the
context the model is used in and to select and prepare the data for training and testing. For a
heuristic model it should draw on data, for testing the model and for the analysis that yields
knowledge; the knowledge acquired is encoded in a heuristic model and determines its correctness, so
the agent should give knowledge acquisition particular attention, usually with a knowledge engineer
taking part.

The agent should see that the data for training, testing, verification and validation of a machine
learning model are sufficient and representative, and should give the data, their quality among
others, particular attention: the behaviour of the model is learnt from them, not programmed.

Before a trained or retrained model is verified, the agent shall set the criteria it has to meet,
and shall not deploy the model before it meets them. The agent should repeat training until the
model meets them. The agent should take a retrained model to verification for replacing the model
in use only where it outperforms that model by a criterion set beforehand, such as winning an A/B
test against it.

The agent should provide for continuous validation of the inputs and outputs of an AI system in
use, whether or not the system learns continuously, to detect data drift, concept drift and
technical failures.

## Requirements and stakeholders

The agent should specify the requirements of an AI system iteratively and flexibly - specification,
demonstration prototype, refinement -, with knowledge specifications, behaviour modelling and design
for usability. A gap or an unforeseen situation found in use is a changed condition, as `SKILL.md`
treats one.

When the agent presents to stakeholders the decisions of a system using a machine learning model, or
the test results of a model, it shall state that those decisions are probabilistic and not always
correct, and that tests of a model give no certain guarantee of its correctness.

The behaviour of a model of either kind is emergent: an indirect result of knowledge engineering, or
learnt from data, not explicitly programmed. Stakeholders can find such a system less predictable,
explainable, transparent, robust and understandable than programmed software, which lowers their
trust; the agent should name this to them and pass it to risk management.

At every stage, the agent should give attention to fairness, safety, security, privacy and personal
data, reliability, transparency and explainability, accountability, availability, integrity and
maintainability - the more attention, the likelier the system is to cause harm - and should pass
the risks they raise to risk management.

Where the organization or the users are new to AI, the agent should name the knowledge and skills
the work needs, the users' unfamiliarity that bears on trust and adoption, the risk of
overconfidence and enthusiasm, and the stakeholders' expectations shaped by beliefs that AI will
replace people or show intelligence, and should pass these risks to risk management.

Where another organization owns, manages or provides the life cycle or some of its stages, a
capability the life cycle needs, the data, the models, the code of components or the
infrastructure - local, cloud or hybrid -, the agent should name each of them as acquired, with the
supply chain risks it brings.
