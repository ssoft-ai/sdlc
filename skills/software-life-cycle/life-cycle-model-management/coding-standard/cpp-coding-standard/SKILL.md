---
name: cpp-coding-standard
description: Forms and keeps the coding standard of a project in C++ - file extensions, order within headers and source files, names, order of class members, forms of initialization, auto, failures and constraints, library folders -, with the settings of clang-format, clang-tidy and the compiler warnings that enforce it, and a typical standard to adopt. Use when the C++ code style of a project, a .clang-format or a .clang-tidy file is written, adopted, changed or found missing. Not for the rules that keep C++ code correct in any project.
metadata:
  sdlc-refines: coding-standard
  sdlc-level: language-or-tool
---

# C++ coding standard

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

## Purpose

This skill refines `coding-standard` for code in C++: it holds the choices the language leaves to a project and the tools that enforce them.

## Content

| Element | Carried by |
|---|---|
| Language | the C++ standard the build sets, and the parts of C++ and of its library the code does not use, such as exceptions or run-time type information |
| Tools | `.clang-format` for the format, `.clang-tidy` for the names and the checks, and the build for the warnings |
| Names | the options of the check `readability-identifier-naming` in `.clang-tidy` |
| Files | the extensions, the guard of a header, the order within a header and a source file, the folders of a library, and the form of an include path |
| Order of members | the order of the access parts, and of types, functions and data within them |
| Choice of forms | the form chosen where C++ gives equal forms for the same thing, such as for a failure, an initialization, an object that can be absent, a constraint, or the place of `auto` or of a function body |
| Departures | `// NOLINTNEXTLINE(<check>): <reason>`, and `// clang-format off` around code laid out by hand, such as a table |

## Work

| Step | What the agent does |
|---|---|
| Failures | Establish before the other choices whether the project uses exceptions, as the forms of construction and of results follow from it |
| Style as a base | You should take a style clang-format knows by `BasedOnStyle` and set only what differs from it |
| Version | State the version of clang-format, as versions lay out the same code differently |
| Included order | Where the tool sorts the includes, set it so that the own header of a source file stays first |

## Checks

| Criterion | What the agent does |
|---|---|
| Format | Run `clang-format --dry-run --Werror` on the code the standard binds, with `--lines=<first>:<last>` where that is a part of a file; passed with the exit status 0 |
| Settings of the analyser | Run `clang-tidy --verify-config`; passed where it reports no unknown check or option |

## Example

Where you form the standard and the project has none to follow, read `references/example.md` and follow its form.
