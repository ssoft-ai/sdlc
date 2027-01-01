# Typical source code of a new part

Follow the form of the example below, and replace the content with that of the code at hand.
The rule takes its limits as values, gives the reason of each refusal and runs without the database; the service connects it and holds no part of it.

````java
package com.example.booking.core;

public enum Refusal { NOT_ON_WHOLE_MINUTE, TOO_SHORT, TOO_LONG, TAKEN }
````

````java
package com.example.booking.core;

import java.time.Duration;
import java.time.Instant;
import java.util.Optional;

public record LengthRule(Duration shortest, Duration longest) {

    public Optional<Refusal> refusalOf(Slot slot) {
        if (!onWholeMinute(slot.startAt()) || !onWholeMinute(slot.endAt())) {
            return Optional.of(Refusal.NOT_ON_WHOLE_MINUTE);
        }
        Duration length = Duration.between(slot.startAt(), slot.endAt());
        if (length.compareTo(shortest) < 0) {
            return Optional.of(Refusal.TOO_SHORT);
        }
        if (length.compareTo(longest) > 0) {
            return Optional.of(Refusal.TOO_LONG);
        }
        return Optional.empty();
    }

    private static boolean onWholeMinute(Instant instant) {
        return instant.getEpochSecond() % 60 == 0 && instant.getNano() == 0;
    }
}
````

````java
package com.example.booking.core;

public final class BookingService {

    private final Rules rules;
    private final Bookings bookings;

    public BookingService(Rules rules, Bookings bookings) {
        this.rules = rules;
        this.bookings = bookings;
    }

    public BookingId book(Slot slot, EmployeeId employee) {
        rules.lengthInForce().refusalOf(slot).ifPresent(refusal -> {
            throw new BookingRefused(refusal);
        });
        return bookings.addUnlessTaken(slot, employee)
            .orElseThrow(() -> new BookingRefused(Refusal.TAKEN));
    }
}
````

`Rules` and `Bookings` are interfaces of this package; the package that stores implements them.
The database itself rejects bookings that overlap, as several may arrive at the same moment, and `addUnlessTaken` then gives nothing.
`BookingRefused` carries the reason, so that no caller takes a refused booking for one that was made.
