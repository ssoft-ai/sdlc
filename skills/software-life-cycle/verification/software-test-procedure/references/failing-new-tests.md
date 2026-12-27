# A new test case that fails on the test item unchanged

These rules hold where a new test case fails and the work makes no change that is to make it pass.

- Check its expected result against the requirement, or what else states the behaviour, before you change anything.
- Where the expected result does not follow from it, correct the test case, and see the corrected one fail by a small change of the test item, as `SKILL.md` asks.
- Where the expected result is confirmed, keep it: do not turn it into what the test item does, and do not weaken the evaluation.
- Report the defect, with the requirement, what the test item does instead, and any assumption the expected result rests on.
- Tell the user that the next run fails by this test case, and what that stops, such as a release.
- Leave to a decision how the test case enters the baseline, such as together with the correction, or marked by the means of the tool as failing for the defect reported.
