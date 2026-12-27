# Elements of an installation guide

An element belongs in the guide where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
Obtaining, the settings needed, secrets, protection and the check are steps of Install; the version of the guide is that of the means the project keeps it in; where the product can be installed in part, or takes over data of another system, that gets steps of its own after Install.
The form leaves out: Components.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the guide, report an element as missing only by these rules, and hold the guide against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | the guide is kept | its version, as the means the project keeps it in identifies it, such as a revision of its version control, and who approves it where an approval is required |
| Scope | always | the product and its versions the guide is for, the environments it covers, and the kinds of installation, such as a new one or an upgrade |
| Requirements | always | what has to be there before the first step, such as hardware, an operating system, other software with its versions, and the rights of the person who installs |
| Components | the product is delivered in several components, programs or documents | each, with what it is for, such as a program that initializes, generates, converts or checks the system, or a document for its users |
| Obtaining | always | where the product is obtained, and, where the means of installing does not check it, how one tells that it is the genuine one, such as by a checksum |
| Steps | always | each step in its order, as a command that can be run or an action that can be done |
| Parts | the product can be installed in part | which parts there are, and the steps each takes |
| Settings | the product has to be configured to work | each setting needed, with its meaning, its default and an example of a value |
| Secrets | a step takes a secret, such as a password or a key | how the secret is made or obtained and where the product reads it, never a value to be used as it stands |
| Start and stop | the product keeps running after its installation | how it and its database are started and stopped, and whether it starts again by itself |
| Check | always | how one tells that the product works, with the result expected |
| Upgrade | a version can be installed over an earlier one | from which versions, the steps that differ, what happens to the data, and for a conversion of them how long it takes, whether it may be broken off, and how one sees that they are complete |
| Conversion | data or settings of another system are taken over | what is taken over, how, and how one checks that it is complete |
| Way back | an installation or an upgrade can fail after it has changed something | what is saved before the first change, how the state before is restored, and the step after which it cannot be |
| Removal | the installation leaves something after it is removed, such as data | how the product is removed, and what stays |
| Known problems | a step is known to fail, or the product has a limit that shows itself at the installation | how it shows itself, and what to do |
| Protection | the product, newly installed or upgraded, can be reached or misused by others until something is done | what to do before it is opened to them |
| Help | the reader may need someone beyond the guide | where to ask, what to send, and what to take out of it first, such as a password in a log |
