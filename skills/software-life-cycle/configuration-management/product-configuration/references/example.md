# Typical product configuration

The example below is the configuration of a small system, a terminal at which hotel guests check in by themselves.
Follow its form: what the product consists of, then its connections, then the settings with their values, then how one reads them back.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Self check-in terminal 1.0: what it is made of and how it is set

Version 1.0, baselined on 2027-07-13 by the decision of Jonas Weber. Kept by Lena Brandt, who tried a terminal made by this page with ST-2 on 2027-07-06.
Every terminal is made and compared by it. The hotel Lindenhof gets the first on 2027-07-20.

```mermaid
flowchart LR
    G[Guest] --> S[EL-4 Screen] --> C[EL-1 Computer with EL-8 Program]
    R[EL-2 Card reader] --> C
    C --> D[EL-3 Key dispenser]
    C --> T[EL-7 Telephone]
    P[EL-5 Power supply] --> C & D & S
    C -->|network of the hotel| B[Booking API]
    C -->|network of the hotel| E[ExamplePay]
    T -->|telephone line of the hotel| H[Person on the phone]
```

The locks, the network, the telephone line and the 230 V belong to the hotel.

## Parts

| | Part | Model or version | Belongs to | |
|---|---|---|---|---|
| EL-1 | computer | BoxPC 210, 8 GB, 128 GB, no fan | the housing, behind the screen | bought |
| EL-2 | reader for identity and payment cards | ReadOne S, its program 3.4 | the front | bought; ExamplePay accepts this model only |
| EL-3 | key dispenser | CardFeed 60, with the frame TF-12 | the front, the slot 95 cm above the ground | bought; the locks of the hotel take its cards |
| EL-4 | screen | TouchView 15, readable in the sun | the front | bought |
| EL-5 | power supply | 24 V, 5 A | the bottom of the housing | bought |
| EL-6 | housing with heating | drawing TF-10 | - | made by our workshop, certified for -20 to 40 degrees |
| EL-7 | telephone with loudspeaker | LineTalk 2 | the front | bought |
| EL-8 | program | 1.0.0, commit `c41d7ae` | EL-1 | ours |
| | with | Debian 13, Python 3.13, `hoteltime` 1.0.0 and the 23 packages of its lock file | EL-1 | |

Each part is there once. A feed roller for EL-3 and 200 cards go with every terminal.

## Connections

| From | To | By | Described in |
|---|---|---|---|
| EL-1 | EL-3 | USB, port 1; EL-1 can switch the 24 V of EL-3 | "Element EL-3: key dispenser" |
| EL-1 | EL-2 | USB, port 2 | the data sheet, edition 7 |
| EL-1 | EL-7 | USB, port 3 | its data sheet, edition 2 |
| EL-8 | Booking API | interface 2.0, HTTPS | "The interface of the Booking API", version 2.0 |
| EL-8 | ExamplePay | its interface for terminals, version 4, HTTPS | the pages of ExamplePay; not used by 1.0.0, as guests cannot pay at the terminal yet |

The ports are fixed: EL-8 finds the devices by them.

## Network

- By cable to the router of the hotel. The router gives the address; it is always the same.
- Outward only, port 443, to `booking.example`, `pay.example.com` and `registry.example.com`, from which it fetches its updates.
- **Nothing gets in.** The terminal answers no request from the network, not even from the desk. We see it through what it sends.
- It takes the time from the answers of the Booking API, and asks no time server.

## Settings

In `/etc/terminal/settings.toml`. They come with the program, except those of the hotel below.

| Setting | Value | |
|---|---|---|
| `languages` | `de, en` | another needs its texts |
| `arrivals.refresh` | 5 min | how old the list may be when the line fails; less loads the Booking API for nothing |
| `help.after` | 4 min | offers a person when a check-in takes longer; required by P-1, not to be raised |
| `card.wait` | 20 s | is set in the dispenser too; both have to be the same |
| `card.low` | 5 cards | with fewer the desk is told to fill it; the dispenser counts, and its value is the same |
| `dispenser.timeout` | 10 s | then its power is switched off and on once |
| `id.keep` | 0 | what is read from an identity card is never stored; not to be changed (S-2) |
| `update.window` | 13:00 to 15:00 | no guest is at the terminal then; Lena Brandt starts each update herself |

| Of the hotel | Lindenhof | Set by |
|---|---|---|
| `hotel` | `lindenhof` | Lena Brandt, at the installation |
| `zone` | `Europe/Berlin` | the same |
| `night.ends` | 12:00 | the same, by what the hotel says |
| `help.number` | the number of the person on the phone | the manager; the agreement runs until the end of 2027 |

What other hotels set stands in the installation record of each.

**Secret:** the access key of the Booking API and that of ExamplePay lie encrypted on EL-1. They are entered at the installation. Ours are in the vault under `terminal`.

## Goes together

Booking API 2.0 to 2.2, tried with staging. With 1.5 it does not work: the dates have no offset there.
EL-2 only with its program 3.4 or later; before that it reads no identity card with a chip of the newer kind.

## What a terminal has

Touch the upper left corner of the start page for 5 seconds. The service page shows the version of the program, the models and programs of the devices, and all settings but the secret ones. "Send" puts the same into our store of logs.
Something differs: ask Lena Brandt before you change it. Either it was agreed with the hotel and stands in its installation record, or the terminal is set back to this page.

An element or a value changes by an issue in `terminal`, decided by Jonas Weber; then there is a new version of this page.
````
