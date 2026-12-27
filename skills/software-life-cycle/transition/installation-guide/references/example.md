# Typical installation guide

Follow the form of the example below, and replace the content with that of the product at hand.

````markdown
# Installing the Booking API 1.5.0

On your own Linux server, new or from 1.4.

## You need

- Docker 28 or later, `curl` and `cosign`
- PostgreSQL 15 or later with an empty database `booking` and a user who owns it, its password from `openssl rand -hex 24`; containers have to reach it by its server's name
- to upgrade, `sudo` on that server
- a web server for your address, with HTTPS

## Install

Replace what stands in `<…>`.

1. Save our key from `https://booking.example/booking.pub`.
2. Get the image, and check that it is from us. If `cosign` reports an error, stop and call 555-0140.

   ```sh
   docker pull registry.example.com/booking-api:1.5.0
   cosign verify --key booking.pub registry.example.com/booking-api:1.5.0
   ```

3. Run `umask 077`, so that only you can read it, and write `booking.env`:

   ```sh
   DATABASE_URL=postgres://<user>:<password>@<database server>/booking
   PUBLIC_URL=https://<address your guests use>
   ```

4. Prepare the database. If this breaks off, run it again:

   ```sh
   docker run --rm --env-file booking.env registry.example.com/booking-api:1.5.0 migrate
   ```

5. Start the service. Only the server can reach it yet:

   ```sh
   docker run -d --name booking --restart unless-stopped --env-file booking.env -p 127.0.0.1:8080:8080 registry.example.com/booking-api:1.5.0
   ```

6. `curl http://127.0.0.1:8080/health` answers `{"status":"ok","version":"1.5.0"}`.
7. Have your web server pass your address on to port 8080. Never open that port: the service trusts every caller.

## Upgrade from 1.4

Older versions go to 1.4.2 first. From step 2 to the end, about ten minutes, nobody can book.

1. Do steps 1 and 2 above.
2. `docker stop booking`
3. On the database server, save the bookings. Go on only if no error comes:

   ```sh
   umask 077
   (cd / && sudo -u postgres pg_dump --format=custom booking) > "booking-$(date +%F-%H%M%S).dump"
   ```

4. Keep the old container: `docker rename booking booking-1.4`
5. Do steps 4 to 6 above with your `booking.env`. No booking changes.

**Way back**, as long as you keep `booking-1.4`: 1.4 works with the changed database, and bookings made since stay. Before step 4, only `docker start booking`; after it:

```sh
docker rm -f booking
docker rename booking-1.4 booking
docker start booking
```

If the database is damaged, call us before you restore the saved file.

## Later

`docker stop booking` and `docker start booking`; it starts with the server too, unless stopped before. `docker rm -f booking` removes it, but not the database and `booking.env`.

## When it fails

| You see | Do |
|---|---|
| `password authentication failed` | correct user or password in `booking.env` |
| the name `booking` is in use | if `docker ps -a` shows it with 1.5.0, `docker rm -f booking` and step 5 again; with 1.4, first step 4 of the upgrade |

Anything else: support@booking.example, with the output of `docker logs booking`, without guests' names.
````
