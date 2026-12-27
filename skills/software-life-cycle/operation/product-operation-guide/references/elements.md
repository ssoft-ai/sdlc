# Elements of a product operation guide

An element belongs in the guide where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
The alarms stand in the headings of the failures; start, stop, backup, restore, modes and putting into operation are parts of their own where they are done by hand; dangers stand at their step.
The form leaves out: Overview, Environment, Conditions.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the guide, report an element as missing only by these rules, and hold the guide against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | the guide is kept | its version, as the means the project keeps it in identifies it, such as a revision of its version control, and who approves it where an approval is required; and, where its readers worked by the version before, what they are used to and must no longer do |
| Scope | always | the system and its versions the guide is for, and the environments it covers |
| Overview | the operator has to know how the system is built to act on it | its parts, what each depends on, and where each runs |
| Environment | the system needs something of the place it runs in | what has to be there, such as hardware, a platform, a network or a condition of the room |
| Access | a step needs an access, a right or a tool | which, and how it is obtained, never the secret itself |
| Criteria for operational use | releases are admitted to operation by them | each criterion, and how one tells that it is met |
| Putting into operation | the operator puts the system into operation | what is prepared, the steps in their order, and how one tells that the operation can begin |
| Normal state | always | how one tells that the system works, with the values expected |
| Watching | the system is monitored | what is watched and where it is seen, and the limits at which an alarm is raised |
| Regular work | something has to be done at intervals or on an occasion, such as renewing a certificate | each such work, with when it is done, its steps and how one tells that it is done |
| Start and stop | an operator starts, stops or restarts the system or a part of it | the steps, their order, and what the users notice |
| Failures | always | for each failure known or alarm raised: how it shows itself, the steps, how one tells that it is over, and what to do where the steps do not help |
| Backup and restore | the system holds data that cannot be made again | what is saved, when and where to, the steps of restoring it, how long that takes, and what is lost |
| Modes | the system can run with a part switched off or in a special way | each mode, when it is chosen, how it is entered and left, and what does not work in it |
| Dangers | a step can destroy data, interrupt the service or harm someone | at that step and before its command, what can happen, and who has to agree where someone has to; where the command can show first what it would do, that form before the one that does it |
| Contacts | the operator may need more than the guide holds | who is asked or what is read, such as the answers to frequent questions, for what, and how it is reached |
| Conditions | a warranty, a certification or a safety norm the records name bears on the operation | what the operator keeps to, and how a part is replaced |
