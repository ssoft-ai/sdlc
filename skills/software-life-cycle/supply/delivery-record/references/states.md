# States of the record

## States

```mermaid
stateDiagram-v2
    [*] --> Open: Begin
    Open --> Sent: Send
    Sent --> Open: Not arrived
    Sent --> Received: Confirm
    Received --> Sent: Send the rest
    Received --> Concluded: Conclude
    Open --> Cancelled: Cancel
    Concluded --> Concluded: Correct
    Cancelled --> [*]
    Concluded --> [*]
```

| State | The record |
|---|---|
| Open | holds what is to be delivered, and nothing has gone out |
| Sent | says that the delivery is on its way or lies ready, and that nobody has confirmed it |
| Received | holds the confirmation, and something is still to come, such as a missing part or the transfer |
| Concluded | is complete, and is kept as evidence |
| Cancelled | was given up, as the delivery did not take place, and is kept with the reason |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | the agent, or whoever delivers | something is to be delivered or handed over | the items, the addressee and the address entered |
| Send | whoever delivers | the delivery is approved where it has to be, and is ready | the items entered as they went out, with the date and the way, and the addressee told that it comes |
| Not arrived | whoever delivers | the delivery is lost, comes back or is refused, or the time for it has passed | what happened noted, and settled whether it is sent again or cancelled |
| Confirm | the addressee; the agent, who records the answer; for a published product, whoever looks into its channel from outside | the delivery has arrived | who confirmed what and when recorded, and what is missing or damaged named |
| Send the rest | whoever delivers | something is missing, damaged or to follow by agreement | the further items entered with their date |
| Conclude | whoever delivers | all of it is confirmed, and what was to pass has passed | both sides have the record, and those who bill, support or track versions told |
| Cancel | whoever delivers, on the decision that cancels it | the delivery is no longer wanted | the reason recorded, and what had gone out taken back or accounted for |
| Correct | the agent | an entry proves wrong | the right entry beside the former one, and the other side told |
