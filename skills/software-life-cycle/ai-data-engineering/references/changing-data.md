# Data that change over time

These rules add to `SKILL.md` where what the data represent changes over time - the relation between
the inputs and the outputs of the model, the environment of the system or its requirements -, or a
model in use is tested on new data.

## Acquiring the data again

Outcomes served: data identified, training data prepared, test data prepared, data deleted.

| Step | What the agent does |
|---|---|
| Ongoing acquisition | Acquire and select the data continuously, or again at regular intervals, while the relation between the inputs and the outputs keeps changing |
| New test data | Pass the new data regularly as test data to the continuous validation process, which tests the model in use on them |
| Retraining data | Where those tests show the model no longer meets its criteria, pass the new data as training data, with the test data the retrained model is tested on, to the maintenance process, for retraining or redesigning the model |
| Updated test data | Update the test data on which the continuous validation process monitors data drift, so that they keep representing the operational data |
| Changed environment | Where a change of the environment or of the requirements calls for it, collect new training data and change the data preparation so that the system keeps working, and update the test data with them |
| Obsolete data | You should remove from the data the model is trained and tested on the older data that reflect relations no longer holding |
