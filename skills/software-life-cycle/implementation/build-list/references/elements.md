# Elements of a build list

An element belongs in the list where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
The elements of the system stand under Taken in, the tools and the settings under Set and built with, the time, the run and the log below the title, what was left out under Otherwise than before.
The form leaves out: Composition.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the list, report an element as missing only by these rules, and hold the list against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what was or is to be built, with its version and an identifier that belongs to this build alone, such as a digest or the number of the run; and whether the list sets a build or records one |
| Parts | always | each part the build is put together from, such as a program, a library, a package or an element of the system, with its version, or the file at its version that lists them |
| Composition | the build is made up of parts that are built themselves | which part goes into which |
| Elements of the system | the build needs more than the sources of the program | each with its version, such as settings, libraries of macros or templates, databases and their changes, and scripts that control the run |
| Sources | always | for each kind of part the library, the repository or the registry it was taken from |
| Results | always | what the build gives, each with its name and what tells it from another, and the library or the place it goes to |
| Order | the parts have to be built or put together in an order | the order, with what each step needs from the one before; or the script at its version that holds it |
| Settings of the build | a setting can change the result | each with its value, such as a switch, a version set from outside or the platform |
| Tools | always | what built it, with its version, such as a compiler, a builder or the machine of the pipeline |
| Build | the list records a build | when it was built, by which run or by whom, and where the log of it is |
| Left out | something one would expect in the build is not in it | what, and why |
| Differences | the build differs from the one before in more than the sources of the program | which parts, tools or settings changed |
