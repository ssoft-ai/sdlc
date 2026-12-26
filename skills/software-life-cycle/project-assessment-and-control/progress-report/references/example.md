# A typical progress report

The example below is the weekly progress report of a small web service, kept on the status page of its project and issued within the project, as the project plan sets for each Thursday.
Follow its form: a table of fields for the identification, the plans, the state and the distribution; a heading per other element of Content in its order, the contingency in a column of the risks; the tasks, the schedule, the deviations, the risks, the actions and the problems in tables; an element whose condition does not hold kept with the reason.
Replace the content with that of the report at hand.

````markdown
# Progress report 2026-W51: Room booking service

| Field | Value |
|---|---|
| Identifier | Progress report 2026-W51 |
| Covers | the Room booking service: release 1.4.1 and the planning of release 1.5.0 |
| Status as of | 2026-12-17; period from 2026-12-11, after the report 2026-W50 of 2026-12-10 |
| Prepared by | the coding agent, for Maria Sokolova, product owner of the Room booking service, who manages the project |
| Plans | the release plan in the tracker - the milestones 1.4.1 and 1.5.0, and the iterations 24 and 25 of the Reservation API team -, as of 2026-12-17; the product baseline 1.4.0 |
| State | Issued |
| Distribution | issued on 2026-12-17 on the status page of the project to Maria Sokolova, Ivan Petrov, maintainer of the Reservation API, and Anna Kuznetsova, quality lead; internal, to no party outside the project |

## Summary

On plan.
Release 1.4.1, which fixes #214, has its change made and verified a day before its due date; the run of TP-3 on its release candidate is due by 2026-12-21.
Production runs release 1.4.0, which rejects the slots across midnight; the night shift splits them at midnight until 1.4.1.
Release 1.5.0 keeps its date; its content is planned on 2026-12-18.

## Decisions

- 2026-12-11: option 1 of #214, the length of a slot from its full timestamps, agreed with Ivan Petrov; the temporary solution, a booking split at midnight, approved by him.
- 2026-12-12: CR-44 approved by Maria Sokolova, for release 1.4.1; configuration record, CC-18.
- 2026-12-15: option 1 of #221, a maximum per room for shift work, approved by Maria Sokolova, for release 1.5.0; configuration record, CC-19.
- 2026-12-17: TP-3 version 4 ready for its runs on the release candidates of 1.4.1, by Ivan Petrov and Anna Kuznetsova in RM-12.

## Tasks

| Task | Planned | State on 2026-12-17 |
|---|---|---|
| CA-1 and CA-2 of #214: C2.1 and its tests, under CR-44 | by 2026-12-18, iteration 24 | made and verified in !87 on 2026-12-17; not yet merged into `main` |
| TP-3 version 4 and its technical review | with CR-44 | done: RM-12 closed on 2026-12-17 |
| CA-3 of #214: the spans across the boundary of a day in the review checklist | by 2026-12-20 | not started |
| Run of TP-3 version 4 on the release candidate of 1.4.1 | by 2026-12-21 | not started: no release candidate yet |
| Analysis of #221 | for the planning of 1.5.0 | done: analysed on 2026-12-14; CR-47 Submitted on 2026-12-15 |
| Planning of the content of release 1.5.0 | 2026-12-18 | not started |

Milestones passed in the period: none.
Missed: none.

## Results

The goal of release 1.4.1 is F-1 met for every slot, by the closure criteria of #214.
Achieved: the unit tests of slots across midnight and across a change of daylight saving time pass in !87, and TP-3 version 4 covers the criteria a run on staging can check.
Still due: the run of TP-3 on the release candidate and the check in production.
No result of release 1.5.0 is due yet.

## Schedule

| Milestone | Planned | Actual or projected |
|---|---|---|
| Release 1.4.1 | 2026-12-21 | projected 2026-12-21 |
| #214 closed | 2026-12-22 | projected 2026-12-22 |
| Release 1.5.0 | 2027-01-20 | projected 2027-01-20 |

## Budget

The plans set no budget in money; they plan the effort of the Reservation API team by iteration.
Iteration 24, #214: planned 1 person-day for CR-44; spent 1.5, by the time logged in the tracker, the 0.5 beyond the plan for finding 1 of RM-12.
Expected: 0.5 person-days for the run of TP-3 and release 1.4.1; in iteration 25, 4 person-days for #221 and 0.5 for managing CR-47, within the budget of the team.

## Resources

As planned: Ivan Petrov and the coding agent on #214 in iteration 24, Anna Kuznetsova on RM-12 and CA-3, and staging for the runs of TP-3.
Iteration 25: Ivan Petrov for #221, as its analysis plans.

## Quality

Planned: the requirements of the software requirements specification 1.3 met by each release.
Actual: release 1.4.0 rejects a slot across midnight, against F-1: 14 bookings refused from 2026-12-02 to 2026-12-10 (#214).
No other problem report is open against release 1.4.0.

## Deviations

| Id | Deviation | Cause | Significant |
|---|---|---|---|
| D-1 | release 1.4.0 does not meet F-1 for a slot across midnight | C2.1 computes the length of a slot from its times of the day (#214, Analysis) | yes: no room can be booked across midnight, which the night shift needs; analysed below, this report serving as its analysis report |
| D-2 | iteration 24 spent 0.5 person-days beyond the plan on #214 | finding 1 of RM-12, reported in #229 | no: within the iteration, no date moved |

Analysis of D-1: reproduced on staging 3 times of 3 on 2026-12-10.
Impact: every booking across midnight refused, no booking stored wrong, no other function affected.
Response: CR-44 in release 1.4.1, with the temporary solution until then.
Prevention: CA-3.
The investigation is recorded in #214.

## Stopped work

Not applicable: no work stopped or was held.

## Plan changes

Not applicable: no plan approved earlier changed, and no change of a plan is requested; CR-44 changes no plan, as its evaluation found, and #221 enters the plan at the planning of 1.5.0 on 2026-12-18.

## Risks and issues

| Id | Risk or issue | Likelihood | Contingency |
|---|---|---|---|
| R-1 | the run of TP-3 on the release candidate fails, moving release 1.4.1 past 2026-12-21 and the closure of #214 past 2026-12-22 | low: the unit tests passed and RM-12 accepted TP-3 version 4 | the temporary solution of #214 stays in use until release 1.4.1 |
| R-2 | a slot across a change of daylight saving time gets its true length, an hour more or less than its times of the day show | low: the tests of CA-2 cover it (CR-44) | none needed |
| I-1 | the night shift splits its booking of R-410 each night until release 1.4.1, and at 06:00 until 1.5.0; it lost its handover room on 3 mornings since 2026-12-01 (#221) | - | option 1 of #221 in release 1.5.0 |

## Actions

| Id | Action | Responsible | Due | State |
|---|---|---|---|---|
| CA-1 | compute the length of a slot from its full timestamps in C2.1 | Ivan Petrov | 2026-12-18 | in progress: verified in !87, to be merged |
| CA-2 | tests of slots across midnight and across a change of daylight saving time | Ivan Petrov | 2026-12-18 | in progress: verified in !87, to be merged |
| CA-3 | the spans across the boundary of a day in the review checklist | Anna Kuznetsova | 2026-12-20 | open |
| A-1 of RM-12 | the office time zone in the preconditions of TP-3 | the coding agent | 2026-12-17 | closed on 2026-12-17 |

Tracked in #214, Corrective actions, and in RM-12, Action items.

## Problems

| Problem | State | Analysis and resolution |
|---|---|---|
| #214 Reservation API rejects a booking that crosses midnight | Analysed | D-1 above; fix in release 1.4.1, expected closure 2026-12-22 |
| #229 Test cases of TP-3 do not cross midnight in the office time zone | Closed on 2026-12-17 | resolved by A-1 at commit `8c41e07` |

## Assessment results

The technical review of TP-3 version 4, completed in the period: RM-12, with its findings, its action item A-1 and the execution of each, closed on 2026-12-17.
No assessment of the plans, the roles, the resources or the processes was made in the period.

## Process data

Under Budget: the effort logged in the tracker; the plans monitor no other measure.

## Earlier values

In the reports up to 2026-W50 on the status page of the project.

## Process improvements

CA-3: the review checklist to ask for the spans across the boundary of a day, recorded in #214, Prevention.

## Reuse

Not applicable: no asset was reused in the period.

## Completion

Not applicable: the project goes on with release 1.5.0.

## Portfolio

Not applicable: the report is on a single project.

## Corrections

Not applicable: the report is not corrected since its issue.
````
