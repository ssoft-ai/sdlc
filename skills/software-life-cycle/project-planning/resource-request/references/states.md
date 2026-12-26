# States of the request

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Received: Write down afterwards
    Draft --> Submitted: Submit
    Submitted --> Submitted: Remind
    Submitted --> Draft: Rework
    Submitted --> Granted: Grant
    Submitted --> Refused: Refuse
    Granted --> Received: Receive
    Granted --> Draft: Rework
    Refused --> Draft: Rework
    Received --> Draft: Rework
    Received --> Closed: Close
    Refused --> Closed: Close
    Draft --> Withdrawn: Withdraw
    Submitted --> Withdrawn: Withdraw
    Granted --> Withdrawn: Withdraw
    Closed --> [*]
    Withdrawn --> [*]
```

| State | The request |
|---|---|
| Draft | is being formed or reworked, and nobody has to answer it |
| Submitted | waits for the answer, and no work rests on it |
| Granted | is granted as a whole or in part, and the plan can count on what was granted |
| Refused | got nothing of what it asks for, and the project looks for another way |
| Received | is met as far as it was granted, and the resources are in use |
| Closed | needs nothing more from anyone, and is kept for the next estimate |
| Withdrawn | was taken back, and is kept with the reason |

## Transitions

Move a request between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the work needs something the project does not have, or a plan names it | a draft holding the elements known, with what is still open marked |
| Write down afterwards | the agent | a resource was given on a word, without a request | what was given, by whom and until when written down, and confirmed by the one who gave it |
| Submit | whoever asks, or the agent where it was told to send it | the draft passes the checks of `SKILL.md` | the request with the one who decides, and those whose people or means it names told |
| Remind | whoever asks | the date for the answer passes without one, or comes near | the one who decides asked again with what is at stake by now, or whoever stands above them asked, and the plan changed where the date it hangs on cannot hold |
| Rework | the agent, for whoever asks | the one who decides wants to know more, the need or its date changes, what was granted does not come or does not serve, or it is to be asked for again after a refusal | what has changed noted, and those who relied on the former text told |
| Grant | the one who controls the resource; the agent, who records it | the one who controls the resource says yes to all of it or to a part | the answer for each resource recorded, and the plan brought in line with it, a part refused included |
| Refuse | the one who controls the resource; the agent, who records it | the one who controls the resource says no to all of it | the reason recorded, and the way the work goes without it put to whoever decides on the plan |
| Receive | the agent, on the word of whoever uses the resource | what was granted has come | the day entered, what came compared with what was granted and with what the work needs, and each difference told, while what came can still be given back, to the one who gave it |
| Close | the agent | the resources are used up, have gone back or stay for good, or the project does without what was refused | what went back entered, with what came out otherwise than estimated, and the one who gave it told that they are no longer needed |
| Withdraw | whoever asks | the need is gone or is met otherwise | the reason recorded, the one who decides told, and what had already come given back |
