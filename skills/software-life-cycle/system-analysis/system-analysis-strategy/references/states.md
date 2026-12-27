# States of the strategy

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Add a question
    InForce --> InForce: Revise
    Draft --> Dropped: Drop
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The strategy |
|---|---|
| Draft | is being formed or waits for the decision; an analysis that cannot wait may follow it, and says so in its report |
| In force | is what analyses are chosen, planned and carried out by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | is no longer needed, and is kept with the reports made by it |

## Transitions

Move a strategy between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | it is asked for, a stage with open questions is planned, or an analysis is asked for that no strategy covers | a draft holding the questions with their decisions first |
| Put in force | the party that decides on the plans of the project; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision, with the time and the money it takes | the decision recorded with its date, those who measure or provide something told, and the dates taken into the plan |
| Add a question | the agent, with the agreement of whoever decides on the question | a decision comes up that hangs on something nobody knows, or a result raises a further question | the question entered with its decision, its exactness, its method and its date, and what gives way for it named |
| Revise | the party that decided on the strategy; the agent, who records the decision | a method misled, came too late or cost more than it brought, a tool or an environment changes, or the plan changes | the change recorded with its reason, the former text retrievable, and those it concerns told, with a word on whether earlier results can still be compared |
| Drop | the agent, on the decision that drops it | no decision hangs on the questions any more | the reason recorded, and what was asked for it called off |
| End | the agent | the stage or the project ends, each question is answered or given up, or another strategy takes its place | each question still open passed on or given up with a word on what that means for its decision |
