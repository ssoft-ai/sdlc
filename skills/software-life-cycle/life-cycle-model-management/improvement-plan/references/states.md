# States of the plan

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Revise
    Draft --> Dropped: Drop
    InForce --> Completed: Complete
    InForce --> Stopped: Stop
    Dropped --> [*]
    Completed --> [*]
    Stopped --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed, and changes nothing yet |
| In force | is being carried out |
| Dropped | was given up before it came into force, and is kept with the reason |
| Completed | has been carried out, and what it brought is known |
| Stopped | was given up on the way, and is kept with the reason |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | an improvement is asked for, or the user agrees to plan what a review or an assessment calls for | a draft holding the elements known |
| Put in force | the party that sets the project rules, and whoever provides the means; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision | the decision recorded, the value from before the change recorded, and those concerned informed |
| Revise | the party that sets the project rules; the agent, who records the decision | the plan has to change, such as after a point of review, after a trial or on request | the change recorded with its reason, the earlier text retrievable, and those concerned informed |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Complete | the agent | the work is done and the signs under How we tell have been measured | the results reported, each improvement kept, corrected or taken back, and the rules in line with that |
| Stop | the agent, on the decision that stops it | the way back is taken, or the means are gone | the reason recorded, and the rules in line with how the work goes from now on |
