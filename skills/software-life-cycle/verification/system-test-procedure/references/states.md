# States of the procedure

## States

The states below belong to a version of the procedure.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Checked: Check
    Checked --> Draft: Rework
    Checked --> InForce: Put in force
    InForce --> Replaced: Replace
    InForce --> Retired: Retire
    Draft --> Dropped: Drop
    Checked --> Dropped: Drop
    Dropped --> [*]
    Replaced --> [*]
    Retired --> [*]
    InForce: In force
```

| State | The version of the procedure |
|---|---|
| Draft | is being written or changed; it can be tried out, and no result by it counts |
| Checked | has passed the checks of `SKILL.md`, with a trial of the steps that were in doubt |
| In force | is the one the system is tested by |
| Replaced | gave way to a later version, and is kept as long as results rest on it |
| Retired | is not used any more, with nothing in its place, and is kept as long as results rest on it |
| Dropped | was given up before it came into force, with the reason |

## Transitions

Move a version of the procedure between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a test of the system is asked for that no procedure covers, or a requirement of the system comes in that calls for one | a draft holding the elements known, with the requirements it has to cover |
| Check | the agent; someone who did not write it, where the plan asks for it | the draft holds each part of the form it needs | the checks of `SKILL.md` passed, and what a trial showed corrected |
| Rework | the agent | something in a version not yet in force is found wrong or changes, such as a requirement or a device | the change named, and the parts it concerns open again |
| Put in force | the party that relies on the result; the agent, who records it | the version is checked and presented, and the requirements it tests are agreed | the agreement with its date, and the version with those who run the test |
| Revise | the agent | a requirement, the system or the place changes, or a run showed that a step cannot be carried out or a fault passed unseen | a new draft from the version in force, with the change named; the version in force holds until the new one takes its place |
| Replace | the agent | a later version is put in force | the earlier version marked, and it settled which results by it still count |
| Retire | the party that relies on the result; the agent, who records it | the system or the requirement is gone, or another test shows the same | the reason recorded, and those who run the test told |
| Drop | the party that asked for the test; the agent, who records it | the test is not needed after all | the reason recorded |
