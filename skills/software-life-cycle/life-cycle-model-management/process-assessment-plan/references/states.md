# States of the plan

## States

A procedure for every assessment is not completed by any of them; it stays in force until it ends or another takes its place.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Agree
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
| Draft | is being formed, and no evidence is collected by it but to try it |
| In force | is agreed, and the assessment goes by it |
| Dropped | was given up before it was agreed, and is kept with the reason |
| Completed | has led to the report, and is kept with it, so that the assessment can be repeated |
| Stopped | was given up on the way, or as a procedure is no longer used, and is kept with the reason |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | an assessment is asked for, or the procedure says that it is due | a draft holding the elements known, the goals first |
| Agree | the sponsor and those assessed; the agent, who records the agreement | the draft passes the checks of `SKILL.md` and is presented to both | the agreement of both recorded, the time of those who take part given, and each of them told what is expected of them and what becomes of it |
| Revise | the sponsor and those assessed whom the change concerns; the agent, who records it | the assessment cannot go as planned, or something else is to be found out | the change recorded with its reason, and those told whose part or whose results it touches |
| Drop | the sponsor; the agent, who records it | nothing would be decided by the result, or no agreement is reached | the reason recorded, and those told who were asked to take part |
| Complete | the agent | the report is issued | what went otherwise than planned noted for the next assessment, and the evidence kept or deleted as agreed |
| Stop | the sponsor; the agent, who records it | the evidence cannot be obtained, an agreement is withdrawn, the answer is no longer needed, or a procedure is replaced or given up | the reason recorded, those who took part told, and settled with them what becomes of what was collected |
