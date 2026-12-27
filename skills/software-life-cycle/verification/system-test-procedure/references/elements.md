# Elements of a system test procedure

An element belongs in the procedure where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
The requirements stand with their cases; people, set-up, test data and dangers under Before you begin; the evaluation, the analysis afterwards and the wrap-up under Passed when.
The form leaves out: Potential problems.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the procedure, report an element as missing only by these rules, and hold the procedure against the form, the rules and the checks of `SKILL.md` as well.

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
