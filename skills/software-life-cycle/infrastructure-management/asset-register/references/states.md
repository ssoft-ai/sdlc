# States of the register

## States

The states are those of an entry.
The register itself is kept as long as there is something in it.

```mermaid
stateDiagram-v2
    [*] --> Ordered: Announce
    [*] --> InStore: Enter
    [*] --> InUse: Enter
    Ordered --> InStore: Enter
    Ordered --> InUse: Enter
    Ordered --> Gone: Call off
    InStore --> InUse: Hand out
    InUse --> InStore: Take back
    InUse --> InUse: Change
    InStore --> InStore: Change
    InUse --> Missing: Miss
    InStore --> Missing: Miss
    Missing --> InStore: Find
    Missing --> InUse: Find
    Missing --> Gone: Write off
    InUse --> Gone: Let go
    InStore --> Gone: Let go
    Gone --> [*]
    InStore: In store
    InUse: In use
```

| State | The entry |
|---|---|
| Ordered | is for something that was ordered or promised and has not come |
| In store | is for something that is there and that nobody uses |
| In use | is for something that has a holder or runs, one in repair or lent out included, with where it is |
| Missing | is for something that should be there and that nobody can find |
| Gone | is for something that is no longer had, and is kept as long as someone may ask for it |

## Transitions

Move an entry between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Announce | whoever orders it | something is ordered, and someone counts on it | what it is, for whom, and when it is due |
| Enter | whoever receives it, or the agent on their word | something was bought, given, lent to the project or opened, such as an account, or is found that no entry names | the elements entered, the number written on a device, and the one who is to have it told |
| Hand out | whoever keeps the register | someone needs what lies in store | the new holder entered with the day, and what they have to do with it told to them |
| Take back | whoever keeps the register | someone gives it back, leaves or changes to other work, or a licence is no longer used | the thing seen, the accesses on it taken away, and the place entered |
| Change | whoever changes it; the agent, who enters it | it moves, changes hands without coming back, is repaired, gets another version or other parts, or a right is renewed | the entry changed with the day |
| Miss | whoever finds it | it is not where the register says, and its holder does not know where it is, or cannot be reached | what it holds or opens judged, the accesses locked the same day, and those who guard the infrastructure told |
| Find | whoever finds it | what was missing turns up | the entry as it was or with its new holder, and the thing looked at before it is used again |
| Write off | whoever answers for the infrastructure | the search is given up | the reason recorded, whoever keeps the accounts told, and an insurer or the police where they have to know |
| Let go | whoever decides on it | it is sold, given away, given back, thrown away or ended, or its right to be used runs out | the data on it gone, a payment for it ended, its accounts closed, and how it went entered with what proves it |
| Call off | whoever ordered it | it does not come, or is no longer wanted | the reason recorded, and whoever waits for it told |
