# States of the specification

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Evaluated: Evaluate
    Evaluated --> Agreed: Agree
    Evaluated --> Draft: Rework
    Agreed --> Draft: Rework
    Agreed --> Baselined: Baseline
    Baselined --> Draft: Revise
    Draft --> Retired: Retire
    Evaluated --> Retired: Retire
    Agreed --> Retired: Retire
    Baselined --> Retired: Retire
    Retired --> [*]
```

| State | The version of the specification |
|---|---|
| Draft | is being formed or revised; its new and changed requirements are not yet evaluated |
| Evaluated | has its requirements analysed and evaluated, the results recorded, no problem left open |
| Agreed | is agreed by the stakeholders concerned and has passed the reviews it requires |
| Baselined | is accepted, baselined and communicated; the work using the requirements works to this version |
| Retired | is no longer in force, and is kept with its baselines as a record |

## Transitions

Move the specification between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the decision opening the definition of the requirements of software the project keeps no specification for, an explicit request naming a requirement included; for a software element of a larger system, the architecture description identifying the element and the system requirements allocated to it | the specification in the place the project keeps the requirements, with its identification and the requirements known |
| Evaluate | the agent | the requirements known are recorded in the form of the specification | the results of the steps Analysis and Evaluation of `requirements-definition` recorded, no problem left open, and the checks of `SKILL.md` passed |
| Agree | the stakeholders concerned, the user or the acquirer among them; the reviewers `requirements-definition` names for the technical and the management review, where it requires these reviews; the agent, who presents the specification for agreement and records the answer | the specification is evaluated and fed back to the stakeholders concerned | the record of the agreement and the review minutes of the reviews passed |
| Rework | the agent | a problem is found in a version not yet baselined, or a work product it takes its requirements from or traces to changes | the problem recorded, and the requirements it concerns open to change |
| Baseline | the agent, through the configuration management process | the specification is agreed | the baseline identified with its version, and the record of its communication to the parties who work to it |
| Revise | the agent | a change of a requirement or a new requirement is approved, whatever raised it | the change recorded in the configuration record, and a new version in Draft holding the change; the baselined version stays in force until the next baseline |
| Retire | the agent, on the decision that retires the specification | the software it covers is retired, the work it serves is stopped at a decision gate, or another specification takes over its requirements | the specification marked no longer in force, kept with its baselines where the project keeps its records |
