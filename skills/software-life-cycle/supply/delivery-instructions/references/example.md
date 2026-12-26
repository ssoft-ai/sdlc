# Example of delivery instructions

Leave out an element whose condition does not hold.
Replace the content with that of the product at hand.

The page by which a small team delivers a version to customers who run it themselves, with the part that goes to them:

````markdown
# Booking API 2.0.0 to hotels with a server of their own

Version 1, 2027-01-28, by Petr Ivanov. In force since 2027-01-29, approved by Olga Smirnova.
Elena Volkova tried it on 2027-01-28 with the candidate of the release, on an empty server with a copy of real data, going back included.

The first part is for us. "For the hotel" is for whoever looks after its server, and goes along with the letter.

## What the delivery has to be

- It goes out on the day 2.0.0 is released, after the shared service runs on it, and not before.
- The image comes from our registry only, and is signed. We send no image by mail.
- Only hotels that run the Booking API themselves get the letter; they stand in `files/own-servers`.
- The hotel decides when it installs. 1.5 gets corrections until 2027-06-30.

## What belongs to it

| Part | Version | Where |
|---|---|---|
| the image, with the commands `migrate` and `doctor` in it | 2.0.0, for Linux on x86-64 | `registry.example.com/booking-api:2.0.0` |
| its signature | made with our key | beside the image |
| the guide "Installing the Booking API 2.0", with each setting of `booking.env` | for 2.0.x | the help page; `docs/install.md` in the tag |
| the description of the interface, version 2 | 2.0 | `booking.example/api/v2` |
| the changelog, with what a program of the hotel has to change | 2.0.0 | the help page |
| the letter, with "For the hotel" | 2027-02-02 | by mail |

Not in it: Docker, PostgreSQL and the web server, which the guide says where to get; the hotel's own programs, which their makers have to change.

## Before

- The approval of 2.0.0 stands in the issue of the release.
- The tag `v2.0.0` is set.
- You need the right to run the job `publish`, and a computer outside our network with Docker and `cosign`.

## Steps

| | Step | Who | It worked when |
|---|---|---|---|
| 1 | start the job `publish` on the tag; it builds the image, signs it and puts it into the registry | Petr Ivanov | the job is green |
| 2 | from outside our network, fetch the image and check it by step 1 of "For the hotel" | Elena Volkova | `cosign` reports the signature as verified |
| 3 | put the guide and the changelog on the help page | Elena Volkova | both open without signing in |
| 4 | send the letter | Elena Volkova | no mail comes back within the hour |
| 5 | write into the issue of the release what was delivered, to whom and when | Petr Ivanov | each hotel of `files/own-servers` stands there |
| 6 | call each hotel that has not answered after a week | Elena Volkova | each says that it has the letter |

**Step 1 fails:** nothing has gone out; correct it and start the job again. **Step 2 fails:** stop, take the image out of the registry with `registry hide booking-api:2.0.0`, and call Petr Ivanov, 555-0117. After step 4 nothing is taken back: a fault is corrected by 2.0.1, and the hotels hear of it the same day.

---

# For the hotel

**Version 2.0.0 is ready for you.** You decide when to install it; plan an hour, at a time when no guest books. Version 1.5 gets corrections until 30 June 2027.
With this mail belong the image, the guide "Installing the Booking API 2.0" and the changelog, the last two on `booking.example/help`. If one of them is missing, tell us before you begin.

## Does it fit?

| You have | Then |
|---|---|
| 1.5.0 or 1.5.1 | go on below |
| 1.4 or earlier | bring it to 1.5.1 first, by the guide for 1.5 |
| PostgreSQL 14 | bring it to 15 or later first; 2.0.0 does not start with 14 |
| programs of your own that read bookings | their maker has to change them before; what, stands in the changelog |

## 1. Is it from us?

```sh
docker pull registry.example.com/booking-api:2.0.0
cosign verify --key booking.pub registry.example.com/booking-api:2.0.0
```

`booking.pub` is the key you saved when you installed 1.5, not one from a mail. If `cosign` reports an error, do not go on, and call us.

## 2. Back up, before anything else

```sh
docker stop booking
pg_dump --format=custom --file=booking-1.5.dump "<DATABASE_URL>"
pg_restore --list booking-1.5.dump
```

From now on your guests cannot book. The last command has to show the table `booking`. Copy the file to another computer.

## 3. Install

By "Upgrade from 1.5" in the guide. **`migrate` rewrites your bookings, and 1.5 cannot read them afterwards.** It takes about a minute for 100,000 bookings, and can be started again if it stops.

It is done when `booking doctor` reports no booking and a test booking goes through.

## If you want to go back

```sh
docker rm -f booking
pg_restore --clean --if-exists --dbname="<DATABASE_URL>" booking-1.5.dump
```

Then start 1.5.1 by the guide for 1.5. **The bookings made since the backup are lost**, so decide on the first day, and keep a list of the new ones until then.

## Questions

support@booking.example or 555-0140, Monday to Friday, 08:00 to 18:00. Tell us the day you plan, and one of us stays at the phone. Please answer this mail with a word, so that we know it reached you.
````
