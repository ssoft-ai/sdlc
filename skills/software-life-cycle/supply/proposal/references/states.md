# States of the proposal

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Sent: Send
    Sent --> Draft: Change
    Draft --> Dropped: Drop
    Sent --> Accepted: Accept
    Sent --> Declined: Decline
    Sent --> Withdrawn: Withdraw
    Dropped --> [*]
    Accepted --> [*]
    Declined --> [*]
    Withdrawn --> [*]
```

| State | The proposal |
|---|---|
| Draft | is being formed or changed, and promises nothing |
| Sent | is with the acquirer, and binds the supplier as far as it says |
| Dropped | was given up before it was sent |
| Accepted | is what the agreement is made from |
| Declined | was not taken, or has run out |
| Withdrawn | was taken back before it was accepted |

## Transitions

Move the proposal between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | it is decided to answer a request | a draft holding the elements known, with each estimate marked as one |
| Send | whoever may bind the project | the draft passes the checks of `SKILL.md` and is approved | the proposal with the acquirer, and the date, the version and who approved it recorded |
| Change | the agent, with the consent of whoever approved it | the acquirer asks for something else, or a mistake is found | a new version in Draft, and the acquirer told whether the earlier one still holds |
| Drop | the agent, on the decision that drops it | the project does not want to offer after all | the reason recorded, and the acquirer told where it waits for an answer |
| Accept | the acquirer | the proposal suits it | the acceptance recorded, and the agreement begun |
| Decline | the acquirer, or the agent, who records that the time has run out | another is chosen, or the time has passed | the reason recorded, as far as it is known |
| Withdraw | whoever approved it | the project can no longer do what it offers | the acquirer told before it has accepted |
