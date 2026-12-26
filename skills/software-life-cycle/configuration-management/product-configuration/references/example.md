# Typical product configuration

Follow the form of the example below, and replace the content with that of the product at hand.

````markdown
# Self check-in terminal 1.0: parts and settings

Baselined on 13 July 2027 by Jonas Weber, who decides on each change.

## Parts

| Part | Model or version | Place |
|---|---|---|
| computer | BoxPC 210, 8 GB, 128 GB | behind the screen |
| card reader | ReadOne S, firmware 3.4; older ones read no new identity cards | front |
| key dispenser | CardFeed 60, firmware 2.1, in the frame TF-12 | front, the slot 95 cm above the ground |
| touch screen | TouchView 15 | front |
| telephone | LineTalk 2 | front |
| power supply | VoltBox 120, 24 V, 5 A | bottom |
| housing with door | drawing TF-10, edition 2 | |
| program | 1.0.0, commit `c41d7ae`, on Debian 13.4 | on the computer |
| **from the hotel** | locks that take the cards of the dispenser | |
| **our service** | Booking API 2.0 to 2.2; not 1.5, which sends times without their zone | |

## Connections

| From | To | By |
|---|---|---|
| computer | card reader, dispenser, screen, telephone | USB, ports 1 to 4 in this order |
| computer | screen | HDMI |
| **hotel** | power supply; computer; telephone | 230 V; network cable; telephone line |
| power supply | computer, dispenser, screen | 24 V |
| program | Booking API | HTTPS, `booking.example`, port 443; "The interface of the Booking API", 2.0 |

The program finds the devices by their ports. The terminal answers no request from the network.

## Settings

They stand in `/etc/terminal/settings.toml`, which wins over the defaults of the program.

| Setting | Value | |
|---|---|---|
| `help.after` | 1 min | then a person is offered by telephone; F-2 asks for one within 2 min |
| `card.wait` | 20 s | the dispenser has the same value in its own menu |
| `id.keep` | 0 h | nothing read from an identity card is stored |
| `hotel`, `zone`, `help.number` | differ by hotel | set by Lena Brandt; see the installation record |
| `api.key` | secret | in the vault, under `terminal/` |

## What a terminal has

On the computer, `terminal show` lists versions, devices and settings, and says whether the key is set; it changes nothing. The rest has labels inside the door.

Where something differs, change nothing and ask Lena Brandt.
````
