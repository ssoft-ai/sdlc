# Finding the cause of a failure

These rules add to the analysis and the response of `references/problems.md` where the cause of a failure is sought or a failure is corrected.
The process that owns the product makes the correction.

## Responding to incidents and problems

Outcomes served: evaluations performed, results provided.

Where a rule of the project on defects and their correction disagrees with a rule of this file, follow the rule of the project.

| Step | What the agent does |
|---|---|
| Failure as reported | Take from the report each fact on the failure as it stands there, such as the message, the input, the steps, the version, the expected and the actual result |
| Reproduction | Before changing the product, reproduce the failure by the smallest run that shows it |
| Same failure | Before changing the product, compare what the run that reproduces the failure shows with the report |
| Kept run | Keep the command of the run and its output |
| Slowness | Where the failure is a limit exceeded, such as of time or memory, measure the quantity the requirement limits, on the build and the data of the report |
| Not reproduced | Where the failure does not appear, bring the conditions of the run closer to those of the report, such as the version, the input, the configuration, the libraries, the time zone, the hardware and the data |
| Experiments on conditions | Where the failure does not appear, try the experiments of the table below |
| Never reproduced | Where the failure does not appear after these attempts, leave the product unchanged |
| Report without a reproduction | Where the failure does not appear after these attempts, report what was run, seen and ruled out, and ask for the facts missing |
| Change without a reproduction | Where the user decides on a change though the failure was never reproduced, say that it corrects no confirmed defect |
| Origin | Follow the wrong value or state back from the symptom to the place where it first becomes wrong |
| Boundaries | Where the failure passes through components, record what enters and leaves each |
| First wrong boundary | Where the failure passes through components, look for the cause in the component the data come from at the first boundary where they are wrong |
| Regression | Where an earlier version worked, find the change that brought the failure by running the reproduction on the versions between, outside the user's working copy, halving the range each time |
| Change found | Look for the cause in the change that brought the failure and in the older code it affects, such as code it starts to use or code that uses what it altered |
| Regression that comes and goes | Where the failure comes and goes, run the reproduction on each version many times more than it took to appear before counting the version as working |
| Changed surroundings | Look also at what changed around the product since a version that worked, such as the libraries, the tools and the configuration |
| Comparison | You should compare the failing part with a part like it that works, and take each difference as a possible cause |
| Experiments | Test a possible cause by an experiment that can refute it, changing nothing else in the same run |
| Cause | State the cause as the reason the result is wrong, not as the place it shows |
| Confirmed cause | Confirm the cause: the failure appears with it and not without it |
| No early correction | Propose and make no correction before the cause is confirmed, even where the request asks only for the correction, except an urgent correction or a change the user decides on, named as temporary or as correcting no confirmed defect |
| Correction | Correct the cause where it arises, and take nothing that acts at the symptom, such as a check, a retry or a longer time limit, for its correction |
| Outside values | Where the wrong value is an input the product has to expect, such as from a user, a file, a device or another service, take the missing validation at its entry as the defect |
| Cause in the environment | Where the cause lies in the environment, change no product |
| Correction of the environment | Where the cause lies in the environment, name what is to be put right there |
| Cause at another party | Where the cause lies in a product of another party, such as a library, leave that product unchanged |
| Report to the owner | Where the cause lies in a product of another party, write the report of the defect for its owner |
| Workaround | Call a change of the project's own product that avoids a defect in a product of another party a workaround |
| Regression test | Have a test with the input of the failure fail before the correction and pass after it, or, where no test can show the failure, record the steps and their results before and after |
| Intermittent failure | Where the failure comes and goes, run the reproduction after the correction many times more than it took to appear before |
| Number of runs | Where the failure comes and goes, report the number of the runs made after the correction |
| Failure never seen | Where a failure said to come and go was never seen, say that the runs do not confirm the correction |
| Failed correction | Where the failure remains after a correction, undo the correction and take the cause as not found |
| Stop | Where a second correction has failed or no possible cause is left, leave the product as it was, and ask how to go on |
| Moving failure | Where each correction moved the failure elsewhere, name the design as a possible cause |
| Same defect | Search for the same defect elsewhere in the product and in its other versions in use |
| Defect elsewhere | Correct the same defect found elsewhere where the work covers it, and otherwise report it |
| Versions not checked | Name to the user the versions that are or may be in use and that you did not check for the defect |
| What the defect left | Look for what the defect has left wrong that its correction does not put right, such as a wrong record in use or a wrong message sent |
| Correcting what it left | Where the defect has left something wrong, tell the user a way to find and correct it that the product allows, or that none is known |
| Clean-up | Undo all that the experiments altered, such as added output, changed settings and disabled code |
| Answer | Tell the user what failed, how it was reproduced and what the run showed, the cause with the experiment that confirms it, the correction and why it stands at that place, the test with its failure before and its pass after, the other places and versions in use with the same defect or that none was found, and what the defect left wrong or that nothing was found |
| Answer without a correction | Where the work ends without a correction, tell the user what was run and seen, what was ruled out and how, what each correction tried showed, what is not checked yet, and that the product is unchanged |

| A failure that comes and goes may depend on conditions such as | Experiment |
|---|---|
| timing, such as a race or a time limit | run it many times and under load; add a delay at the suspected place |
| a state an earlier step leaves | run it alone, then after the others and in random order; halve the set of the steps before it until the step that matters is left |
| the environment | set what differs in that of the report, such as the locale, the time zone, the date or a variable; run it where the automated checks run |
| an input only some users have | ask for the input; try the limits, an empty, a very large and a non-ASCII input |

## Failing tests

Outcomes served: evaluations performed, results provided.

| Step | What the agent does |
|---|---|
| Test or product | Where a test fails after a change, establish by the requirement the test checks where the fault lies, such as in the test, the product or the environment, before changing any of them |
| No requirement found | Where no requirement states what the test checks, keep the expected result, and ask which result holds |
| Requirement changed | Take a new expected result from the changed requirement, not from a request that names only a change of the code and asks for passing tests |
| Requirement kept | Where the change contradicts the requirement, ask which of them holds, and until the answer neither undo the change nor edit the test |
| Calls and internals | Where a failing test evaluates calls or internals and a requirement names the outcome, have it evaluate that outcome |
| Seen at random | Where a test fails at random, run it alone and then with its suite in random order until it fails, counting the runs, for as long as the work allows |
| Not seen again | Where a test that failed at random does not fail again, look for the cause in the log of the run that failed |
| Random failure | Look for what can differ between the runs, such as an input, a state another test leaves, the time a step takes or the order of threads, and for what in the test or the product depends on it |
| Cause outside the product | Where the cause of a random failure lies outside the product, such as in the test or the environment, remove it there or name what is to be put right |
| Cause in the product | Where the cause of a random failure lies in the product, treat it as a failure of the product |
| Longer time limit | Raise a time limit against a random failure only where it is too short for the slowest environment supported |
| Hidden failure | Add nothing that hides a random failure, such as a retry, a skip or a loosened evaluation |

## Crashes and hangs

Outcomes served: evaluations performed, results provided.

| Step | What the agent does |
|---|---|
| Ended from outside | Before taking the place of the crash for the cause, check in the records whether something outside the process ended it, such as the system for lack of memory or a supervisor |
| Earlier crashes | Compare the places of the earlier crashes the system keeps: the same place points at the same defect, which can lie elsewhere, changing places at a cause that strikes anywhere, such as damaged memory or a race |
| Dump | Read a dump with the program and the debug symbols of the same build, the stacks of all threads included |
| Missing symbols | Report a frame without a symbol by its library and address, never by a guessed name |
| Memory errors | Where the language has tools that find errors a usual run hides, such as the sanitizers of C and C++ for memory, undefined behaviour and races, run the reproduction in a build with them, a build for each where they exclude each other |
| Hang | Find in the stacks what each thread waits for or goes on executing |
| Dump kept private | Keep a copy of a dump where only the user can read it, as it holds passwords and personal data |
| Dump not sent | Neither attach nor send a dump, nor quote memory content from it, as it holds passwords and personal data |
| End of the analysis | Delete the copy of a dump when the analysis ends |
