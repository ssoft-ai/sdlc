# Typical backup records

The first example below is the record of a platform team on the nightly backup of the code and the issues of a small company.
Follow its form: what one can go back to and what not, how the copies are made, the nights that were not as the others, then what was brought back.
The second is the note of a backup made by hand before an update.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# What was backed up, and what was brought back

The repository host `git.example.com`: code, issues, settings, images and packages of the registry. Kept by Marek Dahl, platform team. As of 2028-04-03, 09:00.
The nights are in the list of the tool, `backup list git`; here is what it does not know.
Not in here: the database of the Booking API, which has its list in `backup list booking` and its trials in the runbook; `files/hotels`, by `backup list files`; our notebooks, which are not backed up.

**We can go back to every night from 2028-03-04 on, but not to 03-22.** Last tried as a whole on 2028-02-17.

## Each night

| | |
|---|---|
| Name | `git-<date>`; the state of 01:00, our time |
| In it | all repositories with their history, as mirrors; issues and merge requests, as a dump of the database; the settings; the images of the last 2 years. About 212 GB |
| Not in it | logs of the pipelines older than 30 days; the secret store, whose values lie in the vault |
| Of | repository host 17.4 with its database 16; since 2028-02-15, before that 17.2. **A copy goes only into the version it comes from**; which that is stands in its file `VERSION` |
| Where | the backup server S-05 in North, and since 02:00 of the same night the remote store in the other town |
| Locked | with the key `backup-git`; it lies in the vault, and on paper in the safe in the office |
| Made by | the job `backup-git` |
| Good when | the tool finds as many repositories and issues in the copy as in the host, and the copy is not smaller than 9 tenths of the last |
| No word by 06:00 | an alarm goes to whoever has the week |
| Kept | 30 days, in both places |
| Brought back by | the page "If git is gone" of the platform team, 50 minutes for all |

## Nights that were not like that

| Backup | What | And then |
|---|---|---|
| `git-2028-03-22` | **failed.** Broke off at 01:20, the disk of the backup server was full: the copies of the old version had been held longer | those let go at 08:15, a new one could be made only after work, at 19:00: `git-2028-03-22b`, good. The state of 01:00 cannot be had; nobody has missed it |
| `git-2028-03-27` | good, but in the remote store only at 07:40: the line was down at night | the alarm came at 06:00; begun again by hand |
| `git-2028-02-15`, `git-before-update` | good, and **held** beyond their 30 days, as the last ones of version 17.2 | until 03-22; deleted then, as a month with 17.4 had shown nothing |

## Brought back

**2028-03-14, the issues of the terminal**

| | |
|---|---|
| Lost | 41 issues of the repository `terminal`, deleted at 11:05 by a script of Lena Brandt that was to close old ones |
| Told | 11:20, `#platform` |
| Copy taken | `git-2028-03-14`, 01:00, from the backup server: the newest from before |
| Into | a second host, set up for it with 17.4; from there only these 41 issues into the real one, so that the work of the others since 01:00 stayed |
| By | Marek Dahl, 11:40 to 13:30; Lena Brandt agreed that what was written into them that morning is gone |
| Whole? | 41 of 41, numbers and comments as in the copy; Lena Brandt opened ten |
| Not back | two comments of that morning; she wrote them again from memory |
| Since then | the second host is wiped, 14:00. Deleting issues takes the role `platform-admin` now |

**Tried:** 2028-02-17, two days after the update, all of `git-2028-02-17` into an empty host by Marek Dahl; 48 minutes, all counts the same, wiped the same day. The next trial is due after the next change of the host or of the job, and in August 2028 at the latest.
````

````markdown
# Before the update of the repository host to 17.4

Note in the issue of the update, Marek Dahl, 2028-02-15.

- **`git-before-update`**, 04:05 to 04:40, by hand, with the host closed for everyone: everything the nightly one holds. Host 17.2, database 16.
- 209 GB; 38 repositories and 6,120 issues, the same as in the host.
- On the backup server, and from 05:10 in the remote store too.
- Back: "If git is gone", with a host of **17.2**; its image is `platform/git:17.2` in the copy itself. An hour.
- Kept until we are sure of 17.4, but not beyond 2028-03-31. I delete it.

*04:55: update done, all counts the same. Not needed.*
*2028-03-22: deleted, together with `git-2028-02-15`.*
````
