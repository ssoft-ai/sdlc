# Typical corrective action register

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# Booking API: so that it does not happen again

Gone through on 1 March 2027.

## Not finished

| | Problem and cause | Action | Who, by when | It helps if | State |
|---|---|---|---|---|---|
| A-1 | may happen: a fault in the payments lies until Petr Ivanov is back, as nobody else has worked on them | Elena Volkova has made a change there | Elena Volkova, 26 February | she finds a fault he has put there on staging, alone | past its day: no change came up. Olga Smirnova decides whether the correction of #117 serves for it, by 31 March |
| A-6 | requests to support answered a day late (#95): whoever stands in does not know that they do | the tracker gives each request to the stand-in by itself | Elena Volkova, 12 March | each request of the absence from 22 to 26 March is answered the same day | under way. Telling the absence in the channel had not helped |
| A-7 | the import of the month, started twice, doubled bookings (#108): nothing stops the second start | a second start is refused while the first runs | Petr Ivanov, 26 February | an import started twice on staging is refused, and that of 3 March doubles nothing | done on 25 February with release 2.0.1, not yet seen to help |

## Finished

| | Problem | Action | What the look found |
|---|---|---|---|
| A-3 | the disk was full, and nobody could book for 39 minutes (#103) | an alarm when it is 80 % full | 1 February: the disk of staging was filled on purpose, and the alarm came after 2 minutes |
| A-5 | the same | the dumps lie on a disk of their own | dropped on 1 February by Olga Smirnova: since A-3 the disk no longer fills unseen |
````
