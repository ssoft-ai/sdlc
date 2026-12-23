# States of the notification

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Prepare
    Draft --> Sent: Send
    Draft --> Dropped: Drop
    Sent --> Sent: Correct
    Sent --> Withdrawn: Withdraw
    Sent --> [*]
    Dropped --> [*]
    Withdrawn --> [*]
```

| State | The notification |
|---|---|
| Draft | is being formed |
| Sent | was given to its readers |
| Dropped | was given up before it was sent |
| Withdrawn | told of something that will not come, and its readers know it |

## Transitions

Move the notification between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Prepare | the agent | a notification is asked for, or a plan or a rule of the project has the users told | a draft holding what each part of the form asks for |
| Send | the party that speaks to the users; the agent, where the request or a rule of the project has it send | the draft passes the checks of `SKILL.md` | the notification given to those concerned, and what was sent, to whom or where, and when, recorded in the communication record |
| Correct | the party that speaks to the users; the agent, where the request or a rule of the project has it send | a sent notification is wrong, or its date changes | the correction given to those the first one reached, with what is different in its first words |
| Withdraw | the party that speaks to the users; the agent, where the request or a rule of the project has it send | what was told of will not come | those the notification reached told so |
| Drop | the agent | what was to be told of will not come | the draft marked as dropped |
