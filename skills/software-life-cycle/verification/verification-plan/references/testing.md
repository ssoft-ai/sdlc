# Tests in a verification plan

The rules below apply where a verification action the plan covers is a test.

## Content

The elements below add to those of `references/elements.md`.
The form of `SKILL.md` has a place for Test coverage, Test cases, Environment, Test data, Retest and Regression; hold in it what the reader needs of them, such as where the test cases stand or who writes them by when.
The other elements are required only where an agreement, a standard or the user asks for them.

| Element | Required where | Complete when it holds |
|---|---|---|
| Test levels | tests are made at more than a level, such as of units, of their integration and of the system | what each level shows, and which risks and requirements it takes |
| Test coverage | always | the requirements and the functions each group of tests covers, and what counts as enough, such as each boundary of an input or each transition of a state |
| Test cases | always | the test cases or procedures with their steps, their expected results and the requirements a pass shows met, or where they stand; where they are still to be written, who writes them, by when, and the hours it takes |
| Test design | test cases are to be derived | the techniques the test cases are derived by |
| Environment | a test needs more than the machine it is written on | the environment of the tests, with its versions, its tools and what in it differs from the environment of use |
| Test data | a test needs data prepared for it | the data, where it comes from, how it is reset, and how personal data in it is protected |
| Integration | elements are tested as they are combined | the tests of each step of the integration plan, or where that plan holds them |
| Order | a test needs the result of another or a state prepared for it | the order of the tests, and what is set up before and cleaned up after them |
| Suspension | testing can become pointless before it ends, such as where the product does not start | when testing stops, and when it goes on |
| Retest | always | how a corrected defect is tested again |
| Regression | the plan is to show that a change has not harmed what worked before, such as a regression test plan | the changes made, what each can affect, such as an interface or an operation, and the functions, the interfaces and the corrections tested again for it |
| Ground of the regression | Regression is held | whether the requirements of what is tested again are unchanged, what in use the change has to stay compatible with, and what has to hold before the tests are run again |

## Work

| Step | What the agent does |
|---|---|
| Level | You should place a test at the lowest level that can show what it is for |
| Automated | You should automate a test that is repeated, and leave to a person what needs an eye or a judgement |
| Coverage | Say what is covered by the requirements, the inputs and the failures tried; use the share of the code run only to find what no test reaches, as a high one shows no fault absent |
| Beyond the good case | Plan for each risk the inputs at the limits, the wrong ones, what happens at the same time and what breaks off halfway, where they can occur |
| Unsteady tests | Say what is done with a test that fails once and passes the next time: somebody looks for the cause, and it counts as failed until that is known |
| Whole delivery | Where the plan covers a system or a release, include what is delivered beside the program, such as the installation, the conversion of data and the documentation |

## Checks

| Criterion | What the agent does |
|---|---|
| Environment fits | Check that no difference of the environment from the environment of use hides the failure a test is to find |
