# Tests in a verification plan

The rules below apply where a verification action the plan covers is a test.

## Content

Hold in the plan, in addition to the elements of `SKILL.md`, each element below whose condition holds.

| Element | Required where | Complete when it holds |
|---|---|---|
| Test levels | tests are made at more than a level, such as of units, of their integration and of the system | what each level shows, and which risks and requirements it takes |
| Test coverage | always | the requirements and the functions each group of tests covers, and what counts as enough, such as each boundary of an input or each branch of a unit |
| Test cases | always | the test cases or procedures with their steps, their expected results and the requirements a pass shows met, or where they stand or will stand |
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
| Automated | You should automate a test that is repeated |
| Whole delivery | Where the plan covers a system or a release, include what is delivered beside the program, such as the installation, the conversion of data and the documentation |

## Checks

| Criterion | What the agent does |
|---|---|
| Environment fits | Check that no difference of the environment from the environment of use hides the failure a test is to find |
