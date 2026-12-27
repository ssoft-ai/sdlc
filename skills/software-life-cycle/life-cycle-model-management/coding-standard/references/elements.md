# Elements of a coding standard

An element belongs in the standard where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
The settings of a tool hold their elements without any text; the format gets a part of its own only where no tool sets it.
What the code has to work with stands under Language; common definitions, rules for tests, interfaces and qualities such as security get a part of their own where the project has chosen them.
The form leaves out: Storage.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the standard, report an element as missing only by these rules, and hold the standard against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | the standard is kept | its version or date, its state, who decided on it and from when it holds, or where these are seen |
| Scope | always | the languages and the code the standard covers, and the code it leaves out, such as generated code and the code of other parties |
| Language | always | the version of each language, the compilers or the interpreters the code is written for, and the parts of the language or of its library the project does not use, with the reason |
| Compatibility | the code has to work with something the project does not change with it, such as a database system, a platform, existing software or a device | each, with its versions |
| Tools | the project works on the code with a tool, such as a formatter, an analyser, a data dictionary or a modelling tool | each tool with its version, and, where it has them, the file that holds its settings and the command that runs it |
| Names | always | the form of the names of each kind of entity, such as types, functions, variables, constants and files, and the abbreviations admitted |
| Files | always | what a file holds, how it is named and where it stands, and the order of its parts |
| Format | no tool sets the format | the layout of the code, such as the indentation, the length of a line, the spaces and the braces |
| Order of members | the language groups members, such as in a class or an object | the order of the groups and of the members within them |
| Choice of forms | the language gives equal forms for the same thing | the form the project uses, such as for failures, initialization or the declaration of a type |
| Common definitions | the project uses the same data structures, types, classes, messages or codes in several places | those that are standard for it, the error messages and their codes included, and where they stand |
| Interfaces | the interfaces the code provides follow a common form | the standard for each kind, such as with users, with other systems and with devices |
| Qualities | the project sets rules of its own for the security, the performance, the reliability or another quality of its code | each rule |
| Comments | always | what is commented and what is not, the form of a comment, and the form of the documentation of an interface |
| Tests | the tests follow conventions of their own | the names and the layout of the tests |
| Storage | always | where the source code and the object code are kept and how they are obtained, or the reference to the configuration management plan |
| Departures | always | how a departure is permitted and marked in the code, such as by a comment that turns off a check with its reason |
| Existing code | code written before the standard departs from it | which code the standard binds, when the other code is brought in line, what holds where both meet, and how a tool, such as a formatter that runs on saving, is kept from changing it in passing |
