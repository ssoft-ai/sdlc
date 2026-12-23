# Deriving test cases

Outcomes served: approach defined, element verified, evidence provided.

| Term | Stands for |
|---|---|
| test item | the work product a test runs, such as a software unit or a software item |
| test basis | what states the behaviour required of the test item, such as a requirement, a design or the documented contract of an interface |
| coverage item | what a test design technique derives from the test basis for a test case to exercise, such as a partition, a boundary or a transition |
| test oracle | a source of the expected result that does not depend on the test item |

## Test cases

| Step | What the agent does |
|---|---|
| Test basis | Find the test basis before deriving a test case, in all that states the behaviour required, such as the request, the issue it names, the documentation of the test item and the specifications of the project |
| Code as the basis | Never take the code of the test item for the test basis |
| Missing basis | Where the test basis is missing, or an ambiguity in it changes an expected result, ask the user for the behaviour required |
| Assumed basis | Where no answer can be had, take the behaviour from what shows what the users of the test item expect, such as its name, its documentation and its callers, and report it as an assumption |
| Techniques | Choose the test design techniques by what the test basis states, such as those of the table below |
| Coverage | Exercise each coverage item by a test case |
| Invalid values | Combine no invalid values in a test case, so that no failure hides another, unless the test basis states the result of their combination |
| Code coverage | You may use the coverage of the code to find a requirement or a coverage item left without a test case |
| Reason for a test case | Write a test case for a coverage item, never for the coverage of the code by itself |

| Technique | Fits where the test basis states | Coverage items |
|---|---|---|
| equivalence partitioning | values treated alike | each partition of the inputs and of the outputs, valid and invalid |
| boundary value analysis | an ordered range or a limit | each boundary, and the nearest value beyond it |
| decision table testing | an outcome that depends on a combination of conditions | each combination that can occur |
| state transition testing | an outcome that depends on earlier events | each transition, and each event a state does not accept |
| scenario testing | a sequence of actions of a user or a system | the main sequence and each alternative |
| pairwise testing | parameters with too large a number of combinations | each pair of values of different parameters |
| error guessing | any behaviour, beside the other techniques | each mistake likely in its implementation |

## Expected results

| Step | What the agent does |
|---|---|
| Oracle | Take each expected result from a test oracle, such as the requirement, a worked example, a reference implementation, an inverse operation, or a relation that must hold among results |
| Independence | Never compute an expected result by anything of the test item, such as its formula, its constants or a function of its code |
| Whole result | Set the whole result the oracle gives, such as the exact value, the kind of error, the state changed and the output sent, or the constraint where it gives one |
| Tolerance | Take the tolerance of an inexact result from the test basis, equality up to rounding where it asks for equality, or ask for it as for a missing basis |
| Stored output | Use a stored output as the expected result only after checking its content against the test basis |
| Current behaviour | Where a test is to keep the current behaviour and no requirement states it, write into it as the expected result what a run of the test item gives, in place of asking and of the steps Oracle, Independence and Stored output |
| Name of such a test | Name such a test as keeping the current behaviour |
| Defects it keeps | Report each defect seen in the behaviour such a test keeps |
