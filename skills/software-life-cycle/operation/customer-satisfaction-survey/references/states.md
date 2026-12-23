# States of the survey

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Ready: Make ready
    Ready --> Draft: Rework
    Ready --> Open: Open
    Open --> Closed: Close
    Draft --> Dropped: Drop
    Ready --> Dropped: Drop
    Closed --> [*]
    Dropped --> [*]
```

| State | The survey |
|---|---|
| Draft | is being formed |
| Ready | has passed the checks of `SKILL.md` and can be sent |
| Open | is with the asked, and its questions are not changed |
| Closed | takes no more answers, and is kept with what was asked |
| Dropped | was given up before anyone was asked |

## Transitions

Move the survey between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | it is to be found out how content customers are, or the next survey of a series is due | a draft holding the elements known |
| Make ready | the agent | the draft holds what its readers need | the checks of `SKILL.md` passed |
| Rework | the agent | a change of the survey is needed before it is opened | the parts it concerns open to change |
| Open | the party that answers for the contact with the customers; the agent, who records the decision | the survey is ready and is presented for the decision | the decision recorded, and the asked reached |
| Close | the agent | the time to answer has ended, or the survey is stopped | the answers and what was asked kept, and the evaluation begun or the reason for none recorded |
| Drop | the agent, on the decision that drops it | the survey is no longer wanted | the reason recorded |
