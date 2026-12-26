# States of the requirements

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Agreed: Agree
    Draft --> Dropped: Drop
    Agreed --> Agreed: Revise
    Agreed --> Met: Find met
    Agreed --> Dropped: Drop
    Met --> Agreed: Reopen
    Met --> Ended: End
    Dropped --> [*]
    Ended --> [*]
```

| State | The requirements |
|---|---|
| Draft | are being worked out, and only samples are gathered by them |
| Agreed | are what the data are collected, made, labelled or bought by |
| Met | are met by data that are there, or a shortfall was accepted |
| Dropped | were given up before the data were there, and are kept with the reason |
| Ended | ask for nothing any more, and are kept with the model |

## Transitions

Move the requirements between their states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a model needs data, or it is asked whether the data at hand are enough | a draft holding what is known for each part of the form, the task of the model and the use of each set first |
| Agree | whoever decides on the model or on the means; the agent, who records it | the draft passes the checks of `SKILL.md` and is presented for the decision, or the request for the data has decided it already | the decision recorded, and those who gather, label or supply the data told |
| Revise | whoever agreed to the requirements; the agent, who records it | the gathering shows that a requirement was wrong or cannot be met, or the requirements of the model change | the change recorded with its reason, those who gather the data told, and what is already there looked at anew |
| Find met | the agent, or whoever the requirements name for it | the data are there | the result of each requirement written down, and for each one missed the shortfall presented and accepted; where it is not accepted, the requirements stay agreed |
| Reopen | the agent | the model falls short for want of data, a fault is found in the data, or what they show or what the model has to do has changed | what is missing now written down as a change, and presented for the decision as under Agree |
| Drop | the agent, on the decision that drops them | the model is given up, or does without these data | the reason recorded, those who gather the data told to stop, and what is there already proposed for deletion or for another use |
| End | the agent | the model is taken out of use, or other requirements take the place of these | the end recorded with its date, and any regular gathering stopped |
