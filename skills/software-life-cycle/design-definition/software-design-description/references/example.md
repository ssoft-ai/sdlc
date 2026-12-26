# A typical software design description

The example below is the description of a software item of a small web service, the item that books the rooms, kept as a file beside its code.
Follow its form: a table of fields for the identification and the state, a heading per other element of Content in its order, the units and the interfaces in tables with an identifier each, the requirements the item does not meet named with what meets them, an element whose condition does not hold kept with the reason.
Replace the content with that of the software at hand.

````markdown
# Software design description: Reservation API

| Field | Value |
|---|---|
| Software item | Reservation API, the software item SI-2 of the Room booking service: the calls that book a room and list the bookings of a room |
| Version | 2.1 |
| State | Baselined |
| Built to | software requirements specification 1.3; architecture description 1.2 |

The other items of the service - SI-1 Web client, SI-3 Administration, SI-4 Calendar feed and SI-5 Sign-in - have descriptions of their own.

## Item-wide decisions

| Id | Decision | Rationale |
|---|---|---|
| DD-1 | A booking is confirmed to the employee only after it is stored; the employee sees it confirmed, or rejected with the reason | a booking shown and then lost is a lost meeting (F-2, H-2) |
| DD-2 | The item keeps no session in memory: it verifies the signed session cookie SI-5 issues, which carries the uid, the name and the department of the employee, so any instance serves any call and no call reaches the directory | instances restart and scale without logging users out, and open sessions outlive a directory outage (Q-1, H-1); a department changed in the directory applies from the next sign-in (B-1) |
| DD-3 | An overlap is rejected by the database in the statement that stores the booking, not checked in memory beforehand | no concurrent call books a slot already taken; see decision record DR-7 |
| DD-4 | The limits of a slot are read from the booking rule the office manager keeps in the database, never fixed in the code | a rule changes with no new release (Q-2) |
| DD-5 | Each unit is a class of a Spring Boot 3.3 application in Java 21, tested by its own JUnit 5 tests | the language and the test tools the project's contributor guide sets |

## Structure

The components are those the architecture description 1.2 gives SI-2; this description details each down to its units.

| Id | Design entity | Kind | Responsibility | Uses |
|---|---|---|---|---|
| C1 | Web API | component | receives the calls of IF-1, checks the session, returns the responses | C2, C3 |
| C1.1 | BookingHandler | unit | serves the calls of IF-1: gets the employee from C1.2 before anything else, parses the request, calls C2.2 or C3.1 and maps the result to the response IF-1 gives | C1.2, C2.2, C3.1 |
| C1.2 | SessionVerifier | unit | gives the employee of a session cookie that is well formed, rightly signed and not expired, and nothing for any other | - |
| C2 | Booking core | component | holds the rules of booking | C3 |
| C2.1 | SlotValidator | unit | accepts a slot whose start and end fall on whole minutes and whose length in minutes lies within the minimum and the maximum of the rule in force, bounds included | C3.2 |
| C2.2 | BookingService | unit | validates the slot and stores the booking, charged to the department of the employee | C2.1, C3.1 |
| C3 | Storage | component | keeps the bookings; reads the rooms and the booking rule SI-3 keeps | the database |
| C3.1 | BookingRepository | unit | stores a booking of a bookable room and lists the bookings of a room on a day; turns the rejections of the database into `Overlap` and `NoRoom` | - |
| C3.2 | RuleReader | unit | gives the booking rule in force, read anew from `booking_rule` when its copy is older than 1 minute; throws `StorageUnavailable` where the read fails or finds no row | - |
| C3.3 | RetentionJob | unit | `run()`, started each day at 02:00 UTC by the scheduler of the framework, deletes the bookings whose `endAt` lies more than 2 years before the run; a run repeated by another instance deletes nothing more | - |

BookingService.book, the unit with the most logic, in pseudocode:

```
book(employee, roomId, slot):
    if not SlotValidator.accepts(slot): return Rejected(INVALID_SLOT)
    try:
        id = BookingRepository.insert(roomId, slot, employee)
        return Confirmed(id)
    on Overlap: return Rejected(OVERLAP)
    on NoRoom: return Rejected(NO_ROOM)
```

## Requirements allocation

The architecture description 1.2 allocates to this item the requirements below.

| Requirement | Refined for the item | Components | Units |
|---|---|---|---|
| F-1 book a free room for a slot of 15 to 480 minutes | a booking of a bookable room for a slot on whole minutes within the rule in force is confirmed; the bookings of a room on a day are listed, so the web client shows the free slots | C1, C2, C3 | C1.1, C2.1, C2.2, C3.1, C3.2 |
| F-2 reject an overlapping booking | a booking whose insert the database rejects as an overlap is rejected | C2, C3 | C2.2, C3.1 |
| F-3 answer within 1 s for 95% of the requests | each call of IF-1 within 1 s for 95% of the calls and 5 s at most | C1, C2, C3 | C1.1, C2.2, C3.1, C3.2 |
| B-1 charge a booking to the department | a booking stores the department of the session it is made in | C1, C2, C3 | C1.2, C2.2, C3.1 |
| S-1 names shown to authenticated employees only | each call of IF-1 without a valid session gets `401` and no data | C1 | C1.1, C1.2 |
| D-1 a booking holds room, slot, employee, department, kept 2 years | a booking stores these, and is deleted no earlier than 2 years after its end | C3 | C3.1, C3.3 |
| L-1 delete personal data 2 years after the last booking | a booking is deleted by the first run of C3.3 more than 2 years after its end; the personal data of an employee go with the last booking of the employee | C3 | C3.3 |
| H-1 keep open sessions while the directory is unreachable | a session is verified with no call to the directory | C1 | C1.2 |
| H-2 restore every confirmed booking after a failure | a booking is confirmed only after its insert is committed | C2, C3 | C2.2, C3.1 |
| Q-1 available 99.5% of working hours | an instance holds no session, so any instance serves any call | C1 | C1.2 |
| Q-2 a booking rule changed with no new release | a rule changed in `booking_rule` is in force within 1 minute, with no restart | C2, C3 | C2.1, C3.2 |

The other requirements of the specification 1.3 are met outside the item:

| Requirements | Met by |
|---|---|
| F-4, E-1, E-2 | SI-1 Web client |
| I-1; H-1 for new logins | SI-5 Sign-in |
| I-2 | SI-4 Calendar feed |
| O-1; Q-2 for changing a rule; B-1 for the cost report | SI-3 Administration |
| F-3, Q-1 and S-1 in the other items | those items, in their descriptions |
| C-1, P-1, P-2; Q-1 for running the instances | the container image and the deployment description of the service; P-2 also the migrations of the database design DBD-1 |
| U-1, U-2 | the help page and the guide of the user documentation |
| AC-1 | the trial use of the service; no design entity |

## Traceability

Each component traces to the component of the same identifier SI-2 has in the architecture description 1.2, each unit to its component, and each design entity to the requirements of its rows in Requirements allocation.
The tracker holds the same traces for the traceability record.

## Concept of execution

```mermaid
sequenceDiagram
    participant B as Web client
    participant H as C1.1 BookingHandler
    participant V as C1.2 SessionVerifier
    participant S as C2.2 BookingService
    participant A as C2.1 SlotValidator
    participant Q as C3.2 RuleReader
    participant R as C3.1 BookingRepository
    B->>H: POST /bookings
    H->>V: employee(cookie, now)
    V-->>H: employee, or nothing
    H->>S: book(employee, roomId, slot)
    S->>A: accepts(slot)
    A->>Q: current()
    Q-->>A: rule, from its copy or the database
    A-->>S: true or false
    S->>R: insert(roomId, slot, employee)
    R-->>S: id, or Overlap or NoRoom
    S-->>H: Confirmed or Rejected
    H-->>B: 201, 400, 401, 409 or 503
```

`GET /bookings` goes from C1.1, after C1.2, straight to `BookingRepository.onDay`.
A call runs on a thread of its own from end to end; no call waits on another.
C3.3 runs on the scheduler's thread, apart from the calls.
Timing constraints: F-3, 1 s for 95% of the calls; each statement of IF-3 cut at 2 s; a session ends at its `exp`; a changed rule in force within 1 minute (Q-2).

## Interfaces

| Id | Between | Detailed design |
|---|---|---|
| IF-1 | SI-1 and C1, external | `POST /bookings` with `{"roomId", "startAt", "endAt"}`: `201` with `{"id"}`; `400` with `{"reason"}` of `INVALID_REQUEST`, `INVALID_SLOT` or `NO_ROOM`; `409` with `{"reason": "OVERLAP"}`. `GET /bookings?roomId=&date=`: `200` with `[{"id", "startAt", "endAt", "employeeName"}]` as IF-10 gives them; `400` with `{"reason": "INVALID_REQUEST"}`. Any call: `401` without a valid session; `503` with `{"reason": "UNAVAILABLE"}` on `StorageUnavailable`. `INVALID_REQUEST` answers a body or a parameter missing or not parsed |
| IF-2 | SI-5 and C1.2, external | the cookie `session` SI-5 sets in the browser at sign-in, holding a Session; C1.2 verifies it with the key SI-5 signs it with |
| IF-3 | C3 and the database, external | the tables `booking` (read, insert, delete), `room` and `booking_rule` (read) of DBD-1, through JDBC with up to 10 connections per instance; each statement, the wait for a connection included, fails after 2 s |
| IF-4 | C3 and SI-3, SI-4, through the database, external | SI-3 writes `room` and `booking_rule`, which C3 reads; SI-3 and SI-4 read `booking`, which C3 alone writes; the columns as Data gives them |
| IF-5 | C1.1 and C1.2 | `SessionVerifier.employee(String cookie, Instant now): Optional<Employee>`, empty where the cookie is absent, malformed, wrongly signed or expired |
| IF-6 | C1.1 and C2.2 | `BookingService.book(Employee, UUID roomId, Slot): Confirmed(UUID id) or Rejected(Reason)`, `Reason` being `INVALID_SLOT`, `NO_ROOM` or `OVERLAP`; throws `StorageUnavailable` only |
| IF-7 | C2.2 and C2.1 | `SlotValidator.accepts(Slot): boolean`; passes on `StorageUnavailable` from C3.2 |
| IF-8 | C2.1 and C3.2 | `RuleReader.current(): BookingRule`; throws `StorageUnavailable` |
| IF-9 | C2.2 and C3.1 | `BookingRepository.insert(UUID roomId, Slot, Employee): UUID`: inserts and commits, in a statement, the booking with a new random id only where the room exists and is bookable; throws `Overlap` on SQLSTATE `23P01`, `NoRoom` where no row is inserted, `StorageUnavailable` on any other failure |
| IF-10 | C1.1 and C3.1 | `BookingRepository.onDay(UUID roomId, LocalDate day): List<Booking>`: the bookings of the room starting before the end of the UTC day and ending after its start, ordered by `startAt`; throws `StorageUnavailable` |
| IF-11 | the container platform and SI-2, external | the settings of Data read from the environment at start, the start failing where one is missing; the log on standard output, naming a booking by its id alone; on stop, the calls in progress end unconfirmed |

## Interfacing entities

| Entity | Passes to the item | Receives from it | Interface |
|---|---|---|---|
| Web client SI-1, in the browser of an employee | bookings, requests for the bookings of a room, the session cookie | confirmations, rejections with the reason, the bookings of a room with the names | IF-1; up to 300 users at once |
| Sign-in SI-5 | the session cookie, through the browser | - | IF-2 |
| Administration SI-3 | the rooms and whether each is bookable; the booking rule | the bookings, for the cost report | IF-4 |
| Calendar feed SI-4 | - | the bookings, for the feeds | IF-4 |
| Database | the stored bookings, the rooms, the booking rule | statements | IF-3 |
| Container platform | the settings of Data; the start and the stop of the instances | the log, on standard output | IF-11 |

## Protocols

| Interface | Protocol |
|---|---|
| IF-1 | HTTP 1.1 over TLS 1.3; JSON bodies in UTF-8, times in ISO 8601 UTC, dates as `YYYY-MM-DD` |
| IF-2 | HTTP cookies, `HttpOnly`, `Secure`, `SameSite=Strict`, path `/` |
| IF-3, IF-4 | the PostgreSQL protocol version 3 over TLS 1.3 |

## Data

| Data structure | Field | Format | Purpose |
|---|---|---|---|
| Booking | id | UUID | identifies the booking |
| | roomId | UUID | the room booked |
| | startAt, endAt | UTC timestamp, whole minutes | the slot |
| | employeeUid | string, up to 64 characters | who booked |
| | employeeName | string, up to 128 characters | the name shown with the booking |
| | department | string, up to 64 characters | where the booking is charged |
| | createdAt | UTC timestamp | when the booking was confirmed |
| Room, read only | id | UUID | identifies the room |
| | bookable | boolean | false while the office manager has the room closed |
| BookingRule, read only | minMinutes, maxMinutes | integers; 15 and 480 at delivery | the bounds of the length of a slot |
| Session | uid, name, department | strings, sizes as in Booking | the employee; read as an `Employee` |
| | exp | integer, seconds since 1970-01-01 UTC | when the session expires |
| Slot | startAt, endAt | UTC timestamp | the slot a call asks for |

- Session encoding: the cookie value is `<payload>.<signature>`, the payload the base64url of the UTF-8 JSON of the fields, the signature the base64url of its HMAC-SHA256 under `SESSION_KEY`, each without padding.
- Input and output: the JSON bodies of IF-1, the cookie of IF-2, the rows of IF-3.
- Volume: about 2,000 bookings a day, at most 50 calls a second; about 1.5 million bookings, about 500 MB, over the 2 years they are kept.
- Storage: the bookings in the PostgreSQL database of the service, beside the rooms and the rule SI-3 keeps; the database rejects with SQLSTATE `23P01` a booking that overlaps another of its room, and commits a booking before it is confirmed.
  Its schema stands in the database design DBD-1.
- Settings, read from the environment at start: `DATABASE_URL`, `DATABASE_USER`, `DATABASE_PASSWORD` and `SESSION_KEY` (base64, 32 bytes), the password and the key from the secret store of the platform.
- Naming: camelCase in JSON and in the code; in the database the same names in snake_case, such as `start_at` for `startAt`.

## Performance

| Characteristic | Design that achieves it |
|---|---|
| F-3: 95% of the calls of IF-1 within 1 s, none later than 5 s, 300 users at once | the overlap checked in the insert statement (DD-3); no call to the directory (DD-2); the rule read anew at most every minute (C3.2); each statement cut at 2 s (IF-3), so a booking takes 4 s of the database at most |

## Security

- S-1: every call of IF-1 passes C1.2 first; without a valid session it gets `401` and no data.
- Sessions: verified by their HMAC-SHA256 signature, compared in constant time, and their `exp`; `SESSION_KEY` comes from the secret store of the platform and is shared with SI-5 alone.
- The database is reached over TLS with the account of the item, which may read, insert and delete in `booking` and only read `room` and `booking_rule`.
- The log names a booking by its id and holds no name, uid or department.
- L-1: C3.3 deletes the bookings, and with them the personal data, 2 years after their end.

## Error handling

| Error or failure | Detected by | Handling | Recovery |
|---|---|---|---|
| A body or a parameter missing or not parsed | C1.1 | `400` with `INVALID_REQUEST` | - |
| No session, a wrong signature or an expired session | C1.2 | `401`; nothing else is done | the employee signs in again through SI-5 |
| A slot out of the rule in force | C2.1 | rejected, `400` with `INVALID_SLOT` | - |
| A room unknown or not bookable | C3.1 | rejected, `400` with `NO_ROOM` | - |
| An overlap | C3.1, from the database | rejected, `409` with `OVERLAP` | - |
| The database unreachable, a statement over 2 s, or no row in `booking_rule` | C3.1, C3.2 | `StorageUnavailable`, `503` with `UNAVAILABLE`; nothing is confirmed | the employee repeats the call; the next call tries the database again |
| A run of C3.3 fails | C3.3 | logged | the run of the next day deletes what is left |
| An instance stops | the container platform | the calls in progress fail unconfirmed | another instance serves the next calls; every confirmed booking is committed (H-2) |

## Reusable elements

Not applicable: the item reuses no element of an earlier design or of another project - the libraries it is coded with are technologies DD-5 selects - and provides none for reuse, its units serving this item alone.
````
