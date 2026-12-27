# Tests skipped, disabled, removed or passing only sometimes

## Skipped where it cannot run

- Where a test case cannot run in an environment, have it skip itself there by the means of the tool, on a check at run time of what is missing, and state the reason.
- See that the test case does run somewhere, such as in the pipeline; name to the user one that runs nowhere.

## Disabled

- Disable a test case only where that is decided; that it fails is no decision.
- Disable it by the means of the tool, with the reason and, where there is one, the report whose resolution ends it; never turn it into a comment.

## Passing only sometimes

- Count a test case that passes only sometimes as failed, and look for what varies between its runs, such as the clock, the order, a state another test left or a wait that is too short.
- Where the cause lies in the test item, report the defect and leave the test case as it is.
- Do not repeat a test case until it passes, and lengthen no time limit before you know the cause.

## Removed

- Remove a test case only where its requirement no longer holds, or another test case would fail for the same defect.

Tell the user which test cases are skipped, disabled or removed and why, as the run ends well without them.
