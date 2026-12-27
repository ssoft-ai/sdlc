# Test doubles

- Choose the test double by the need:

| Kind | Does |
|---|---|
| dummy | fills a parameter that is not used |
| stub | gives the test item its inputs |
| spy | records the outputs of the test item for the evaluation |
| mock | checks the calls expected |
| fake | does the same as the real collaborator in a simpler way, such as in memory |

- Put a test double behind an interface the project owns.
- Where the test item calls a library of somebody else directly, propose an adapter around it, tested itself with the real library.
- Pass a test double to the test item as a parameter.
- Where the test item takes no test double as a parameter, report it and propose one.
- Have a test double give only the results and the failures the real collaborator can give.
- Where the real collaborator can be reached now and then, you should run the same tests against it and against its fake.
- Evaluate a call the test item makes only where the requirement names that call as the outcome, such as a message sent; otherwise evaluate the result or the state.
- Evaluate what the test item makes of the answer of a test double, not the answer itself: a test that finds again what it told the double to say passes whatever the test item does.
