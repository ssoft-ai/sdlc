# Typical handling and storage guides

The first example below is the guide of a small web service: its code, its builds and its data.
Follow its form: what is kept where at a glance, then what the masters are, then how each thing is got back, then the checks.
The second is a sheet for a device: how it is stored, packed and sent.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Where the things of the Booking API are, and how to get them back

Version 3, 2027-02-22, kept by Petr Ivanov. In force by the decision of Olga Smirnova of 2027-02-22.
Change from version 2: the backups lie in a second town too, since 2027-02-01.
A copy of this page: `files/runbooks/storage.md`, on another server than the service.

If the whole data centre is gone, take "If the Booking API is gone", in the red folder at the desk of support. This page is for everything less.

## What is where

| | Where | A copy | Kept |
|---|---|---|---|
| code, documents, this page | `git.example.com/booking/api` | the backup server, each night | tags and `main` as long as the product lives |
| images of the releases | `registry.example.com/booking-api` | none: built anew from the tag | 2 years after the release, then deleted; the last image of a version of the interface, such as 1.5.1, as long as the repository |
| bookings, guests | the database `booking` | each night at 03:00 on the backup server in North, and in the remote store in another town | 30 days |
| passwords, keys | the vault, under `booking` | the platform's own | as long as they are valid |
| the key that signs our images | the secret store of the pipeline | a stick in a sealed envelope, in the safe of the company | as long as an image signed with it is in use |
| the logs | the store of logs | none | as the agreement with the hotels says |

Not kept: what is on staging, which is set back each night, and what lies on our own computers.

## The masters

- **Code and documents:** `main` and the tags. Nobody can change a tag or `main` past a merge request.
- **What the hotels install:** the image the pipeline has built from the tag and signed. The one in the registry is the master. Only the pipeline can write there, and it never replaces an image. Nobody sends an image by mail or copies one from a server.
- That a copy is like the master: `cosign verify --key https://example.com/keys/booking.pub registry.example.com/booking-api:1.5.1` ends without an error.
- **The guide for hotels:** the pages at the tag of the release. A printed one is a copy, and says so with its date.

## Getting something back

| What | How | It is right when | Takes |
|---|---|---|---|
| a file as it was | `git show v1.5.0:docs/runbook.md` | - | a minute |
| the repository | `git clone --mirror backup.example.com:mirrors/booking-api.git`; the platform team, `#platform`, puts it back in its place | `git tag` shows the newest release, `git fsck` no error | an hour |
| an image | `docker pull registry.example.com/booking-api:1.4.2` | the signature, as above | a minute |
| an image already deleted | `git checkout` of its tag, `VERSION=<version> ./build.sh` | the tests pass; it is not the same image and has no signature, so it is not for a hotel | 20 minutes |
| a single booking | restore the database into staging, read it there, enter it by hand | the hotel confirms it | an hour |
| all bookings | the runbook, "Backup". **The bookings since then are lost: Olga Smirnova has to agree** | the count is that of `backup list booking` | about 20 minutes |
| a password or a key | the vault. Gone there: make a new one, by the runbook | the service starts | 10 minutes |
| the signing key | Jonas Weber opens the safe, in the presence of Petr Ivanov or Olga Smirnova | an image signed with it can be checked | the next working day |

The backup server does not answer: the same commands with `--from remote`. That one neither: the company's IT, 555-0170, has a copy on tape, a day old at most, 3 hours to fetch.

All of it tried once, last: the repository on 2027-02-15; an image already deleted, 0.9.0, on 2027-02-15; the envelope on 2027-02-22, when it was sealed anew. The bookings are tried each month; the day stands in the runbook.

## Who gets in

Everybody in the team reads code, images and logs. Petr Ivanov and Elena Volkova read and restore backups. **Nobody of us can delete a backup;** only the platform team can. That is on purpose: whoever gets hold of one of our accounts must not reach the copies.
Olga Smirnova gives and takes the access.

## Particular care

- **A copy of the database holds names and stays of guests.** It goes to staging or to the backup stores and nowhere else, not onto a laptop. After use it is deleted the same day, and whoever made it writes that down.
- **The signing key.** Whoever has it can give the hotels a false service. It never leaves the secret store and the envelope. The stick is exchanged every 2 years. The seal is broken: treat the key as stolen, call Olga Smirnova, 555-0111.

## Looking after it

| What | How often | Who | Something is wrong |
|---|---|---|---|
| the backup is there and has the right size | each night, alarms `booking-backup` and `booking-remote` | the person on call | the runbook, "Backup" |
| the backup can be restored | the first Monday of a month, on staging | Petr Ivanov, with an entry in the runbook | an issue of the severity high, on the same day |
| the mirror of the repository can be cloned | in February and August | Petr Ivanov | `#platform` |
| the seal of the envelope | in February and August | Jonas Weber | as above |

## At the end

The backups go by themselves after 30 days, the images 2 years after their release, but for those kept longer; the pipeline names them in the issue of the month before. Is one still in use at a hotel? Elena Volkova asks; if so, it stays.
A disk or a stick that leaves us goes to the company's IT, which destroys it and confirms it by mail.
````

````markdown
# A key dispenser on the shelf and on its way

For CardFeed 60, spare or sent back. Lies in each box. Version 1, 2027-08-16, Lena Brandt; in force by the decision of Jonas Weber.
A spare one is kept as long as a terminal stands at a hotel.

**On the shelf.** In the workshop, cabinet 2, of which Lena Brandt and Jonas Weber have the key, in the box of its maker, lying flat, nothing on top. Dry, 5 to 35 degrees; not beside the oven of the workshop. No cards in it. The feed roller lies beside it in its bag, in the dark, and is replaced after 3 years even if never used.
Each half year, in February and August: put it on 24 V, give out 5 cards, write the day on the box. It jams or is silent: it goes to the maker, and a new one is ordered on the same day, as the hotel relies on it.

**In the hand.** Switch the terminal off first. Hold it by the frame, never by the slot. Touch metal before you touch the plug.

**Packing.** Take the cards out of the drawer and out of the box inside. **Cards that were in use open doors: they go into the envelope "Cards" and are wiped at the reception, never into the parcel.** Push the red bolt in, put the dispenser into the grey bag, then into the box of its maker with both foam parts. No other box: without the foam the slot bends. Outside: "This side up", the number of the device, no name of the hotel.

**Sending.** By parcel with a number, insured for 900 EUR, never on a Friday. Write the number of the device and of the parcel into the issue.

**Arrived.** Let it stand for 2 hours when it was cold outside, before it is switched on. Pull the red bolt. Give out 5 cards. Then it goes into the terminal, or onto the shelf with today's day on the box.

Nothing works: Lena Brandt, `#terminal`.
````
