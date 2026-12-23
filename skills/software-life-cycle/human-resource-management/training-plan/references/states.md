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
| Draft | is being formed, and binds no one |
| In force | is being carried out |
| Dropped | was given up before it came into force, and is kept with the reason |
| Completed | has been carried out, and it is known who has reached the results |
| Stopped | was given up on the way, and is kept with the reason |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | someone needs a skill for their work, or a plan is asked for | a draft holding the elements known |
| Put in force | whoever leads those concerned and provides the means; the agent, who records the decision | the draft passes the checks of `SKILL.md` and those who learn and teach have been asked | the decision recorded, and everyone who takes part told |
| Revise | whoever put the plan in force; the agent, who records the decision | the plan has to change, such as when someone learns faster or slower than expected, or the need changes | the change recorded with its reason, the earlier text retrievable, and those concerned told |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Complete | the agent | the proof has been judged for everyone the plan is for | the training record brought up to date, what is still missing named, and those who waited for the skill told |
| Stop | the agent, on the decision that stops it | the need has gone, or the means have | the reason recorded, and what has been learned entered in the training record |
