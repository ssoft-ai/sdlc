# States of the record

## States

The states are those of a project in the record.
The record itself is kept as long as the organization has projects, and an entry as long as someone may propose the same again.

```mermaid
stateDiagram-v2
    [*] --> Potential: Enter
    [*] --> UnderWay: Enter what runs
    Potential --> Waiting: Ask for more
    Waiting --> Potential: Complete
    Potential --> Recommended: Recommend
    Potential --> NotRecommended: Turn down
    Waiting --> NotRecommended: Turn down
    Recommended --> UnderWay: Start
    Recommended --> Potential: Put back
    Recommended --> NotRecommended: Turn down
    NotRecommended --> Potential: Look again
    UnderWay --> UnderWay: Assess
    UnderWay --> Paused: Pause
    Paused --> UnderWay: Go on
    UnderWay --> ToBeStopped: Stop
    Paused --> ToBeStopped: Stop
    ToBeStopped --> Closed: Close
    UnderWay --> Closed: Close
    Closed --> [*]
    NotRecommended: Not recommended
    UnderWay: Under way
    ToBeStopped: To be stopped
```

| State | The project |
|---|---|
| Potential | was proposed, has its place among the others, and nobody works on it yet beyond finding out what it is worth |
| Waiting | cannot be judged until something is known, with who finds it out and by when |
| Recommended | is proposed to be carried out, and waits for the decision, the money or the people |
| Not recommended | is not to be carried out, as it was turned down or for another reason, which stands beside it |
| Under way | was started and is being carried out |
| Paused | rests by a decision, with the day or the event at which it is looked at again |
| To be stopped | was cancelled, and its work is being brought to an end |
| Closed | has ended, finished or not, and nothing is spent on it any more |

## Transitions

Move a project between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Enter | the agent, for whoever proposes it | someone proposes a project, or an idea keeps coming back | the entry with what is known, the place of it where it was judged, and the one who proposed it told when they hear more |
| Enter what runs | the agent | work is under way that no entry names | the entry with who works on it, what it costs and who decided on it, or that nobody did, put before the one who decides |
| Ask for more | whoever decides on the portfolio; the agent, who records it | the evaluation lacks something the choice depends on | what is missing, who finds it out, by when, and what it may cost to do so |
| Complete | the agent | what was missing is known, or its day has passed without an answer | the evaluation made with it, or with the gap named, and the project put before the decision |
| Recommend | the agent, or whoever prepares the decision | the project reaches what the methods ask for, and there are means for it | the grounds, the share it is to get and what it takes from others entered, and the decision asked for by a day |
| Turn down | whoever decides on the portfolio; the agent, who records it | the project does not reach what is asked for, does not fit the strategy, is no longer wanted by whoever proposed it, or there is something better | the reason and what would change it entered, and the one who proposed it told |
| Put back | whoever decides on the portfolio; the agent, who records it | the decision goes against it for now, the means are gone, or no decision comes by its day | its place among the others, and when it is looked at again |
| Look again | the agent | what would have changed the answer has happened, or someone proposes it anew with something not known then | the earlier reason put beside what is new |
| Start | whoever decides on the portfolio; the agent, who records it | the decision to carry it out is taken | the project authorized, its share entered, and what gives way for it named |
| Assess | the agent | a day to look at it has come, or something shakes its worth | the assessment entered with its date, and a decision asked for where it is no longer worth it |
| Pause | whoever decides on the portfolio; the agent, who records it | something else needs its people or its money, or it cannot go on for now | the reason, the day or the event to look again, and its share free or kept |
| Go on | whoever decides on the portfolio; the agent, who records it | the reason for the pause is gone, and the project is still worth it | its share entered anew, and its plan brought up to date |
| Stop | whoever decides on the portfolio; the agent, who records it | it is no longer worth what it still costs, or cannot be carried out | the reason, what of its results is kept, and who brings it to an end by when |
| Close | whoever decides on the portfolio; the agent, who records it | its results are accepted, or what was to be stopped has ended | the day, what it brought and cost against what was expected, and what of its share is free |
