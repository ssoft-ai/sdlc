---
name: source-code
description: Forms and keeps the source code of a software element - the instructions and data definitions of its units in a programming language -, what it holds, its states from draft through check, code review and baseline to retirement, how it is checked, and a typical form of it. Use when the code of a unit, a module or a database schema is written or changed and what it must hold, its organization, layout or comments, its handling of errors, resources, threads or untrusted input, or its conformance to the coding standard is in question; when code is checked, reviewed, merged into the branch the project releases from, held by a code freeze, superseded or retired; when its state is in question. Not for the unit tests, the build list or the package, nor for designing the units.
metadata:
  sdlc-refines: implementation
  sdlc-level: work-product
---

# Source code

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `implementation` for its work product, the source code - "the code" below.
A module below is a part of the program the other parts use only through its interface, such as a library, a package or a service.

## Purpose

The code makes the software do what is required, and tells the next person who changes it what holds and where.

## Before the work

1. Where the rules of `implementation` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, read the file before going on.

| Condition | File |
|---|---|
| other code of the program, or a process using the same data, can run at the same time as this code or between its steps, or the code waits for an event outside the process, such as in a thread, an asynchronous function or an event handler | `references/concurrency.md` |
| the code takes data from outside the process, puts data into a text that is interpreted, such as a command, a query or markup, or protects something from those not entitled to it, such as by a secret, cryptography or a restriction of access | `references/security.md` |
| you form the code of a new part, and neither the project nor the skill of the language shows a form for it | `references/example.md` |
| an agreement, a standard or the user asks what the code has to hold | `references/elements.md` |
| the work reviews, baselines, supersedes or retires a version of the code | `references/states.md` |
| a change in the code reaches another document, or a change elsewhere reaches the code | `references/relations.md` |

## Workflow

1. **Read.**
   Read the rules of the project on code, the documents of the domain and the architecture, those in the folders of the changed files included, and the code around the place.
   Where the accepted design or a rule of the project disagrees with a rule of this skill, follow the design or the project; do not take existing code that breaks a rule, or a check turned off in the build, for such a rule.
2. **Find the place.**
   Make the change where the architecture puts it, and where that is open, in the module that keeps the data or decides the behaviour, not where the work happened to enter the code.
   Put a new file beside the files of its kind.
3. **Write the rule.**
   Write what is decided, with every answer it can give, so that it can be run without what lies outside the program or varies between runs, such as storage, network, display, the clock or chance.
4. **Connect it.**
   Let what stores, sends and shows call it, and hold no part of the rule themselves, other than a guard on stored data.
   Have every way that leads to the same act go through the same rule.
5. **Read it through.**
   Read the finished change as somebody who did not write it, by the rules and the checks below.
   Take out what it leaves unused or commented out, and what was added only to find a fault.
6. **Tell.**
   Tell the user each interface changed, each dependency added and each check that was not run.

## Rules

They hold for the code the work writes or changes.

### The change

- Leave the code the work neither writes, changes nor draws in, and its behaviour, as they are.
- Take into the change each call of an interface it changes, and the existing code without whose change it would break a rule of this skill or work wrongly, such as a defect in code it relies on.
- Search the project, its libraries and the standard library for what the work needs, and use what is there unless a reason you state speaks against it.
- Where the cause of a defect stands in shared code, correct it there rather than in each place the defect shows.
- Add nothing the work does not need, such as an option, an abstraction or a dependency.
- Take what is used outside the project as what others rely on, such as the interface of a distributed library, a format of stored data or an exchange protocol.

### Values and state

- Pass structured data inside the program as a structure, not as text.
- Carry a value with a unit, such as a duration or a size, in a type of the language or of the project that the translator or an analysis tool tells apart from a plain number, or, where the language can define none, name the unit in the name of the value.
- You should give the identifier of a domain entity a type of its own that the translator or an analysis tool tells apart from a plain value.
- You should pass values that describe a concept together, such as the ends of a range, as a structure.
- Where a call takes values of the same type whose order matters, make a swap visible to the translator or the reader, such as by types of their own or by naming the arguments in the call.
- Where a call does not show what an argument means, such as `true` for a mode, you should make it visible in the call, such as by a type with named values or by naming the argument.
- You should choose a construct the translator or an analysis tool checks over a construct checked only at run time.
- Check at run time what no tool checks before it, such as whether a value has the type it is cast to.
- Do not turn off a check of the translator or an analysis tool to hide an error it reports.
- Leave no new warning of the translators and the analysis tools the project uses.
- Make sure that a value fits the type a conversion or a calculation gives it.
- Write explicitly a conversion whose loss is intended.
- Check a floating-point result that can be infinite or no number, such as a quotient by a value that can be zero, before its use.
- Handle each input that can occur as the requirements state, such as an empty or a missing one and a value at a limit.
- Validate a value where it enters the module.
- Signal an invalid value as a failure rather than replace it with a default.
- You should pass a validated value on as a type that cannot hold an invalid value, such as a port rather than a number.
- Where the type of a parameter does not express a requirement on it, check the argument at the start of the function, not by an assertion a release build removes.
- Where the code distinguishes the members of a closed set, such as the states of an object or the results of a call, let no member pass unhandled or be taken for another.
- Where the code handles every member of a closed set, use a construct whose completeness a tool checks, with no default branch that hides a member added later.
- Where a tool checks only through a last branch that the code handles every member of a closed set, write that branch so that the tool reports a member reaching it.
- Where the code handles every member of a closed set and there is no construct whose completeness a tool checks, have an unhandled member fail at run time.
- Create an object in a step after which it is consistent and each of its operations works, or, where a framework fills it, keep it consistent after each step.
- Read data another object owns from its owner, or update the copy and every value computed from it whenever the owner changes the data.
- Have an operation that runs over time work with the object it started with, not with what is current later, such as a selection.
- You should make immutable the data the code does not change.

### Failures and resources

- Signal each failure to the caller in the form the module uses, and so that the caller cannot overlook it, such as by an exception or by a result a tool reports as ignored.
- In a new module, choose the form of failure before writing the code.
- In a new module, signal every failure in the form chosen for it.
- Express an absent result by a type that cannot be read without a check, or, where the language has none, by the form whose missing check a tool finds, never by a special value.
- Where the form of a failure carries details, name in it the operation and the value it failed on, except what its readers must not see, such as a secret or personal data.
- Catch only the kinds of failure the code handles or converts to the form of the module.
- Keep the cause of a failure converted to another.
- Where a failure can pass no further, such as in an event handler, at the entry of a thread or in a task nobody awaits, catch every kind except what is no failure, such as a cancellation or a request to end the process.
- Record a failure caught in its last place with its context.
- Where a failure cannot cross a boundary, such as that to code in another language, return it in the form of the boundary.
- Where the entry of a process catches every failure, end the process with the exit status of a failure.
- Leave the data and the objects consistent after a failure.
- Give a limit to what grows while the program runs, such as a cache, a queue or a log.
- Release each resource by a construct that runs on every path that leaves its use, or, where the language has none, by a release section every path leads through.

### Modules and interfaces

- Keep a name internal to its module or type unless code outside uses it or the work requires it.
- Use no internal part and no internal type of another module.
- Keep a type of the contract of a module, such as its error, in that module.
- Keep the dependencies among modules free of cycles.
- Where modules would depend on each other, break that mutual dependency, such as by moving the shared part below them, moving the part that uses each of them above them, or calling through a callback or an interface.
- You should put in a file or a module what serves the same purpose and changes together.
- You should reuse the implementation of another type through a member rather than by inheritance.
- Where the design divides the program into domains, use no type of a domain inside another.
- Where the design divides the program into domains, translate between them by an adapter.
- You should keep a type several domains use in the same meaning, such as a unit, in a module they share.
- You should keep a construct bound to a platform behind a function or a type named for what it does.
- Pass to a function the data and the services it needs as parameters or as the state of its object.
- Add no global or static object that can change, except an object the code only writes to, such as a logger, and what the language or the framework gives no other means for, such as data an interrupt handler shares.
- Where the code needs an existing global object that can change, read it in a caller that already reads it, or else in the outermost caller the change touches, and pass it down from there.
- You should return a result as a value, or as a structure with named fields, rather than write it to a parameter.
- You may change a parameter the function also reads, such as a stream, as that is no result.
- Keep a fact or a piece of logic in a place that all code needing it uses.

### Clarity

- You should name a concept, a literal that stands for it included, by the term the domain and the existing code use for it.
- Name a function after everything it does, so that no effect of a call is hidden.
- Where the language lets functions share a name, give the same name only to functions that do the same.
- You should leave a function as soon as an exceptional case is known, keeping its main path free of nesting.
- You should declare a name where it is first needed, in the smallest scope that serves it.
- You should give a name its value where it is declared.
- You should leave out work the result does not need, such as repeating a search in a loop, searching by iteration where a lookup by key fits, or querying each element apart where a query gets them all.
- You should make code harder to read for the sake of speed only where a measurement shows the gain.

## Checks

1. Take each rule of the requirements: it stands in a place of its own, and no way into the module goes round it.
2. Take each act whose steps have to happen together: where it breaks off halfway, all of it holds or none.
3. Take each fact that has to be changeable without a new version, such as a price: it is data, not a constant.
4. Ask what the change does to what is kept already, such as records without a new field.
5. The project builds, its checks pass, and the tests were run on the finished code.
6. Nothing used outside the project is changed beyond what the request or a decision names.
