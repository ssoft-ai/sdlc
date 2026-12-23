# States of the request

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Sent: Send
    Sent --> Sent: Change
    Draft --> Dropped: Drop
    Sent --> Closed: Close
    Sent --> Withdrawn: Withdraw
    Dropped --> [*]
    Closed --> [*]
    Withdrawn --> [*]
```

| State | The request |
|---|---|
| Draft | is being formed, and no supplier has it |
| Sent | is with the suppliers, who can ask and answer |
| Dropped | was given up before it was sent |
| Closed | has run out: the time to answer has passed and the suppliers know the result |
| Withdrawn | was taken back after it was sent, and the suppliers know it |

## Transitions

Move the request between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | offers are to be asked for | a draft holding the elements known, with what the project has to decide marked |
| Send | whoever speaks for the acquirer | the draft passes the checks of `SKILL.md` and is approved by whoever decides on the acquisition | the request with each supplier at the same time, and the date recorded |
| Change | whoever speaks for the acquirer | an answer to a question concerns everyone, or the request has to change | the change or the answer with every supplier, and more time given where they need it |
| Drop | the agent, on the decision that drops it | offers are no longer wanted | the reason recorded |
| Close | whoever speaks for the acquirer | a supplier is chosen, or none | each supplier told the result with the reasons |
| Withdraw | whoever speaks for the acquirer | the work is no longer wanted or is obtained in another way | each supplier told, with the reason |
