# Typical infrastructure descriptions

The first example below describes the servers on which a small company builds its products.
Follow its form: what hangs on what in a picture, then the parts, then what one does with them, then what happens when one fails.
The second is the first page a newcomer to a small project gets, to have the work running on their own computer.
The third is the data sheet of a single device.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Where and with what we build

The README of `build-config`. Kept true by Petr Ivanov, who held it against both machines on 2028-03-01. Valid.
For everyone who builds with us, and for whoever has the week in the platform team. The servers our service runs on are not in here.

```mermaid
flowchart LR
    D[a developer] -->|push, tag| H[repository host<br>git.example.com]
    H -->|job| B1[build-1<br>North]
    H -->|job| B2[build-2<br>South]
    B1 & B2 -->|image, package| R[registry<br>registry.example.com]
    B1 & B2 -->|result, log| H
    R -->|image| P[platform<br>the service]
    R -->|update| T[terminals<br>at the hotels]
```

It builds, tests and publishes the Booking API, the calendar, the program of the terminal and the packages of the shelf. It ends at the registry: how an image gets into use stands in the runbook of each product.

## The parts

| | What it is | What it does | Looked after by |
|---|---|---|---|
| repository host | a program on the platform, in North | keeps the code, gives out the jobs, keeps logs and lists of the builds, holds the secret store | the platform team |
| `build-1` | a server of ours: 8 cores, 32 GB, two disks of 1 TB, each with the same on it | four jobs at a time | Marek Dahl |
| `build-2` | a machine on the platform, in South: 4 cores, 16 GB, 200 GB | two jobs at a time | Marek Dahl |
| registry | a program on the platform, in North | keeps images and packages | the platform team |

Neither machine is special: a job runs on whichever is free. The machines ask the host for work, the host never calls them. Nothing can reach them from the internet.
Between them and the products there is only the file `.pipeline.yml` of each repository, which says what is done at a push and at a tag, and the names of the images in the registry.

## How they are set

What is in `build-config` counts, file `machines.yml`. A job compares both machines with it each night and writes into `#platform` when something differs.

| | | Why |
|---|---|---|
| Docker | 27.3 on both | a hotel gets the same from either |
| a job ends after | 30 minutes | one that hangs would hold up the others |
| base images are fetched anew | each Sunday | |
| old images are deleted | on the first Monday of a month | |
| the signing key | given to jobs of a tag only | whoever has it can give the hotels a false service |

## What you want to do

**See why your build failed.** The merge request shows a red cross; behind it is the log. You need nothing but your account of the repository host. From home too.

**Build once more.** "Retry" beside the job. The same fault on both machines: it is your change. On one only: write to `#platform`.

**Build something new.** Copy `.pipeline.yml` from `shelf`, it is the shortest. Name no machine in it, and count on nothing that an earlier job has left behind.

**Change a setting.** A merge request in `build-config`. Petr Ivanov approves it; the machines take it within the hour.

**Need a program on the machines?** Put it into the image your job runs in. On the machines themselves there is Docker, and nothing else is added.

## Setting a machine up

An hour and a half; Nora Lindqvist did it alone on 2028-02-24. You need the role `platform-admin`, which Marek Dahl gives.

1. A machine with Debian 13 and 200 GB or more, that reaches `git.example.com` and `registry.example.com`.
2. In the host, "Machines", "New": copy the token. It is valid for an hour.
3. On the machine: `./setup.sh <name>`, and give it the token when it asks. It ends with `machine <name> ready`.
4. Enter it in `machines.yml` with the number of its jobs.
5. Start the pipeline `selftest` on it. Green: it is in use from now on. Red: take it out of `machines.yml`, and ask Petr Ivanov.

**Taking one out:** set its jobs to 0 in `machines.yml`, wait until the running ones are done, then switch it off. `build-1` may be switched off at the button only after that: a job cut off in the middle of publishing leaves a tag without a signature.

## When something is gone

| Gone | What stops | Until it is back |
|---|---|---|
| a machine | nothing, but you wait longer | the other goes on by itself |
| both | tests, merges, releases | nobody releases; `#platform`, at night nobody |
| the repository host | all work with the code | commit at home, push later; `#platform` |
| the registry | releases; the service goes on running, but cannot be started anew | at night too: 555-0160 |

## What they cannot do

- Programs for phones: Halden Mobile built the arrivals app on machines of its own. A corrected one we would build on Petr Ivanov's notebook, by its guide.
- Trying the terminal with its devices: that is done in the workshop.

## Planned

By the end of 2029 `build-1` goes and is not replaced; the reason stands in "What we work with in 2028, and where it is to go".
````

````markdown
# Your first day: get it running on your computer

Valid since 2027-06-14; last followed by Nora Lindqvist on that day, in 2 hours. Kept true by whoever began last.

**You need** a notebook with 16 GB, Git, Docker 27 and an account of `git.example.com`, from Olga Smirnova.

1. `git clone https://git.example.com/booking/api.git`, then `cd api`.
2. `docker login registry.example.com` with the same account.
3. `make up` fetches the database and the service, and fills in a hotel with made-up guests. It takes 10 minutes the first time.
4. Open `http://localhost:8080`: you see the hotel "Test" and its bookings.
5. `make test`: 3 minutes, all green.

| It says | |
|---|---|
| `port is already allocated` | something of yours uses 8080: `PORT=8081 make up` |
| `unauthorized` | step 2 again; your account has to be in the group `booking` |

`make down` stops it, `make reset` throws the data away. Nothing you do here reaches a hotel: there is no way from it to staging or production.
Real data of guests never go onto your notebook.
Stuck? `#booking`. And change this page where it was wrong.
````

````markdown
# Data sheet: `build-1`

As of 2028-03-01, Marek Dahl. Hangs in the rack too.

| | |
|---|---|
| What | server TowerLine 440 of Ferrant Computers, number TL4-20771, ours S-03 |
| In use | since 2023-03, in North, rack 4; builds our products |
| Has | 8 cores, 32 GB, two disks of 1 TB, power supply of 550 W |
| Runs | Debian 13, Docker 27.3; settings: `build-config`, `machines.yml` |
| Needs | 230 V, at most 28 degrees; draws 180 W at work |
| State | in order. Power supply new since 2028-01-12, warranty until 2029-01-12; the disks are five years old |
| Serviced | see "Build servers and workshop: due and done" |
| Switching off | only when `machines.yml` gives it 0 jobs and none is running |
| Help | `#platform`; Ferrant Computers, 555-0183, with the number above |
````
