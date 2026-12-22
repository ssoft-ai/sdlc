# Death tests

| Step | What the agent does |
|---|---|
| Suite name | End the name of a suite with a death test by `DeathTest`, as the tool runs such suites before those that may start threads |
| Shared fixture | Share a fixture with such a suite through an alias, such as `using QueueDeathTest = QueueTest` |
| Cause | Check a death the code causes on purpose, such as a check that ends the process, never a death from undefined behaviour |
| Removed checks | Check by `EXPECT_DEBUG_DEATH` what a release build removes, such as `assert`, only where the statement is defined without the check, as a release build runs it in the test itself |
| Undefined without the check | Where the statement is not defined without the check, skip the test by `GTEST_SKIP()` in a build without it |
| Exit status | Check an exit status by `EXPECT_EXIT` with `ExitedWithCode`, or `KilledBySignal` where the platform has signals |
| Exceptions | Take no exception of the statement for a death |
| Diagnostic | Check the diagnostic the death prints |
| Empty pattern | Give an empty pattern only where the death prints no diagnostic, as it passes for any crash |
| Pattern | You should match the diagnostic by a substring, such as by `HasSubstr`, as the regular expressions of the tool differ between platforms |
| Regular expression | In a regular expression, use only what the engine of each platform of the tests supports, as POSIX has no `\d`, `\w` or `\s`, and the engine of the tool on Windows lacks much, such as groups, brackets, alternation and repetition counts |
| End of the expression | Put no `$` at the end of a regular expression |
| Special characters | In a regular expression, escape each special character |
| Statement | Put nothing in the statement that returns from it, such as `return`, `ASSERT_*` or `FAIL()` |
| Line of the assertion | Put a death assertion on a line of its own |
| Mocks | Allow a mock alive at the death to leak by `Mock::AllowLeak` where the exit status is checked |
| Side effects | Rely on no effect of the statement in the test, as it runs in a child process |
