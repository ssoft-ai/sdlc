# Typical review minutes

Follow the form of the example below, and replace the content with that of the review at hand.

````markdown
# RM-12: review of the test procedure TP-3 "Book a room"

**TP-3, version 4, can be used for the release candidate of 1.4.1 as it stands at commit `8c41e07`, with findings 1 and 4 corrected.** Reviewed on 16 and 17 December 2026, agreed by Anna Kuznetsova and Ivan Petrov. Nobody who knows the calendar programs has looked at the steps on them.

| No. | Where | Finding | Agreed | Who, by when | State |
|---|---|---|---|---|---|
| 1 | preconditions | major: they do not name the time zone of the browser. In a browser set to UTC the cases TC-7 and TC-8 do not cross midnight, and pass without testing the correction #214 | name the time zone of the office | the coding agent | closed: Ivan Petrov ran both cases by the new preconditions on the 17th, and both crossed midnight |
| 2 | TC-7 | major: staging has no real calendars, so the case cannot show that the booking reaches them, as #214 asks | book across midnight in production too, under #214 and not in TP-3 | Anna Kuznetsova, 22 December | open |
| 3 | no case | minor: the night on which the clock changes is not tested | left open; the release does not wait for it | Ivan Petrov answers by 15 January | open |
| 4 | TC-8 | minor: two wrong step numbers | correct them | the coding agent | closed: read by Ivan Petrov |

Present until the end: Anna Kuznetsova, Ivan Petrov, the coding agent.
````
