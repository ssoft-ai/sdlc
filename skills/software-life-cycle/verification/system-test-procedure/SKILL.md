---
name: system-test-procedure
description: Forms and keeps the system test procedure - the steps by which a whole system, with its devices, programs, data and people, is tested against its requirements, with the set-up, the cases, the expected results and the evaluation -, such as a qualification or acceptance test procedure, a factory or site acceptance test, an operational readiness test before go-live or the test of an installation, of software too, what it holds, its states, how it is checked, and an example. Use when the test of a device with its software, of hardware or of manual work is written, reviewed or changed; when it is to be shown case by case that a system is fit to go into operation, or works where it was installed; when power, network or a part is to be cut off on purpose; when such a test cannot be carried out as written. Not for other tests of software alone, for settling who accepts a delivery by which criteria and when, for trying out whether people manage with the system, for the record of a run, nor for the steps of installing.
metadata:
  sdlc-refines: verification
  sdlc-level: work-product
---

# System test procedure

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `verification` for its work product, the system test procedure - "the procedure" below: the instructions by which people, with or without tools, set up, run and evaluate the tests of a system that is more than software.
It takes the form the project defines, such as a page, a sheet to be filled in on the site or a chapter of the plan of the tests.
The operational test procedure, by which a system is tested before it goes into operation, the qualification or acceptance test procedure, by which it is shown to meet its requirements, and the test procedure of an installation are this work product.
It is the same work product whatever process forms it, such as the integration process for the assembled system or the transition process for the installed one.
Where the software is the whole system, the software test procedure is used, except for the test of its installation.
The acceptance plan, which says what is accepted when and by whom, and the validation procedure, by which people try whether the system serves them, are other work products.
The terms and the tasks of `verification` apply to it; the rules below add what concerns the procedure itself.

## Before the work

1. Where the rules of `verification` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The procedure lets someone who did not build the system test it, and get the same answer as the next one.
It serves the outcomes approach defined, element verified and evidence provided.
It is read by those who run the test, by those who attend it, and by those who rely on its result, such as whoever accepts the system or puts it into operation.

## Content

Hold in the procedure each element below whose condition holds, complete as its last column states.
What several procedures share, such as the set-up of a workshop, may stand in a place of its own they refer to.
In the answer to a question how to test something, give the steps with what is expected at each, and the state the system has to be in.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | a name or an identifier, the version or the date, its state, who keeps it, and who has to agree to it where someone has |
| Aim | always | which kind of test it is, such as qualification, readiness for operation or the installation at a site, and what a pass is relied on for |
| Requirements tested | always | each requirement tested, by the version of its specification, with the case that tests it; and which requirements of the system are shown otherwise or not yet |
| Place in the planning | always | the plan that asks for the test, or the one that sees to its preparation, its date and its people |
| Configuration tested | always | the system in the form it is tested in: its devices, programs and settings, how their versions are read, and what differs from the system in use |
| Place | always | where the test is run, with the surroundings it needs, such as power, a connection or a temperature, and what stands in for something that is not there |
| Ready to begin | always | what has to hold before the first step, such as earlier tests passed or a permission given, and how one sees it |
| Set-up | always | the steps that bring the system, its data and its surroundings into the state the first case begins from |
| Test data | the test needs data, persons or things prepared for it | each, such as accounts, bookings, cards or a stand-in for a guest, and what may not be used, such as real money |
| People | always | who leads, who operates, who watches and who writes down, and what they have to know; and who does not take part, where independence is asked for |
| Cases | always | each case with what it tests, what is done or put in, and what is expected, in words that leave no doubt whether it came about |
| Order | a case rests on another, or spoils the state another needs | which goes first, and how the state is brought back |
| Conduct | always | what stays unchanged from the first step to the last, what is written down and kept, such as a picture or a time, and who may attend where others want to come |
| Dangers | a step can hurt somebody or damage something | the danger, how it is avoided, and who may stop the test |
| Evaluation | always | when a case has passed, with the tolerance of what is measured, and when the test as a whole has |
| Analysis afterwards | a result can be told only from data looked at after the run | which data are compared with what, by whom, and until when |
| Problems | always | what is done when a step fails or cannot be carried out: whether the test goes on, how the problem is recorded and passed on, and which cases are run again after its correction |
| Potential problems | a problem is foreseen in carrying out the test | each problem, such as weather, a device shared with others or a result that depends on timing, with how to deal with it |
| Wrap-up | the test leaves something to be put back | each action that brings the system and its surroundings back, and how one sees that it was done |
| Extent | always | how long the test takes, or how long each part does where they are run on several days |

## States

The states below belong to a version of the procedure.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Checked: Check
    Checked --> Draft: Rework
    Checked --> InForce: Put in force
    InForce --> Replaced: Replace
    InForce --> Retired: Retire
    Draft --> Dropped: Drop
    Checked --> Dropped: Drop
    Dropped --> [*]
    Replaced --> [*]
    Retired --> [*]
    InForce: In force
```

| State | The version of the procedure |
|---|---|
| Draft | is being written or changed; it can be tried out, and no result by it counts |
| Checked | has passed the checks below, with a trial of the steps that were in doubt |
| In force | is the one the system is tested by |
| Replaced | gave way to a later version, and is kept as long as results rest on it |
| Retired | is not used any more, with nothing in its place, and is kept as long as results rest on it |
| Dropped | was given up before it came into force, with the reason |

## Transitions

Move a version of the procedure between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a test of the system is asked for that no procedure covers, or a requirement of the system comes in that calls for one | a draft holding the elements known, with the requirements it has to cover |
| Check | the agent; someone who did not write it, where the plan asks for it | the draft holds each element whose condition holds | the checks below passed, and what a trial showed corrected |
| Rework | the agent | something in a version not yet in force is found wrong or changes, such as a requirement or a device | the change named, and the parts it concerns open again |
| Put in force | the party that relies on the result; the agent, who records it | the version is checked and presented, and the requirements it tests are agreed | the agreement with its date, and the version with those who run the test |
| Revise | the agent | a requirement, the system or the place changes, or a run showed that a step cannot be carried out or a fault passed unseen | a new draft from the version in force, with the change named; the version in force holds until the new one takes its place |
| Replace | the agent | a later version is put in force | the earlier version marked, and it settled which results by it still count |
| Retire | the party that relies on the result; the agent, who records it | the system or the requirement is gone, or another test shows the same | the reason recorded, and those who run the test told |
| Drop | the party that asked for the test; the agent, who records it | the test is not needed after all | the reason recorded |

## Work

Do the work on the procedure by the tasks of `verification`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the requirement | Take the expected result from the requirement, not from what the system does |
| Early | You should write the cases while the requirements are being agreed, as a requirement for which no case can be thought of is not clear yet |
| Agreed before the run | Where the result decides between parties, such as a customer and a supplier, have both agree to the procedure before the test, not after its result |
| Who begins | Where a customer accepts the system by the procedure, take the first version or its conditions from the customer, as far as there are any |
| Fail it on purpose | Test each failure the requirements speak of by causing it, such as by pulling a plug, and say when in the course of the work it is caused |
| The whole way | Go in at least one case the way the user goes, from the first touch to the end, with the real devices |
| What is counted | Give a number to what can be counted or measured, such as cards or seconds, in place of "works" |
| What stands in | Say of each stand-in for a real part what a pass does not show for that reason |
| Not as written | Where a step cannot be carried out in the run, have whoever leads the test decide whether it goes on, write down what was done instead, and never count the case as passed by the original step |
| At the site | For an installation, test what the site can spoil, such as the connections, the power, the settings and what was moved there, and do not repeat what the workshop showed |
| Leave no trace | For a test in the place of use, say how data and effects of the test are kept apart from the real ones, and removed |
| By hand or not | You should leave to a tool what it can do and measure better, and keep to people what has to be seen, heard or touched |

## Checks

Check the procedure by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the procedure, complete as Content states |
| Covered | Check that each requirement named has a case that would fail if it were not met |
| Clear result | Check for each case that two people who watch it would give the same answer |
| Can be carried out | Check that someone who did not write it can run it from the page, with what the page says is needed; where in doubt, by a trial |
| Harmless | Check that no step touches real guests, money or data, or endangers anyone, unless the procedure says how that is dealt with |
| State brought back | Check that each case begins from a state that the set-up or the case before leaves |

## Relations

| Work product | Relation to the procedure |
|---|---|
| the system requirements specification | holds the requirements the procedure tests |
| the software test procedure | does the same where software alone is tested |
| the verification plan | says that and when the system is tested, and by whom |
| the acceptance plan | says what is accepted by which criteria, by whom and when, and can name the procedure as the way of finding out |
| the validation procedure | is used where people try whether the system serves them; the procedure tests it against its requirements |
| the test item transmittal report | hands over the system to be tested, with its version |
| the test log | records each run and what was seen |
| the verification report | says from the runs whether the requirements are met |
| the problem report | carries on what failed |
| the installation guide; the installation plan | say how the system is installed and by which criteria it counts as installed; the procedure shows it case by case |
| the traceability record | links each requirement with the case that tests it |

## Example

Where you form the procedure and the project sets no form of its own, read `references/example.md` and follow its form.
