# Elements of a software test procedure

An element belongs in the procedure where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
The test design specification, the test case specification and the test data may stand in the procedure or apart from it; kept apart, each is this work product for its scope, and holds the elements that scope needs.
In tests a tool runs, the framework, the folder and the settings of the run hold what the files do not: the version is that of the version control, the level of testing shows in the folder or the name, the steps are the code, and a requirement is named where the project traces by it.
What is left out below is left out of tests a tool runs; a procedure carried out by hand holds it where the form of `references/by-hand.md` has a place for it.
The form leaves out: Schedule, Responsible, Approach, Conduct, Potential problems, Problem resolution.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the procedure, report an element as missing only by these rules, and hold the procedure against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | an identifier and a name no other test procedure of the project carries, naming the test it carries, and the version, as the means the project keeps the procedure in identify it, such as a revision of its version control |
| Description | always | the test item - the software element tested, such as a software unit, a software item or the software product -, the level of testing, such as unit, integration or qualification testing, where the folder, the name or the plan of the tests does not show it, and the objective of the test |
| Requirements tested | always | each requirement, design property or interface the procedure tests, referred to where it is recorded |
| Approach | always | how the test item is checked within its requirements, such as the test design technique the test cases are derived by and the coverage items they cover, or the ground they are selected on, such as the risks or the regression strategy; and whether the procedure is run by hand or by a tool, and which |
| Schedule | always | when the procedure is run, such as at each build or before each release, and the date by which the testing it carries is to be completed; or a reference to where the project records them, such as the verification plan |
| Responsible | always | who carries out and completes the procedure, a person or a role, or the tool that runs it with whoever answers for its runs; or a reference to where the project names them |
| Preconditions | always | what holds before the first step, such as the environment, the configuration of the test item, the enabling systems, the test data and the state of the test item, and the actions that set up each of them |
| Conduct | the test is a qualification test | the general requirements for conducting it, such as who attends, what stays unchanged during the run and what is kept of it |
| Test data | the test takes data prepared for it | the values, or where they stand; the limits within which they are valid; and the test cases that take them |
| Test cases | always | each test case the procedure runs, in its order of execution, with an identifier and what it tests, as Requirements tested names it; its input values and its expected results held in the procedure, or referred to in the test case specification that holds them |
| Needs of a test case | a test case needs more than the procedure sets up for all, or rests on another | its preconditions, its environment, its special handling and the test case it depends on |
| Steps | always | each step, numbered or ordered as the script runs it, with the action of the tester or the tool and the result expected of it, and the test case it carries out |
| Evaluation | always | how a result is evaluated: the criteria by which a test case and the procedure as a whole pass or fail, such as a result matching the expected one within a tolerance |
| Wrap-up | a run leaves what is to be restored or removed, such as data, a state of the test item or a resource held | each action after the run that restores or removes it |
| Potential problems | a problem is foreseen in carrying out the procedure | each problem, such as an enabling system shared with other work or a result that depends on timing, with how to deal with it |
| Problem resolution | always | what is done where a step fails or an anomaly is met: whether the run stops or goes on, how the incident is recorded and passed on, and which test cases are run again once it is resolved; or a reference to where the project records it |
