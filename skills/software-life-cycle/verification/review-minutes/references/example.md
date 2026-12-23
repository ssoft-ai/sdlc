# Typical review minutes

The example below is the minutes of a technical review of a test procedure of a small web service, held in the merge request of the change and kept as a comment of it, closed once its action item and its problem report were closed.
Follow its form: a table of fields for the identification, the review, the product reviewed, the participants, the time spent, the state and the recording; a heading per other element of Content in its order; the findings and the action items in tables; an element whose condition does not hold kept with the reason.
Replace the content with that of the review at hand.

````markdown
# RM-12: Technical review of TP-3 Book a room, version 4

| Field | Value |
|---|---|
| Identifier | RM-12 |
| Review | technical review of the procedure of a system test, held in merge request !87 from 2026-12-16 to 2026-12-17, as the verification plan requires for the procedures of system tests |
| Product reviewed | TP-3 Book a room, version 4, file `tests/system/tp-3-book-a-room.md`: first pass at commit `3d9a5f2`, second pass at commit `8c41e07` |
| Participants | Ivan Petrov, maintainer of the Reservation API, for the Reservation API team: reviewer, expert in F-1, F-2 and the Reservation API; Anna Kuznetsova, quality lead, for quality assurance: leader of the review, expert in the test procedures of the project; the coding agent, for the Reservation API team: author of version 4 and recorder, expert in its change |
| Time spent | preparation 30 minutes, by Ivan Petrov; review 50 minutes over 2 passes |
| State | Closed |
| Recording | recorded by the coding agent; approved by Ivan Petrov and Anna Kuznetsova on 2026-12-17; distributed on 2026-12-17 as a comment of !87 to its participants, the Reservation API team and Maria Sokolova, product owner, for the assessment and control of the project, and linked from #214 |

## Objectives

Establish that version 4 tests the closure criteria of #214 within F-1, changes no test case, step or expected result of version 3, and is ready for its runs on the release candidates of 1.4.1.

## Agenda

Agreed by Ivan Petrov and Anna Kuznetsova in the description of !87:

1. TC-7 and TC-8 against the closure criteria of #214.
2. The rest of version 4 against version 3, baselined for release 1.4.0.
3. The procedure as a whole against the criteria below.

## Criteria

Scope: TP-3 version 4 as a whole, its change from version 3 first.

- F-1 and F-2 of the software requirements specification 1.3.
- The closure criteria of #214.
- The checks the verification plan sets for a test procedure: its content, the coverage of the requirements it tests, expected results that follow from those requirements, and its sufficiency for a run.

## Readiness

Entry criteria, met on 2026-12-16: version 4 holds each element of a test procedure, and the description of !87 names its change from version 3.

## Material

- The changes of version 4 against version 3, in !87.
- #214, with its closure criteria.

## Discussion

- TC-7 and TC-8 carry the closure criteria of #214 that a run on staging can check: a booking from 23:00 to 01:00 stored, a slot from 23:00 to 07:30 rejected.
  The check in production with release 1.4.1 was examined as a test case of TP-3 and left to the closure of #214, which requires it.
- Whether a slot crosses midnight depends on the time zone the browser enters it in: finding 1.
- Steps 1 to 4 serve TC-7 and TC-8 unchanged, since step 1 chooses the day of the start of the slot.

## Assumptions

Not applicable: no evaluation or decision of the review rests on an assumption.

## Evaluation

Version 4 at commit `8c41e07`:

- holds each element of a test procedure;
- tests F-1 and F-2: TC-1 to TC-8 test the bounds of F-1, a slot ending at midnight, slots across midnight and an overlap, and each expected result follows from F-1 or F-2;
- covers by TC-7 and TC-8 the closure criteria of #214 that a run on staging can check;
- changes no test case, step or expected result of version 3;
- is ready for its runs on the release candidates of 1.4.1, to be completed by 2026-12-21.

## Findings

| Id | Severity | Where | Departs from | Consequence | Resolution |
|---|---|---|---|---|---|
| 1 | major | the preconditions at commit `3d9a5f2` | sufficiency: TC-7 and TC-8 cross midnight in the office time zone, which the preconditions did not set | in a browser in UTC the slots do not cross midnight, and the cases pass without testing #214 | reported in problem report #229, closed on 2026-12-17; resolved by A-1 at commit `8c41e07` |

## Risks

None identified: the dependence on the time zone of the browser, finding 1, is resolved.

## Decisions

TP-3 version 4 is ready for the next planned activity: its runs on the release candidates of 1.4.1.
Taken by Ivan Petrov and Anna Kuznetsova.

## Approvals

Version 4 at commit `8c41e07` approved by Ivan Petrov in !87 on 2026-12-17.

## Action items

Tracked in this table, the project's corrective action register for the actions of a review.

| Id | Task | Responsible | Closure criteria | Due | Status |
|---|---|---|---|---|---|
| A-1 | Set the browser to the office time zone in the preconditions, and name a browser in another time zone among the potential problems | the coding agent | the precondition and the potential problem stand in version 4, confirmed by Ivan Petrov | 2026-12-17 | closed on 2026-12-17, at commit `8c41e07` |

## Status

Exit criteria, met: each finding resolved, and version 4 approved by the reviewer.
Completed on 2026-12-17.
Outcome agreed by Ivan Petrov and Anna Kuznetsova: the results accepted.
````
