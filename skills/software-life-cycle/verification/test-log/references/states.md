# States of the log

## States

The states below belong to the log of a single run.
The log of the product takes the runs one after the other, and stays open as long as the product is tested.

```mermaid
stateDiagram-v2
    [*] --> Running: Begin
    Running --> Complete: Complete
    Running --> Broken: Break off
    Complete --> Confirmed: Confirm
    Broken --> Confirmed: Confirm
    Complete --> Complete: Correct
    Broken --> Broken: Correct
    Confirmed --> Complete: Reopen
    Confirmed --> Broken: Reopen
    Complete --> Void: Declare void
    Broken --> Void: Declare void
    Confirmed --> Void: Declare void
    Complete --> Disposed: Dispose
    Broken --> Disposed: Dispose
    Confirmed --> Disposed: Dispose
    Void --> Disposed: Dispose
    Disposed --> [*]
    Broken: Broken off
    Disposed: Disposed of
```

| State | The log of a run |
|---|---|
| Running | is being written while the tests run, and no conclusion is drawn from it yet |
| Complete | holds a result, or the reason it was not run, for each case of the run |
| Broken off | holds the results up to the point the run was ended at, and names the cases not run; where the tests go on, they do so in a new run |
| Confirmed | was checked or approved by the one the project names for it |
| Void | shows nothing about the item, such as where another version was running, and is kept with the reason |
| Disposed of | is no longer kept, as its time is over |

## Transitions

Move the log of a run between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | whoever runs the tests, or the tool that does | the item is in its place, and the first step is about to be taken | the item with its version, the environment, the occasion, the person and the time noted |
| Complete | whoever runs the tests, or the tool that does | the last case was run | each case with its result or the reason it has none, the end noted, and each failure with its problem report, or why there is none |
| Break off | whoever runs the tests, or the tool that does | the run cannot go on, or nothing more can be learned from it | the reason and the cases not run noted, each failure passed on, and those who wait for the result told |
| Confirm | the person the project names for it | the project, an agreement or a rule asks for it | the name, the date and what was found in the log |
| Correct | whoever made the entry; the agent, on their word | an entry is found wrong, and the evidence or the one who ran the case shows what is right | the correction with the former entry still readable, and those who relied on the entry told |
| Reopen | the agent | an entry of a confirmed run is found wrong or missing | the reason noted, and whoever confirmed the run told; it goes back to the state it was confirmed from, is corrected, and is confirmed anew |
| Declare void | whoever answers for the results; the agent, who records it | the run turns out to have been made on another version, in a wrong environment or with wrong data | the reason in the log, those who relied on the results told, and the run repeated, or left out by the decision of the one who relies on it |
| Dispose | the agent, by the time the project sets for it | the time it has to be kept is over, and no open problem or decision rests on it | the log of the run and its evidence removed, its line in the overview kept where there is one |
