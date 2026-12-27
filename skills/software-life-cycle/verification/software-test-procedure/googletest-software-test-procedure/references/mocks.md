# Mocks of gMock

| Step | What the agent does |
|---|---|
| Declaration | Declare a mock method by `MOCK_METHOD` with the specifiers of the method it stands for, and with `override` where it overrides one, so that the compiler reports a difference |
| Types with a comma | In `MOCK_METHOD`, put a type with a comma in it in parentheses |
| Passing the mock | Give the mock to the test item through its constructor, through a template parameter where the methods are not virtual, or as a `MockFunction` where the collaborator is a function |
| Supplied results | Where the test does not evaluate a call, give the mock its result by `ON_CALL` |
| Evaluated calls | Use `EXPECT_CALL` only for a call the test evaluates |
| Order of set-up | Set every expectation before the test item can call the mock |
| Test item in the fixture | Where the fixture holds the test item, set expectations in no test of it, or create the test item in the test |
| Arguments | Match by `_` an argument the requirement does not name |
| Uninteresting calls | You should wrap a mock in `NiceMock` |
| Call that must not come | Where a test shows that a call does not come, expect it with `Times(0)`, as a mock without an expectation lets it pass |
| Strict mocks | You should wrap a mock in `StrictMock` only where a call the test does not expect must fail it |
| Bare expectations | Add no bare `EXPECT_CALL` against the warning of an uninteresting call, as it expects a call |
| Number of calls | Leave out `Times()` where the actions give the number |
| Number above the actions | Give `Times()` no number above that of the actions unless the default result is meant for the rest |
| General and specific | Write the general expectation before the specific expectation, as the tool tries the latest first |
| Series of calls | Where expectations on the same method follow each other, use `InSequence` or `RetiresOnSaturation()`, as a used-up expectation stays active |
| Order of calls | Require an order of calls only where the requirement does, a whole order by `InSequence` and a partial order by `Sequence` objects or `After()` |
| Changing results | Where a result changes between calls, use a lambda or `ReturnPointee`, not an expression such as `n++` in the argument of `Return`, as that is evaluated at the definition alone |
| Verification | Have each mock destroyed before the test ends, as its expectations are verified then |
