# States of the specification

## States

The state is that of the latest version; a baselined version stays in force until the next baseline or its retirement.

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

| State | The latest version of the specification |
|---|---|
| Draft | is being formed or revised; its new and changed requirements are not yet evaluated |
| Evaluated | has its requirements analysed and evaluated, with no problem left open |
| Agreed | is agreed by the stakeholders concerned and has passed the reviews it requires |
| Baselined | is what the parts of the system are designed, built and checked to |
| Retired | is no longer in force, and is kept with its baselines as a record |

## Transitions

Move the specification between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the requirements of a system are to be defined and the project keeps no specification for it | the specification in the place the project keeps the requirements, with its identification and the requirements known |
| Evaluate | the agent | the requirements known are recorded in the form of `SKILL.md` | the results of the steps Analysis and Evaluation of `requirements-definition` recorded, no problem left open, and the checks of `SKILL.md` passed |
| Agree | the stakeholders concerned; the agent, who presents the specification and records the answer | the specification is evaluated | the agreement recorded, with the minutes of the reviews the project requires |
| Rework | the agent | a problem is found in a version not yet baselined, or something it rests on changes | the problem recorded, and the requirements it concerns open to change |
| Baseline | the agent, through the configuration management process | the specification is agreed | the baseline identified with its version, and those who work to it informed |
| Revise | the agent | a change of a requirement or a new requirement is approved | the change recorded in the configuration record, and a new version in Draft |
| Retire | the agent, on the decision that retires the specification | the system is retired, its work is stopped, or another specification takes over the requirements | the specification marked no longer in force and kept with its baselines |
