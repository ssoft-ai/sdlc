# Typical installation guide

The example below is the guide by which a hotel installs a small web service on its own server.
Follow its form: what is needed first, then the shortest way to a working service, then what fewer readers need.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Installing the Booking API 1.5

For versions 1.5.x, on a Linux server with an x86-64 processor and Docker. To build the image yourself, see the readme.
The commands name 1.5.0: put the version you install in its place.

## You need

- Docker 27 or later, 2 GB of memory
- PostgreSQL 14 or later with an empty database the service may change, and its tools `pg_dump` and `pg_restore`
- `cosign`, to check the image
- a web server that serves your address over HTTPS
- the right to run `docker` on the server

## Install

1. Get the image and check its signature. Save the key from `https://example.com/keys/booking.pub` beside you first:

   ```sh
   docker pull registry.example.com/booking-api:1.5.0
   cosign verify --key booking.pub registry.example.com/booking-api:1.5.0
   ```

2. Write the settings into `booking.env`, readable by you alone. Replace each value in angle brackets:

   ```sh
   DATABASE_URL=postgres://<user>:<password>@<host>/<database>
   PUBLIC_URL=https://<address your guests use>
   ```

3. Prepare the database, then start the service. It listens on the server itself only:

   ```sh
   docker run --rm --env-file booking.env registry.example.com/booking-api:1.5.0 migrate
   docker run -d --name booking --restart unless-stopped --env-file booking.env -p 127.0.0.1:8080:8080 registry.example.com/booking-api:1.5.0
   ```

4. Check: `curl http://127.0.0.1:8080/health` answers `{"status":"ok","version":"1.5.0"}`.

5. Set your web server to pass `PUBLIC_URL` to port 8080 over HTTPS. Do not open port 8080 itself: the service trusts every caller on it.

## Start and stop

`docker stop booking` and `docker start booking`. The service starts again by itself after a restart of the server, unless you stopped it.

## Upgrade from 1.4

1. Back the database up: `pg_dump --format=custom --file=booking-1.4.dump "<DATABASE_URL>"`.
2. Stop and remove the container: `docker rm -f booking`. The bookings are in the database and stay.
3. Take step 1 above, then go on from step 3. `migrate` adds a column and changes no booking.

Where `migrate` fails, restore the backup: `pg_restore --clean --if-exists --dbname="<DATABASE_URL>" booking-1.4.dump`. It overwrites the database.

To go back, remove the container and start 1.4.2 in the same way. The new column does not disturb it. From versions before 1.4, upgrade to 1.4.2 first.

## Remove

`docker rm -f booking` removes the service. The database and `booking.env`, which holds its password, stay until you delete them.

## When it fails

| You see | Do |
|---|---|
| `password authentication failed` | check `DATABASE_URL`; a `@` or a `/` in the password has to be written as `%40` or `%2F` |
| `column "moved_from" does not exist` | `migrate` was left out: run the first command of step 3 |

Anything else: write to support@booking.example with the output of `docker logs booking`.
````
