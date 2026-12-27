# States of the requirements

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Draft: Ask again
    Draft --> Agreed: Agree
    Draft --> Dropped: Drop
    Agreed --> Agreed: Accept a gap
    Agreed --> Agreed: Remind
    Agreed --> Superseded: Supersede
    Agreed --> Ended: End
    Dropped --> [*]
    Superseded --> [*]
    Ended --> [*]
```

| State | The version of the requirements |
|---|---|
| Draft | is being formed or revised, and nothing is built, chosen or repaired by it |
| Agreed | is what the element is provided by, and is held against for as long as it is in use |
| Dropped | was given up before anyone agreed to it, and is kept with the reason |
| Superseded | is replaced by a later version |
| Ended | asks for nothing any more, as the element is withdrawn or no longer wanted, or the repair is accepted or given up |

## Transitions

Move the requirements between their states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent, for those who are to work with the element | work needs something it does not have, another process passes on what it needs, an element in use has nothing written down, or an element is to be repaired | a draft holding the work served and the requirements known, with what nobody could say marked |
| Revise | the agent, for those who work with the element | the work or the product changes, the element falls short in use, a requirement cannot be had within the limits, or one turns out to serve nobody | a new version in Draft, and those who agreed told what changed and why; the version agreed holds until then |
| Ask again | the agent | an answer from those who are to agree is missing when the work on the element has to begin | what waits for it said to them, or the question put to whoever answers for the infrastructure |
| Agree | those who are to work with the element, and whoever pays for it; the agent, who records it | the draft passes the checks of `SKILL.md`, and those who are to provide and to run the element have read it | the agreement recorded with its date, and the version with whoever plans, builds, obtains or repairs the element |
| Drop | whoever asked for the element; the agent, who records it | the need is gone or is met by something at hand, or a revision is given up | the reason recorded, and those who worked on it told |
| Accept a gap | those who agreed; the agent, who records it | the element meets a requirement in part only, or not yet, and the work can go on with it | the requirement marked with what holds in its place, until when and who accepted it, and those who rely on it told |
| Remind | the agent | the day has come and the element is not there or not back, or whoever is to provide it does not answer | a new day named by the one who provides it, or another way settled with those who agreed, and those who wait told |
| Supersede | the agent | a later version is agreed | the earlier one marked and retrievable, and what the element in use lacks by the new one named |
| End | the agent, on the word of whoever answers for the element | the element is withdrawn or is not going to be provided, or the repair was shown to meet what was asked or is not worth its cost | the end recorded with its date and, for a repair, with what was done and what it cost, and those who worked by the requirements told |
