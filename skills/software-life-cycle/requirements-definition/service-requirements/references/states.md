# States of the requirements

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Agreed: Agree
    Draft --> Dropped: Drop
    Agreed --> Agreed: Make an exception
    Agreed --> Superseded: Supersede
    Agreed --> Ended: End
    Dropped --> [*]
    Superseded --> [*]
    Ended --> [*]
```

| State | The version of the requirements |
|---|---|
| Draft | is being formed or revised, and no provider is asked by it |
| Agreed | is what offers, agreements and the service itself are held against |
| Dropped | was given up before anyone agreed to it, and is kept with the reason |
| Superseded | is replaced by a later version |
| Ended | asks for nothing any more, as the service is over or no longer wanted |

## Transitions

Move the requirements between their states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent, for the one who needs the service | a service is wanted, or one is in use and nobody has written down what it has to do | a draft holding the need, the tasks and the figures known, with what is not known marked |
| Revise | the agent, for the one who needs the service | the need changes, no provider can meet a requirement, the operation of the service adds one, or the service in use shows that one is missing or idle | a new version in Draft, with what changed and why; the version agreed holds until then |
| Agree | those who need and pay the service; the agent, who records it | the draft passes the checks of `SKILL.md` and has been gone through with those who use the service | the agreement recorded with its date, and the version given to those who ask for offers, form the agreement or run the service |
| Drop | those who need the service; the agent, who records it | the service is not wanted, the need is met otherwise, or a revision is given up | the reason recorded, and those who worked on it told |
| Make an exception | those who agreed to the requirements; the agent, who records it | a provider can meet a requirement in part only, and the others are worth it | the requirement marked with the provider, what holds in its place and who accepted it, and those told who rely on it or have offered by it as it stood |
| Supersede | the agent | a later version is agreed | the earlier one marked and retrievable, and whoever has offered or agreed by it told what is different |
| End | the agent, on the word of those who need the service | the service has ended or is no longer wanted | the end recorded with its date, and the provider and those who check the service told |
