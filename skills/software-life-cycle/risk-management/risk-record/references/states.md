# States of the record

## States

```mermaid
stateDiagram-v2
    [*] --> Open: Raise
    Open --> Awaiting: Present
    Open --> Watched: Keep
    Awaiting --> Treated: Select
    Awaiting --> Watched: Accept
    Awaiting --> Open: Return
    Awaiting --> Open: Reassess
    Treated --> Watched: Reduce
    Treated --> Open: Reassess
    Watched --> Open: Reassess
    Open --> Occurred: Occur
    Awaiting --> Occurred: Occur
    Treated --> Occurred: Occur
    Watched --> Occurred: Occur
    Occurred --> Open: Reassess
    Open --> Closed: Close
    Awaiting --> Closed: Close
    Treated --> Closed: Close
    Watched --> Closed: Close
    Occurred --> Closed: Close
    Closed --> [*]
    Awaiting: Awaiting decision
```

| State | The risk |
|---|---|
| Open | is recorded, and being estimated or its options defined |
| Awaiting decision | is presented to the stakeholders who decide on risks |
| Treated | has a response selected whose actions are under way |
| Watched | lies within its acceptable level or was accepted above it, and is looked at again as its Watch says |
| Occurred | has come true; a threat is dealt with as a problem |
| Closed | needs no more attention; the record is kept |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Raise | the agent, or whoever finds the risk | a risk is noticed or found | the record in the register with its identification, its statement and what is known of the estimate |
| Present | the agent | the risk lies above its acceptable level, decided or proposed | the options and the recommendation recorded, and those who decide informed |
| Keep | the agent | the risk lies within its acceptable level, decided or proposed | its Watch recorded |
| Select | the stakeholders who decide on risks; the agent, who records the decision | they select a response | the decision and the actions recorded, and the performers informed |
| Accept | the stakeholders who decide on risks; the agent, who records the decision | they accept the risk above its level | the decision recorded with its grounds, and its Watch |
| Return | the stakeholders who decide on risks; the agent, who records the decision | they select none of the options and do not accept the risk | the decision recorded, with what they ask for instead |
| Reduce | the agent | the actions of the response are done, and its measure shows the risk within its acceptable level or no higher than the decision accepted | the new estimate recorded under Basis, the earlier one kept, and what is watched under Watched |
| Reassess | the agent | something the estimate rests on changes, the response does not bring what was expected, or the event can occur again | the reason recorded under Basis |
| Occur | the agent | the event has occurred | its date recorded, what If it occurs says set in motion, and the reference to the problem report |
| Close | the agent; for a risk accepted or treated by a decision, on the word of its owner | the record is no longer needed, such as where the event can no longer occur, another record holds the risk, or the problem it became is closed and cannot occur again | the reason and the date recorded, with the reference to the other record where one holds the risk |
