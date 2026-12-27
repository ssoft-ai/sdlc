---
name: cpp-interface-description
description: Describes the interface of a C++ library or component to those who call it - the public headers, what their comments promise, such as failures, lifetimes, ownership and threads, Doxygen comments, deprecation, and what a change of a header breaks in source and in binary form. Use when public headers are documented or their comments reviewed; when a declaration others use is changed, deprecated or removed, or its compatibility, its API or ABI, is in question; when Doxygen reports undocumented members. Not for writing the declarations or the code, nor for comments inside source files.
metadata:
  sdlc-refines: interface-description
  sdlc-level: language-or-tool
---

# Interface description in C++

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

## Purpose

This skill refines `interface-description` for an interface that C++ code offers to other C++ code, such as that of a library: it holds what the language changes in the content, the work and the checks of the description.
The declarations of the public headers with their comments are the description, and take the place of the form and the example of `interface-description`.

## Before the work

1. Where the rules of `interface-description` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

| Situation | File | Enters at |
|---|---|---|
| a declaration that others already use is changed, deprecated or removed | `references/changes.md` | Work |
| the project makes its documentation with Doxygen | `references/doxygen.md` | Work |

## Content

| Element | Carried by |
|---|---|
| Identification | the name of the library, the path its headers are included by, and its version, such as in a constant of a public header |
| Purpose | the comment of the namespace or of the main header |
| Standing | the attribute `[[deprecated]]` with its message; for a new declaration, the version it came with |
| Exchange | the declarations: functions, types, constants, and the macros a user may use |
| Characteristics | the types of parameters and results; the comment, for what they do not say |
| Order and time | the preconditions in the comment: what is called or holds before |
| Errors | the type of the result, `noexcept`, and the comment with each exception and what it means |
| Change | the comment of the namespace or of the main header: what stays between versions, for a program built anew and for one that is not |
| Trying | the example in the comment of the function or the type it shows |

## Work

| Step | What the agent does |
|---|---|
| Place of the comment | Describe a declaration by a comment at it in the public header, not at the definition, as a user of the library may see the header alone |
| Behind an alias | Where the public name is an alias of a hidden type, put the description at the alias |
| What the declaration says | Leave out of the comment what the name and the types say already |
| Values | Say for a parameter and a result what the type leaves open, such as its unit, its range or the meaning of an empty value |
| Null | For a pointer, say whether it may be null and what that means |
| Ownership | Where a type does not show who frees an object, say who does and how |
| Lifetime | For each view, reference, pointer, iterator or stored callable that passes, say how long what it refers to has to live, and which calls end its validity |
| Preconditions | Say what the caller has to ensure, and whether the function checks it or its behaviour is then undefined |
| Failures | Say how each failure is told, and in what state it leaves the objects concerned |
| Threads | Say which calls may run at the same time, on the same object and on different ones |
| Callbacks | For a function the caller passes, say on which thread and how often it is called, and whether it may throw or call back into the library |
| Overriding | For a virtual function a user may override, say what the override has to do and when it is called |
| Templates | Say what a template asks of its parameters that its concept cannot say |
| Stated once | You should state what holds for a whole type or the whole library at that type or the namespace, and at a function only where it departs from it |
| Names not promised | Tell apart what a public header has to show without promising it, such as by a namespace `detail` |
| Leave free what may change | Leave out of a comment what the caller does not need and a later version may change, such as an inner size or lock, or say that it is not promised |
| Promise of compatibility | State whether a user has to build anew for a new version, and where not, for which compilers and settings that holds |

## Checks

| Criterion | What the agent does |
|---|---|
| Alone | Compile a file that includes only the header, with the oldest language standard and with each compiler the description promises; passed without an error or a warning |
| Examples | Compile and run the example of each comment, such as in a test; passed where it does what the comment says |
| Comment and code | Compare each promise of a comment with the definition; passed where the code keeps it on every path, a failure included |
| Former users | For a change, compile the tests and the examples of the former version unchanged against the new headers, and run them; passed where the description promises compatibility and they pass |

## Example

Where you describe a header and the project has none to follow, read `references/example.md` and follow its form.
