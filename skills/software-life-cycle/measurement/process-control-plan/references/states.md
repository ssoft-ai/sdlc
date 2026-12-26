# States of the plan

## States

Where the plan covers several values, each of them goes through the states by itself.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> OnTrial: Set the first limits
    OnTrial --> OnTrial: Respond
    OnTrial --> OnTrial: Reset
    OnTrial --> InForce: Confirm
    InForce --> InForce: Respond
    InForce --> OnTrial: Reset
    Draft --> Dropped: Drop
    OnTrial --> Ended: End
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    OnTrial: On trial
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed, and has no limits yet |
| On trial | has limits from few values or from a process not yet known to be stable; a signal is looked into, but no promise is made by them |
| In force | has limits of a stable process, and can be used for planning and promises |
| Dropped | was given up before it had limits, and is kept with the reason |
| Ended | is no longer watched, and is kept with its values |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | it is to be told whether a process is stable, or a value is to be forecast | a draft holding what is known for each part of the form, the goal and the reason for this process first |
| Set the first limits | whoever answers for the process; the agent, who works them out and records the decision | the draft passes the checks of `SKILL.md`, and there are values enough for a trial | the first limits recorded as on trial, and those who carry the process out told what is watched and what is not judged by it |
| Respond | whoever the plan names for a signal; the agent, who records it | a value gives a signal | the cause recorded, or that none was found; removed where it does harm and can come again, or kept where it does good; and the values after it looked at |
| Confirm | whoever answers for the process; the agent, who records the decision | there are values enough, and each signal among them has been looked into | the limits worked out without the values whose cause is known and removed, recorded with their date, and the readers told |
| Reset | the agent, on the decision of whoever answers for the process | the process was changed, or the values show that it runs otherwise for good | new limits on trial from the values since the change, the former ones kept, and those told who plan by them |
| Drop | the agent, on the decision that drops it | the values are too few, or nobody would act by them | the reason recorded |
| End | the agent, on the decision that ends it | the process is given up, or nobody acts by the chart any more | the chart taken down, the reason recorded, and those told who plan by it |
