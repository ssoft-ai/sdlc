# Typical C++ coding standard

The example below is the standard of a small telemetry library, kept in its guide for contributors.
Its rules are choices: another project may choose otherwise, and none of them binds before the project adopts it.
Follow its form, and replace the names and the versions with those of the project at hand.

````markdown
# C++ coding standard

Approved by Olga Smirnova, maintainer, on 2026-11-02; earlier versions in the history of this file.

## Scope

The standard covers `include/`, `src/` and `tests/`, and not `third_party/`.

## Language

C++23, built with GCC 12, Clang 19 or Visual Studio 2022, or a later version of each. Failures are returned as `expected`; exceptions of the standard library are not caught except at the entry of the program.

## Tools

| Tool | Settings | Command |
|---|---|---|
| clang-format 22 | `.clang-format` | `git clang-format <base>` for a change; `clang-format -i <files>` for a commit that formats whole files |
| clang-tidy 22 | `.clang-tidy` | `clang-tidy -p build <files>` |

`.clang-format`:

```yaml
BasedOnStyle: LLVM
IndentWidth: 4
ColumnLimit: 100
PointerAlignment: Left
AccessModifierOffset: -4
AllowShortFunctionsOnASingleLine: Empty
IncludeBlocks: Preserve
SpacesBeforeTrailingComments: 2
```

`.clang-tidy`:

```yaml
Checks: '-*,bugprone-*,performance-*,-performance-enum-size,modernize-use-override,readability-identifier-naming'
CheckOptions:
  readability-identifier-naming.ClassCase: CamelCase
  readability-identifier-naming.StructCase: CamelCase
  readability-identifier-naming.EnumCase: CamelCase
  readability-identifier-naming.ConceptCase: CamelCase
  readability-identifier-naming.FunctionCase: lower_case
  readability-identifier-naming.VariableCase: lower_case
  readability-identifier-naming.ParameterCase: lower_case
  readability-identifier-naming.EnumConstantCase: lower_case
  readability-identifier-naming.NamespaceCase: lower_case
  readability-identifier-naming.MemberCase: lower_case
  readability-identifier-naming.MacroDefinitionCase: UPPER_CASE
  readability-identifier-naming.PrivateMemberCase: lower_case
  readability-identifier-naming.PrivateMemberSuffix: _
```

## Names

| Entity | Form | Example |
|---|---|---|
| type, concept | `CamelCase` | `FrameReader` |
| function, variable, constant, static data member, enumerator, namespace | `lower_case` | `parse_frame`, `max_payload_size` |
| private data member that is not static | `lower_case_` | `payload_` |
| macro | `UPPER_CASE` with the name of the library | `TELEMETRY_EXPORT` |
| file | `lower_case` after its main type or function | `frame_reader.h` |

## Files

A library has these folders; with more than a package, each package has its folder below `telemetry/` and `src/`:

```text
include/telemetry/frame.h      a public header
src/frame.cpp                  its definitions
src/private/buffer_p.h         a header source files share, never installed
tests/frame_test.cpp           its tests
```

A header is named `.h`, a source file `.cpp`. A header holds, in this order:

1. `#pragma once`;
2. the includes it needs;
3. the namespace with the declarations;
4. the specializations of `std` templates for its types;
5. the bodies of its `inline` functions and templates, by qualified name.

A source file holds, in this order: its own header, the other includes, the unnamed namespace, the definitions by qualified name outside the namespace, such as `telemetry::Frame telemetry::read_frame() { ... }`.

- An include path starts at `include/`: `#include <telemetry/frame.h>`; only a private header stands in quotes; no path holds `.` or `..`.
- The includes stand in blocks: the own header, the project, other libraries, the standard library.
- A header holds the body of a function that is no template and not `constexpr` only up to 10 lines, and no body inside a class.
- No namespace stands above that of the library.

## Order of members

`public`, `protected`, `private`. In each: types and constants, then functions, then data.
Functions: those that create an object, constructors and assignments, the destructor, the others.

## Choice of forms

| For | The form |
|---|---|
| initialization | braces at the declaration, `int count{0};`, except where they choose a constructor from a list: `std::vector<int> v(n);` |
| `auto` | where the initializer shows the type, and for iterators and lambdas; the type where it tells a unit or an owner |
| `constexpr` on a function | where a constant expression calls it |
| an object that can be absent | `optional`, with `reference_wrapper` for a reference; no raw pointer in an interface of the library |
| the error type of `expected` | declared in the class whose function returns it, or beside a free function |
| a result left unused on purpose | `std::ignore = f();` |
| a constraint | a named concept, `template <Frame F>` or `Frame auto`, never `requires requires`; the concept stands with the types or the algorithms that use it |

## Comments

- A comment says why, where the code cannot say it.
- Each public declaration has a Doxygen comment `///`: what it does, and each failure it returns.

## Tests

- A suite is named after its subject with `Test`, a test after the condition and the outcome: `TEST(FrameTest, RejectsTruncatedHeader)`.
- The value under test stands first: `EXPECT_EQ(actual, expected)`.
- Names of gMock come in by `using ::testing::Return;`, not by `using namespace ::testing;`.

## Storage

The code is kept in this repository, the libraries built from it in the package registry of the project.
The code is obtained by a clone of this repository, a library from that registry.

## Departures

A check is turned off for a line with its reason: `// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): the order is that of the protocol`.

## Existing code

The standard binds new and changed lines.
A file is formatted as a whole only in a commit that changes nothing else.
````
