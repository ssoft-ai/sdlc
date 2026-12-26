# Typical test item transmittal report

The example below is the handover of a release candidate in a small team, a comment in the issue of the release.
Follow its form: the item and its version first, then what is new and what is known not to work, then what is needed to begin.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
**Candidate of 1.5.0 for TP-3: `4be19c7`, on staging since 17:20**
Petr Ivanov for Elena Volkova, 2026-12-14, 17:40.

`GET https://staging.booking.example/version` answers `4be19c7`; I have just looked. If it answers anything else, stop and tell me. No other build goes onto staging until you say that you are done.

Asked of it: TP-3, by the verification plan, version 2, tomorrow. Olga Smirnova needs the result by tomorrow evening; she decides on the release on Wednesday at 10:00.
Against BR-14, BR-15 and BR-16. The request is described in `docs/api.md` of the same commit.

**New since 1.4.2**

| | |
|---|---|
| #71, !209 | a booking can be moved, with the page "Move a booking" |
| #74, !210 | a moved booking keeps its price |
| #79, !207 | the slot is freed when a payment times out |
| migration `0012_moved_from` | an empty column more, already applied on staging |

Removed: nothing. #88 is **not** in it, though the milestone had it until today; it goes into 1.6.0.

**How far it is.** All merge requests are reviewed, !209 after a correction. The unit and the integration tests passed on this commit, pipeline 5120. Nobody has clicked through the page since that correction, so look there first.

**Known not to work**

- The calendar file shows the old hour for a booking moved across a change of the clock, #83. Leave it out.
- The calendar itself: its team tests the new field `movedFrom` and has not reported yet. Not part of TP-3.

**You need** the guests `test-01` to `test-14`, as always; their password is in the vault under `booking-staging`. Do not load production data into staging for a case; ask me, and I make some up.

By our release plan, version 3, approved by Olga Smirnova today, the candidate runs on staging once the content is closed. It is, and the pipeline has passed.

Questions: 555-0117, tomorrow from 07:30.

> **Elena Volkova, 2026-12-15, 07:50:** taken in, `4be19c7` is there.
>
> **Elena Volkova, 2026-12-15, 15:10:** done, TP-3 has passed. Test report TR-31, log `tp-3-2026-12-15.log`. Staging is free.
````
