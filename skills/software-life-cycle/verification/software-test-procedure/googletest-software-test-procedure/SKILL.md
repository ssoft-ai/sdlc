---
name: googletest-software-test-procedure
description: Writes, changes and runs C++ tests with GoogleTest and gMock - TEST, fixtures, parameterized and typed tests, assertions, matchers, mocks and death tests - so that each test checks what it names. Use when a C++ test file that uses GoogleTest or gMock is created, changed or reviewed; when a mock class, EXPECT_CALL, ON_CALL, a matcher or a fixture is written; when such tests are filtered, repeated, shuffled, skipped or disabled, or pass or fail unexpectedly. Not for tests in another framework, nor for the build of the tests.
metadata:
  sdlc-refines: software-test-procedure
  sdlc-level: language-or-tool
---

# Software test procedure in GoogleTest

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

## Purpose

This skill refines `software-test-procedure` for tests of C++ code written with GoogleTest and its part gMock: it holds what the tool changes in the content, the work and the checks of the procedure.

## Before the work

1. Where the rules of `software-test-procedure` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

| Situation | File | Enters at |
|---|---|---|
| a test uses a mock class of gMock | `references/mocks.md` | Work |
| a test checks that the process ends, such as by `abort` or `exit` | `references/death-tests.md` | Work |

## Content

| Element | Carried by |
|---|---|
| Identification | the test program, with the names of its test suites |
| Test cases | `TEST`; `TEST_F` where they share preconditions; `TEST_P` where the same steps run over values; `TYPED_TEST` where they run over types, `TYPED_TEST_P` where other code names the types; `TEST_P` where implementations are created in different ways |
| Preconditions | the fixture: a class derived from `testing::Test`, created anew for each test |
| Evaluation | the assertions `EXPECT_*` and `ASSERT_*`, with matchers in `EXPECT_THAT` |
| Wrap-up | the destructor of the fixture and of its members |

## Work

| Step | What the agent does |
|---|---|
| Names | Write no underscore in the name of a test suite or of a test, except in the prefix `DISABLED_`, as the names the tool builds from them can collide |
| Names in force | Use the names with `TestSuite`, such as `INSTANTIATE_TEST_SUITE_P` and `SetUpTestSuite()`, not those with `TestCase` they replace |
| Fixture state | Keep the state of a test in the members of the fixture, not in `static` or global objects |
| Set-up | You should set up in the constructor of the fixture and release by its members |
| `SetUp()` and `TearDown()` | You should use `SetUp()` and `TearDown()` where a step needs what a constructor or a destructor does not allow, such as a fatal assertion, `GTEST_SKIP()`, a virtual call or an exception while cleaning up |
| Shared set-up | Share by `SetUpTestSuite()` only what no test leaves changed |
| Going on | Use `EXPECT_*`, and `ASSERT_*` where the test cannot go on after the failure, such as before the access to a value it needs |
| Fatal assertions | Write an assertion that returns, such as `ASSERT_*`, `FAIL()` or `GTEST_SKIP()`, only in a function that returns `void`, neither a constructor nor a destructor |
| Helpers with fatal assertions | Call a helper holding a fatal assertion through `ASSERT_NO_FATAL_FAILURE`, as the assertion leaves only the function it stands in |
| Telling assertions | You should use the assertion or the matcher that prints the values compared, such as `EXPECT_EQ(a, b)`, `ElementsAre`, `UnorderedElementsAre`, `Optional`, `VariantWith`, `Field` or `IsNull`, rather than `EXPECT_TRUE` over an expression |
| Methods in matchers | Use the matcher `Property` only on a type of the project, as a method of another library can change its signature |
| `expected` | Check a `std::expected` by `ASSERT_TRUE(result.has_value())`, with its error streamed into the message by `testing::PrintToString`, before its value, and by `ASSERT_FALSE` before its error, as the tool prints the whole as raw bytes |
| Plain equality | Write a plain equality by `EXPECT_EQ`, not as `EXPECT_THAT(value, "text")`, which passes for a `bool` that is true |
| Printed values | You should give a type of the program that an assertion compares a `PrintTo` or an `operator<<` in the namespace of the type, where the tool prints it as raw bytes |
| C strings | Compare C strings by `EXPECT_STREQ` or `StrEq`, as `EXPECT_EQ` compares their addresses |
| Floating-point results | Compare by `EXPECT_NEAR` with the tolerance of the requirement, and by `EXPECT_DOUBLE_EQ` or `EXPECT_FLOAT_EQ` only a result that must be exact up to rounding, is not 0 and gathers no rounding over several operations |
| Not a number | Where a NaN must equal a NaN, compare by a matcher of the `NanSensitive` family |
| Exceptions | Check the type of an exception by `EXPECT_THROW` |
| Content of an exception | Check the content of an exception by `Throws` or `ThrowsMessage` |
| Reused checks | You should write a check several tests share as a `MATCHER`, with no side effect and no assertion in it |
| Context | You should stream into an assertion what its operands do not show, such as the case that failed |
| Helpers | You should name the call in a helper, and the iteration in a loop, by `SCOPED_TRACE` |
| Parameterized tests | Instantiate each `TEST_P` suite, except one empty on purpose, under a prefix no other instantiation of it has |
| Empty suites | Mark by `GTEST_ALLOW_UNINSTANTIATED_PARAMETERIZED_TEST` a `TEST_P` suite that is empty on purpose |
| Names of values | Where the index does not tell the values of a `TEST_P` suite apart, name them by a name generator |
| Form of such a name | Make each such name unique and of letters, digits and underscores alone, as another name ends the whole program |
| Private members | Where only private members show a result, propose to move them into a class in an internal header |
| `FRIEND_TEST` | Use `FRIEND_TEST` only where the private members cannot be moved into a class in an internal header |
| Source files | Include no source file in a test |
| Skipped tests | Skip a test by `GTEST_SKIP()` with the reason |
| Disabled tests | Where disabling a test is decided, disable it by the prefix `DISABLED_`, not by `#if 0`, so that the runs go on counting it |

## Checks

| Criterion | What the agent does |
|---|---|
| Run | Run the new and changed tests by `--gtest_filter` with the names `--gtest_list_tests` prints, as those of a `TEST_P` or a `TYPED_TEST` hold more than the suite and the test; passed where the output shows each of them as `OK`, as a filter that matches no test passes too |
| Alone | Run each new or changed test alone; passed where it gives the same result |
| Independence | Run the suites the change affects with `--gtest_shuffle --gtest_repeat=100`, or with fewer repetitions where they take too long; passed with no failure in any repetition |
| Failed order | Where an order failed, repeat it by `--gtest_shuffle --gtest_random_seed=<seed>` with the seed the output names |

## Example

Where you create a test file and the project has none to follow, read `references/example.md` and follow its form.
