# States of the request

## States

```mermaid
stateDiagram-v2
    [*] --> Received: Record
    Received --> InWork: Take up
    InWork --> InWork: Pass on
    InWork --> Waiting: Wait
    Waiting --> InWork: Resume
    InWork --> Answered: Answer
    Answered --> InWork: Reopen
    Answered --> Closed: Close
    Received --> Closed: Set aside
    InWork --> Closed: Set aside
    Waiting --> Closed: Set aside
    Closed --> InWork: Reopen
    Closed --> [*]
    InWork: In work
```

| State | The request |
|---|---|
| Received | is recorded, and nobody has taken it up yet |
| In work | is with someone who answers for it |
| Waiting | cannot go on until the customer or someone else has done something |
| Answered | has its answer, and the customer has not yet said whether that settles it |
| Closed | is settled, or was set aside, and is kept with its outcome |

## Transitions

Move the request between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Record | whoever the customer turned to, or the agent | a customer or a user turns to the project, by whatever way | the matter written down, and the customer told that it has arrived and when they will hear |
| Take up | whoever the support procedure names; the agent, where the user has it answer | the request is received | someone answers for it, its kind, its effect and its priority are set, and what is missing is asked for |
| Pass on | whoever answers for it | someone else has to act or decide, or a day named cannot be kept | the other one has taken it, and the customer told where a day or the person to turn to changes |
| Wait | whoever answers for it | nothing can be done before the customer or someone else acts | what is awaited, from whom and until when noted, with what is done if it does not come |
| Resume | whoever answers for it | what was awaited is there, or the time for it has passed | the next step noted |
| Answer | whoever answers for it | the matter is done, explained or decided | the answer with the customer, and recorded |
| Reopen | whoever hears of it | the customer is not content with the answer, or the matter comes back | the reason noted, and someone answering for it again |
| Close | whoever answers for it; for a complaint, whoever decides on complaints | the customer agrees or leaves it at that, says nothing within the time the support procedure or the answer names, or has the answer of the last one to turn to in the project | the outcome recorded |
| Set aside | whoever answers for it | the matter stands in another request already, is withdrawn, or is not one for the project | the reason or the other request noted, and the customer told, except where nobody asked for anything, such as with advertising |
