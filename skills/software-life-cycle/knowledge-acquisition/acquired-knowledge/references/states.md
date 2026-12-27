# States of the record

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    Draft --> Dropped: Drop
    InForce --> InForce: Revise
    InForce --> InDoubt: Put in doubt
    InDoubt --> InDoubt: Put in doubt
    InDoubt --> InDoubt: Revise
    InDoubt --> InForce: Settle
    InForce --> Retired: Retire
    InDoubt --> Retired: Retire
    Dropped --> [*]
    Retired --> [*]
    InForce: In force
    InDoubt: In doubt
```

| State | The record |
|---|---|
| Draft | is being gathered, and only trials are built from it, apart from a model that was in use before |
| In force | is what the model is built from |
| In doubt | holds pieces that may no longer be right, each marked; the others go on holding |
| Dropped | was given up before a model was built from it, and is kept where another model can use it |
| Retired | belongs to a model that is no longer used, and is kept as long as its answers can be asked about |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | knowledge is gathered for a model, or a model is in use and nobody has written down what it rests on | what is covered, whose word counts and the first sources written down, and each piece entered as it is found |
| Put in force | the agent, on the word of the user or of whoever answers for the field | the scope is covered as far as the sources reach, and the draft passes the checks of `SKILL.md` | the word recorded, and the record with those who build the model or prepare its data, the gaps and the pieces not confirmed named to them |
| Drop | the agent, on the decision that drops it | the model is not going to be built | the reason recorded, and the experts told that their help is no longer needed |
| Revise | the agent, with the source of the piece | a piece is to be added, or is found wrong, and it is known what is right | the piece changed, with the day and the reason beside it, and those who built something from it told what to change |
| Put in doubt | the agent | a source is replaced or withdrawn, the scope or a criterion changes, the time set for a piece is over, or the model gives an answer the field disputes | each piece concerned marked with the reason, and those who built something from it told |
| Settle | the agent, with the source or, where it can no longer be asked, with another | pieces are in doubt | each of them confirmed, corrected or withdrawn, or marked as not confirmed by the decision of whoever answers for the field; and those told of the doubt told the result |
| Retire | the agent | the model is taken out of use, or another record takes the place of this one | the end recorded with its date, and what another model still uses passed on |
