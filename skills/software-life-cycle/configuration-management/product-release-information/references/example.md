# Typical product release information

Follow the form of the example below, and replace the content with that of the product at hand.

````markdown
# Changelog of the Booking API

The first number of a version changes when a client has to change, the second when something is added, the third for corrections alone.

## Not released yet

### Added

- A guest can add a note of up to 500 characters to a booking.

## 2.0.0 - 2 February 2027

### Breaking

- `GET /bookings` returns at most 100 bookings at a time. A client that reads more has to follow the field `next`; see "Reading long lists" in the guide.
- Times carry the offset of the hotel, such as `2027-02-02T14:00:00+01:00`, and are no longer in universal time. A client has to read the offset, or it shows a wrong hour.
- `POST /login` is gone. Use an access key.

### Changed

- The list of a month comes in 0.4 seconds instead of 3 for a hotel with 200 rooms.

### Upgrade

You need PostgreSQL 15 or later, with which 1.5 runs too. From a version before 1.5, go to 1.5.1 first.

1. Move your clients to access keys while you still run 1.5.
2. Stop the service and back up the database: 1.5 cannot read it after the next step.
3. Install 2.0.0 and run `booking migrate`. It takes about a minute for 100,000 bookings; if it stops, start it again.
4. Run `booking doctor`. If it reports no booking, start the service; otherwise go back.

To go back, install 1.5.1 and restore the backup; bookings made since are lost.

### Known problems

- A booking moved across a change of the clock shows the former hour in the calendar file. The site shows the right one.

## 1.5.1 - 21 December 2026

### Security

- A guest could read the name on another guest's booking by changing the number in the address. High severity; 1.4.0 to 1.5.0 are affected, as `booking --version` shows. If you cannot upgrade, turn off "Guest links" in the settings.

## 1.5.0 - 16 December 2026

### Added

- A guest can move a booking to another day without cancelling it, at the price first paid.

### Deprecated

- `POST /login` goes with 2.0.0. An access key, there since 1.4.0, does the same.

### Corrected

- A slot is free again when its payment times out. Before, it stayed taken until the next day.
````
