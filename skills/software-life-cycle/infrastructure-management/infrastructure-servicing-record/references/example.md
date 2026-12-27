# Typical infrastructure servicing record

Follow the form of the example below, and replace the content with that of the infrastructure at hand.

````markdown
# Build servers and workshop: due and done

Covers `build-1`, `build-2` and the workshop. Kept by Marek Dahl, for the workshop by Lena Brandt. As of 3 April 2028.
Each line of Due is an issue with its day; while one of the two is away, Petr Ivanov gets it.

## Due

| Next | What | How often | Last | Who |
|---|---|---|---|---|
| **5 April**, put off from 30 March | workshop: extinguisher looked at | half a year | 30 September 2027 | Lena Brandt; the inspector could not come earlier. Its gauge stood in the green on 3 April |
| 10 April | both: old images deleted | each Monday | 3 April | a job |
| 1 May | both: whether that job still runs | a month | 3 April | Marek Dahl |
| 22 May | logger D-04: sent to its maker to be calibrated | a year | 8 June 2027 | Lena Brandt. Its certificate ends on 8 June |
| 29 May | both: certificate for the repository host | 90 days | 14 March | Marek Dahl. It ends on 12 June |
| 1 August | both: filter cleaned, disks tested | half a year | 1 February | Marek Dahl |

## Done

| Day | | Found, and done | By | Shown by | Gone for |
|---|---|---|---|---|---|
| 3 April | both | disk of `build-2` 78 % full; 250 GB of old images deleted there. Each Monday from now on, no longer each month | the job, Marek Dahl | 53 % full after it, and the next build passed | |
| 14 March | both | certificate good for another 14 days; renewed | Marek Dahl | both fetched a change with the new one | |
| 1 February | both | filters cleaned, in `build-1` a thin layer after three weeks; no disk with an error | Marek Dahl | `disks/2028-02-01.txt` | an hour each |
| 12 January | `build-1` | power supply of 500 W burnt; one of 550 W put in. Filter full of dust, possibly the cause; cleaned | Ferrant Computers | two hours at full load, `repair-2028-01-12.txt` | 30 hours, from 11 January, 09:20 |

## State

Both servers held against "What our build servers have to do" by Petr Ivanov on 3 April.

| Demand | Found | Calls for |
|---|---|---|
| 9 of 10 results within 15 minutes | 171 of 187 in March, met by little. 12 of the 16 slow ones were tests of the calendar | Jana Kovac looks at those tests by 28 April |
| one server can be gone | `build-1` switched off on 29 February: the other took the next job after 6 minutes | |

## Spare parts

| For | | There | At least | Where |
|---|---|---|---|---|
| `build-1` | power supply, 550 W | 1 | 1 | cabinet in North |
| both | disk, 1 TB | 1 | 1 | the same |
````
