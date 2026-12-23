---
name: cmake-implementation-procedure
description: Writes, changes and runs builds with CMake - CMakeLists.txt, presets, options, dependencies, the registration of tests in CTest, install rules and packages - so that a build gives the same result elsewhere and shows its failures. Use when a CMakeLists.txt, a .cmake file or CMakePresets.json is created, changed or reviewed; when a CMake project is configured, built, tested by ctest, installed or packaged; when a build has the wrong type or flags, an option has no effect, a dependency is not found, ctest finds no test or runs an old program, or an installed package works only on the machine it was built on. Not for the code that is built, nor for the content of its tests.
metadata:
  sdlc-refines: implementation-procedure
  sdlc-level: language-or-tool
---

# Implementation procedure in CMake

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

## Purpose

This skill refines `implementation-procedure` for elements built with CMake, their tests run by CTest and their installation included: it holds what the tool changes in the content, the work and the checks of the procedure.

## Before the work

1. Where the rules of `implementation-procedure` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

| Situation | File | Enters at |
|---|---|---|
| what is built is installed, packaged or found by another project through `find_package` | `references/package.md` | Work, Checks |

## Content

| Element | Carried by |
|---|---|
| Environment | `cmake_minimum_required`, `target_compile_features` and `find_package` with a version; the generator and the compiler in a preset, or in the description where the user chooses them |
| Steps | the presets of `CMakePresets.json` for configuring, building and testing, with the commands that call them |
| Variants | a preset for each |
| Configuration | `option()` or `set(... CACHE ...)`, with the text that says what the value changes |
| Packaging | the `install()` rules, and `VERSION` in `project()` |

## Work

| Step | What the agent does |
|---|---|
| Oldest version | Give `cmake_minimum_required` a version that has every command, variable and preset format the build uses, as the newer CMake at hand does not show the mistake |
| Build folder | Build in a folder of its own that version control ignores, such as `build/debug`, never in the source folder |
| Type at configuring | With a generator such as Ninja or Makefiles, name the build type by `CMAKE_BUILD_TYPE` when configuring |
| Type at building | With a generator that holds several configurations, such as Visual Studio or Ninja Multi-Config, name the build type by `--config` when building and installing, as it takes no notice of `CMAKE_BUILD_TYPE` |
| Spelling of the type | Check the spelling of `CMAKE_BUILD_TYPE` against the types CMake and the project define, such as `Release`, as an unknown one builds without optimization and without a message |
| What depends on the type | Make a setting depend on the type by a generator expression, such as `$<$<CONFIG:Debug>:...>`, not by `if(CMAKE_BUILD_TYPE ...)`, which does not hold with several configurations |
| Values of the user | In the project itself, set no variable the user gives by `-D`, such as `CMAKE_CXX_FLAGS` or `CMAKE_BUILD_TYPE`, by a plain `set()`, as it replaces the value of the user without a message |
| Settings of a target | Give flags, definitions, include folders and libraries by the commands of the target, such as `target_compile_options`, with `PRIVATE`, with `PUBLIC` only for what those who link to it need too, and with `INTERFACE` for a library without sources |
| Warnings as errors | You should ask for warnings as errors by `CMAKE_COMPILE_WARNING_AS_ERROR` in a preset, not by a flag in `CMakeLists.txt`, so that another compiler can still build the sources |
| Warnings of others | Where the project asks for warnings as errors and takes in the sources of others, set `CMAKE_COMPILE_WARNING_AS_ERROR` to `OFF` for them, as a warning in them ends the build too |
| Source files | You should name each source file, as a file added to a folder read by `file(GLOB)` without `CONFIGURE_DEPENDS` is not built until CMake runs again |
| Generated files | Name each file a command of `add_custom_command` reads in its `DEPENDS`, or in a `DEPFILE` the command writes, as a change of another does not run it again |
| Commands while configuring | Give `execute_process` `COMMAND_ERROR_IS_FATAL ANY` or evaluate its `RESULT_VARIABLE`, as configuring goes on after a failure |
| Values that change by themselves | Read a value that changes without a change of a file of the build, such as the current commit, in a step that runs in every build, such as `add_custom_target(... ALL)`, as one read while configuring, or by a command whose output is there already, stays |
| Sources without a repository | Have the build go through where `git` or the folder `.git` is missing, such as in an archive of the sources, with a value that says so |
| Needed dependencies | Write `REQUIRED` in `find_package` for what the build cannot do without, as configuring goes on without it |
| Fetched dependencies | Name what `FetchContent` or `ExternalProject` fetches by a full commit hash or an archive with `URL_HASH`, not by a branch or a tag |
| Options of a dependency | Where a project taken in by `add_subdirectory` or `FetchContent` asks for a CMake older than 3.13 and you set its options by a plain `set()`, set `CMAKE_POLICY_DEFAULT_CMP0077` to `NEW` before it, as it otherwise puts its default in place of yours on the first run |
| Cached values of a dependency | Where such a project asks for a CMake older than 3.21 and keeps the value by `set(... CACHE ...)`, set `CMAKE_POLICY_DEFAULT_CMP0126` to `NEW` too |
| Registering tests | Call `enable_testing()` in the topmost `CMakeLists.txt`, before the folders of the tests, as `ctest` finds no test in the build folder otherwise |
| Tests one by one | You should register the tests of a program one by one where the framework allows it, such as by `gtest_discover_tests`, as `add_test` counts the whole program as a test |
| Libraries of a test | Where a test program on Windows needs a shared library of the build, put both into the same folder, such as by `CMAKE_RUNTIME_OUTPUT_DIRECTORY`, as `gtest_discover_tests` starts the program while building |
| Own presets | Put what holds only on the machine at hand into `CMakeUserPresets.json`, and keep this file out of version control |
| Several parents of a preset | Name first in `inherits` the preset whose value is to hold, as the earlier wins |
| Changed default | Where the default of an option or a cached value in `CMakeLists.txt` was changed, configure with `--fresh`, as an existing build folder keeps the value of its first run |
| Another compiler | Configure for another compiler or toolchain in a new build folder or with `--fresh`, giving every option again, as an existing folder keeps its compiler without a message or drops the options given before |
| Building before testing | Build before each run of `ctest`, as it runs the programs that are there and builds none |

## Checks

| Criterion | What the agent does |
|---|---|
| From clean | Configure, build and test in a new build folder; passed where each command ends with 0 |
| Options taken | Read the output of the configuring; passed where each variable it names as not used is one the project need not read, as a misspelled option gives only this warning |
| Flags | Where a flag or the build type was changed, read the commands by `cmake --build <folder> --clean-first --verbose`, as a build with nothing to do shows none; passed where they hold what was meant |
| Tests run | Run `ctest --no-tests=error --output-on-failure`, with `-C <type>` where the generator holds several configurations; passed where it ends with 0 and counts the tests expected, as `ctest` ends with 0 where it finds none |
| Nothing left to do | Where a generated file or a custom command was changed, build again without a change, then after a change of an input; passed where only the second does the step |

## Example

Where you form the build of a project or change its structure and the project has none to follow, read `references/example.md` and follow its form.
