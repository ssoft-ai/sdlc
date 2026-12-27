# Elements of an implementation procedure

An element belongs in the procedure where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
The version is that of the version control the procedure is kept in, and is not written into it; who approves it stands there too, where an approval is required.
Hardware to be set up stands under You need, the readiness for operation under Good when, the variants under What can be set, the packaging and who performs a step under What others do.
Where the result has to be the same each time, remove what makes it differ, such as a time stamp or the order of files, or name it.
The form leaves out: Build environment, Records.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the procedure, report an element as missing only by these rules, and hold the procedure against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | the procedure is kept | its version, as the means the project keeps it in identifies it, such as a revision of its version control, and who approves it where an approval is required |
| Scope | always | what the procedure makes, for which platforms or variants, and from which inputs, such as a repository at a commit |
| Environment | always | what has to be in place before the first step, such as the tools with the versions the build works with, the settings, and the access to a package registry |
| Build environment | the project keeps an environment that builds what it delivers, such as a build server | its parts and how they connect, and who may change it, its settings and its results |
| Hardware | the element is hardware, or is built for hardware that has to be set up for it | how the hardware is configured, such as its parts, its connections and its settings |
| Steps | always | each step in its order, as a command that can be run or an action that can be done |
| Result | always | what the build gives, where it stands, and how one tells that it is good, such as an exit code, a file or a check to run |
| Readiness for operation | the element goes into operation as the procedure leaves it | how one tells that it is ready |
| Variants | the element is built in different ways, such as for debugging and for release | what differs in the steps and in the result, and when each variant is used |
| Configuration | a value supplied to the build changes its result | each such value, with what it changes, its default and where it comes from |
| Secrets | a step needs a secret, such as a signing key | which secret, who or what holds it and how the step receives it, never its value |
| Packaging | the result is packaged or stored | the form of the package, how its version is set, where it is stored and who may put it there |
| Known failures | a step is known to fail in a way its message does not explain | how the failure shows itself, its cause and what to do |
| Performed by | a step is not for everyone who builds, such as a signing or a publication | who or what performs it |
| Records | the project keeps records of its builds | what is recorded of a build and where, such as the log and the build list |
