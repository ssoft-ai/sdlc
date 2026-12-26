# Typical backup record

Follow the form of the example below, and replace the content with that of the system at hand.

````markdown
# Backups of the repository host

`git.example.com`: code, issues, settings, images. Kept by Marek Dahl; as of 3 April 2028, 09:00. The database of the Booking API and the vault have records of their own; our notebooks have no backup.

**We can go back to each night since 4 March; for 22 March only to 19:00.** Last restored as a whole on 14 March, with the version in use today.

## Each night

| | |
|---|---|
| Name, moment | `git-<date>`, 01:00, our time; listed by `backup list git` |
| In it | repositories with their history, issues, settings, images |
| Not in it | logs of the pipelines; secrets |
| Needs | repository host 17.4; an older copy the version in its file `VERSION` |
| Lies | on the backup server in North; from 02:00 in the other town, where no account of the host can delete |
| Key | `backup-git`, in the vault, and on paper in the safe of the office |
| Good when | it holds as many repositories and issues as the host, and 9 tenths of the last size or more; without a word by 06:00 an alarm goes out |
| Kept | 30 days |
| Restored by | the page "If git is gone", also in the safe |

## Not as usual

| Night | What | Then |
|---|---|---|
| 22 March | broke off at 01:20, the disk was full | `git-before-update` deleted; `git-2028-03-22b` made at 19:00, good |
| 27 March | in the other town only at 07:40, the line was down | begun again by hand |

## Brought back

**14 March: the whole host.** Its disk broke at 11:05. Marek Dahl restored `git-2028-03-14` into a new host, 11:40 to 13:30. It holds as many repositories and issues as the list of that night. The code of that morning came back from the computers of those who wrote it; the issues and comments written since 01:00 and the logs of the pipelines are not back, to which Olga Smirnova had agreed. The secrets were entered anew from the vault. The broken disk is destroyed.

**17 February: trial,** after the update to 17.4. Marek Dahl restored that night's copy into an empty host without network in 48 minutes; all counts were the same. Wiped.

---

**Before the update to 17.4**, noted in its issue by Marek Dahl, 15 February 2028

- `git-before-update`, 04:05, by hand, with the host closed: 38 repositories and 6,120 issues, as in the host.
- On the backup server, and since 05:10 in the other town. Same key.
- Restored by "If git is gone", with a host of **17.2**, its image beside the copy.
- Kept until 31 March at the latest. Deleted on 22 March.
````
