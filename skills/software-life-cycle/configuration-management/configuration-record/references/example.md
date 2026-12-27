# A typical configuration record

The example below is the configuration record of a small web service, kept as a file of its repository together with the tags, the history and the merge requests of its version control system, as it stands after a fix was verified and before it entered the branch the project releases from.
Follow its form: a table of fields for the identification and the state; a heading per other element of Content in its order, its entries in tables with an identifier or a date each; a reference in place of what another record holds; an element whose condition does not hold kept with the reason.
Replace the content with that of the record at hand.

````markdown
# Configuration record: Room booking service

| Field | Value |
|---|---|
| Covers | the Room booking service, the software product, which is the system: every item of Items |
| Kept in | `docs/configuration-record.md` of the repository of the service; the versions in the history of the branch `main`, the tags and the merge requests of the repository |
| Kept by | Ivan Petrov, maintainer of the Reservation API; entries written by the coding agent |
| Owner of the items | Maria Sokolova, product owner of the Room booking service |
| Earlier entries | before baseline 1.4.0, the versions, the baselines, the changes, the approvals, the releases and the related records: in the history of `main`, the tags, such as `v1.3.2`, and the merge requests of the repository |
| State | Kept; last entry 2026-12-17 |

## Items

| Id | Item | Kind and use | Characteristics in | Criticality | Location; source |
|---|---|---|---|---|---|
| SI-1 | Web client | software item: the pages the employees book from | its software design description | high: F-4 | `web-client/` |
| SI-2 | Reservation API | software item: books the rooms, lists the bookings | software design description 2.1 | high: F-1, F-2 | `booking-api/` |
| SI-3 | Administration | software item: the rooms and the booking rule | its software design description | low: O-1, Q-2 | `administration/` |
| SI-4 | Calendar feed | software item: the iCalendar feed | its software design description | low: I-2 | `calendar-feed/` |
| SI-5 | Sign-in | software item: the sessions | its software design description | high: I-1 | `sign-in/` |
| SRS | Software requirements specification | requirements of the service | itself | high | `docs/srs.md` |
| ARCH | Architecture description | architecture of the service | itself | high | `docs/architecture.md` |
| SDD-2 | Software design description of SI-2 | design of SI-2 | itself | high | `booking-api/docs/sdd.md` |
| DBD-1 | Database design | schema and migrations of the database | itself | high: H-2, P-2 | `booking-api/db/` |
| TP-3 | Book a room | software test procedure of a system test | itself | high: F-1, F-2 | `tests/system/tp-3-book-a-room.md` |
| IMG | Container image and deployment description | the delivered service, P-1 | the deployment description | high | the image registry of the company; `deploy/` |
| PG | PostgreSQL 16 | third-party: the database of the service | its documentation | high | the container platform of the company; provided by the IT department |
| SB | Spring Boot 3.3 on Java 21 | third-party: the framework and the runtime of SI-2, DD-5 | their documentation | high | in IMG; Maven Central and the Java 21 base image of the container platform |

Under configuration management since: the commit that added the item to `main`; for IMG, PG and SB, the commit that first named it in `deploy/` or in the build.

## Structure

IMG is built from SI-1 to SI-5 and SB; SDD-2 and DBD-1 belong to SI-2.

## Access

The items in the repository are open to change, by a merge request into `main`; the tags and the images are read only.

## Versions

| Item | In baseline 1.4.0, of 2026-12-01; earlier changes in the history of `main` | Later versions |
|---|---|---|
| SI-1, SI-3, SI-4, SI-5 | at tag `v1.4.0`: Baselined | none |
| DBD-1 | at tag `v1.4.0`: in baseline 1.4.0 | none |
| SI-2 | at tag `v1.4.0`: Baselined | at commit `8c41e07` on `fix/214-slot-across-midnight`, !87, C2.1 changed under CC-18: Reviewed 2026-12-17, not in `main` |
| SRS, SDD-2 | 1.3 and 2.1: Baselined | none |
| ARCH | 1.2: in baseline 1.4.0 | none |
| TP-3 | version 3: Baselined | version 4 at commit `8c41e07`, !87, under CC-18: Checked 2026-12-17, not in `main` |
| IMG | `room-booking:1.4.0`: in baseline 1.4.0 | none |
| PG, SB | 16; 3.3 on Java 21: in baseline 1.4.0 | none |

## Baselines

| Baseline | Kind | Holds | Established | Decision | Changes |
|---|---|---|---|---|---|
| 1.4.0 | product baseline, delivered | tag `v1.4.0`: SI-1 to SI-5, DBD-1, TP-3 version 3 and the deployment description; SRS 1.3, ARCH 1.2, SDD-2 2.1; PG 16, SB 3.3 | 2026-12-01 | the approval of release 1.4.0, under Approvals and authorizations | none |
| `main` | internal, the line of development the project releases from | tag `v1.4.0`, no merge since | as its history shows; at `v1.4.0` on 2026-12-01 | at `v1.4.0`: the approval of release 1.4.0, under Approvals and authorizations | CC-18 and CC-19 to enter it |

## Changes

| Entry | Date | Change and reason | Items and versions | Requested by; made by | Authority | Request | Status |
|---|---|---|---|---|---|---|---|
| CC-18 | 2026-12-12 | C2.1 SlotValidator computes the length of a slot from its full timestamps: a booking across midnight is rejected against F-1, #214 | SI-2 and TP-3 version 3 of `v1.4.0`, into `8c41e07` | the problem resolution of #214; filed by the coding agent for Ivan Petrov; made by the coding agent for Ivan Petrov | approved by Maria Sokolova on 2026-12-12, on the evaluation of CR-44 | CR-44 | verified 2026-12-17 in !87; to enter `main` and release 1.4.1 |
| CC-19 | 2026-12-15 | option 1 of #221, a maximum per room for shift work, at most 720 minutes: the night shift needs R-410 for 510 minutes | F-1 and O-1 of SRS 1.3; IF-3, IF-4, IF-7 and IF-8 of SDD-2 2.1; C2.1, C2.2, C3.2 of SI-2, after CC-18; the table `room` of DBD-1 and SI-3, of `v1.4.0`; not yet made | Pavel Orlov, lead of the night shift, by #221; to be made by the coding agent for Ivan Petrov | option 1 approved by Maria Sokolova on 2026-12-15, on the analysis of #221 | #221; CR-47, Submitted on 2026-12-15 | option approved; CR-47 Submitted; for release 1.5.0 |

## Approvals and authorizations

| What | By | When | Rationale |
|---|---|---|---|
| Release 1.4.0 from baseline 1.4.0 | Maria Sokolova | 2026-12-01 | the release criteria checked, among them TP-3 version 3 passed on the release candidate and the configuration audit of 1.4.0; the product release approval record of 1.4.0 |

## Releases

| Release | Built from | Changes | Date | Approval | Archive |
|---|---|---|---|---|---|
| 1.4.0 | baseline 1.4.0 | release 1.3.2, as the release notes of 1.4.0 list | 2026-12-02 | 2026-12-01, above | the tag in the repository; the image in the image registry of the company |

## Deliveries

| Release | Delivered | By | Result |
|---|---|---|---|
| 1.4.0 | the image and the deployment description to the container platform of the company on 2026-12-02; the delivery record of 1.4.0 | the deployment description in `deploy/` of tag `v1.4.0` | in production since 2026-12-02 and not taken back; it led to #214 |

## Software items

The service is built and delivered as the container image IMG.

- Source: the items of tag `v1.4.0`.
- Configuration files: the deployment description in `deploy/` of tag `v1.4.0`.
- Released and archived by: the release criteria of the release plan of 1.4.0; the handling and storage guide.
- Executable object code: `room-booking:1.4.0`, digest `sha256:4f9c2e7a...`.
- Build: the job `build-image` of the pipeline, run on the tag, as `README.md`, section "Build", describes.
- Integrity: the container platform pulls the image by its digest, and the digest is checked against this record before each deployment.
- Reuse: none: SI-2 reuses no asset and provides none, as SDD-2 2.1 states, nor does any other item.

## Related records

| Record | Concerns | State |
|---|---|---|
| #214 Reservation API rejects a booking that crosses midnight | SI-2 of `v1.4.0`, release 1.4.0; a known error with a temporary solution since 2026-12-11 | Analysed; CR-44 and CC-18 carry its fix |
| #229 Test cases of TP-3 do not cross midnight in the office time zone | TP-3 version 4 at commit `3d9a5f2` | Closed on 2026-12-17, resolved at `8c41e07` |
| #198 A booking ending at 00:00 is rejected | SI-2 before release 1.3.2 | Closed, resolved in release 1.3.2 |
| #221 Book a room for a whole night shift | SRS 1.3, SI-2, SI-3 of release 1.4.0 | Approved; CR-47 and CC-19 carry it |

## Conformance

- Baseline 1.4.0: the requirements of SRS 1.3 traced to the items and the tests in the tracker; TP-3 version 3 passed on the release candidate; F-1 not met for a slot across midnight, #214.
- Configuration audit of 1.4.0, on 2026-12-01 by Anna Kuznetsova, quality lead: the image rebuilt from tag `v1.4.0` has the digest recorded, and each item stands at the version the baseline lists; no disposition.
- SI-2 and TP-3 version 4 at `8c41e07`: the unit tests and the code review passed and RM-12 approved, on 2026-12-17 in !87.

## Operation

Release 1.4.0 in production since 2026-12-02; staging runs the same release.
Failures: #214, 14 bookings refused from 2026-12-02 to its report on 2026-12-10.
No maintenance action on the items.

## Actions

| Date | Action | Item | By | Where |
|---|---|---|---|---|
| 2026-12-02 | delivery | IMG 1.4.0 | Ivan Petrov | the container platform of the company |
| 2026-12-02 | archiving | tag `v1.4.0` and IMG 1.4.0 | Ivan Petrov | the release archive of the company |
| each night | backup | the repository and the image registry | the IT department | the backup store of the company, as the handling and storage guide sets |

## Disposal

Not applicable: no item is retired or disposed of.
````
