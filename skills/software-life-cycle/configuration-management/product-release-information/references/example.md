# Typical product release information

The example below is a part of the changelog of a small web service.
Follow its form: the newest release first, the part for changes not released yet above it, the changes of a release under a heading for each kind.
Leave out the heading of a kind that has no entry.
Replace the content with that of the project at hand.

````markdown
# Changelog

All releases of the Booking API. The first number changes when a client has to change, the second when something is added, the third when only errors are corrected.
Help: support@booking.example. Supported: 2.0 and, until 2027-06-30, 1.5.

## Not released yet

### Added

- A guest can add a note to a booking, up to 500 characters.

## 2.0.0 - 2027-02-02

### Breaking

- `GET /bookings` returns at most 100 bookings at a time. A client that reads more has to follow the field `next`; see "Reading long lists" in the guide.
- `POST /login` is removed. Use the access keys, available since 1.4.0.
- Dates are returned with the offset of the hotel, such as `2027-02-02T14:00:00+02:00`, not in universal time. A client that takes them as universal time has to read the offset.

### Upgrade

1. Bring PostgreSQL to 15 or later; this release requires it.
2. Move your clients to access keys while you still run 1.5.
3. Back up the database: the upgrade rewrites the table of the bookings, and 1.5 cannot read it afterwards.
4. Run `booking migrate`; it takes about a minute for 100,000 bookings and can be started again if it stops.
5. Check with `booking doctor` that no booking is reported.

To return to 1.5, restore that backup; the bookings made since are lost.

### Known problems

- A booking moved across a change of the clock shows the old hour in the calendar file. Open the booking on the site to see the right one.

## 1.5.1 - 2026-12-21

### Security

- A guest could read the name on another guest's booking by changing the number in the address (high severity, 1.4.0 to 1.5.0). If you cannot upgrade, turn off guest links in the settings.

## 1.5.0 - 2026-12-16

### Added

- A guest can move a booking to another time without cancelling it, at the price first paid.

### Deprecated

- `POST /login` will be removed in 2.0.0. Use the access keys.

### Corrected

- A slot is free again when its payment times out; before, it stayed taken until the next day.

### Known problems

- A booking moved across a change of the clock shows the old hour in the calendar file. Open the booking on the site to see the right one.
````
