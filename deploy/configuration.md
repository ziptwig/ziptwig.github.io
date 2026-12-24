# Configuration

Start with `API_KEY` and `DEFAULT_ORIGIN`. Choose [storage](https://ziptwig.github.io/deploy/) before starting the server.

- **Docker:** Set variables when you create the container. Use `-e API_KEY` to pass the exported secret by name, or `--env-file` with a protected file kept out of version control. Recreate the container to apply changes, keeping its volume or external database. With the [supplied Compose files](https://ziptwig.github.io/deploy/containers#docker-compose), use `.env.runtime` for optional settings; values explicitly set by the Compose service take precedence. The PostgreSQL override has its own password secret.
- **Standalone:** Prefer [runtime flags](https://ziptwig.github.io/cli/#native-runtime-flags) for non-secret settings. Export credentials through your secret manager or load a protected environment file through your service manager. The binary does not read `.env`. Restart it after a change.
- **Hosted:** Set runtime variables and secrets on the target deployment. The [Worker uploader](https://ziptwig.github.io/deploy/cloud#cloudflare-workers-and-d1) reads supported settings from its environment and replaces bindings on upload. Keep deployment tokens separate.

The HTTP image's entrypoint is the ZipTwig binary. With `docker run`, put Docker options before the image and ZipTwig flags after it. With `docker exec`, specify `/usr/local/bin/ziptwig` followed by any runtime flags, then the command and its options. Runtime flags override the environment for that process only. Use environment variables for settings shared by the server, health check, and maintenance commands; `docker exec` inherits the container environment, not the server's command-line flags.

Set `image` as shown in [Start ZipTwig](https://ziptwig.github.io/deploy/#run-the-standalone-server). List the runtime flags with:

**Docker**

```sh
docker run --rm "$image" --runtime-help
```

**Standalone**

```sh
./ziptwig --runtime-help
```

Use `true` or `false` for switches. Leave optional settings unset to use their defaults. An empty string can mean something different. Keep secrets out of arguments, source control, browser code and URLs served to users. Restrict access to the Docker daemon: users who can inspect the container can read its environment.

The compiled executable reads settings in this order: runtime flags, environment, an explicitly selected private JSON file, then defaults. Select the file with `--config` or `ZIPTWIG_CONFIG`. The executable does not search for it. The file must be a regular, non-symlink file with no group or other permissions. It must contain a valid `API_KEY`, `DEFAULT_ORIGIN`, and exactly one of an absolute `SQLITE_PATH` or a PostgreSQL `DATABASE_URL`, even if the environment overrides a value. The file accepts only the settings supported by the native installer; use flags or the environment for others. If you mount the file in Docker, make it readable by the container user. The image's `HOST`, `PORT` and `SQLITE_PATH` environment defaults take precedence over the file.

## Server and database

| Setting                                 | What to set                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `DEFAULT_ORIGIN`                        | Public HTTP(S) origin without a path, query or fragment. Set it explicitly for Docker: without it, the image falls back to `http://127.0.0.1:8080`, not the published host port. Standalone falls back to `http://127.0.0.1:8787`, using the configured `PORT` if it differs. Hosted runtimes require an explicit origin; the Worker uploader requires HTTPS.                                                                                                                                                                                                  |
| `BASE_PATH`                             | Empty by default. `/go` mounts **all** routes under `/go`, including `/go/rest/health`. Keep the prefix at the proxy. Use the environment variable in Docker so the built-in health check uses it too.                                                                                                                                                                                                                                                                                                                                                         |
| `HOST`, `PORT`                          | The HTTP image listens on `0.0.0.0:8080`. Publish it on host loopback, for example `-p 127.0.0.1:8787:8080`, or keep it on a private container network with the proxy. To change the host port, change `8787` in the mapping, not `PORT`. If you change the internal `PORT`, set it in the container environment for the health check and update the container port in the mapping. Standalone defaults to `127.0.0.1:8787`. The public origin does not change the listener.                                                                                   |
| `SQLITE_PATH`                           | The image defaults to `/var/lib/ziptwig/ziptwig.sqlite`. Mount persistent storage at `/var/lib/ziptwig` and keep any custom path on that storage. Standalone defaults to `.local/ziptwig.sqlite` relative to the working directory. An explicit `--sqlite-path` selects SQLite even if a network database URL is inherited.                                                                                                                                                                                                                                    |
| `DATABASE_URL`                          | Selects [PostgreSQL](https://ziptwig.github.io/deploy/#postgresql-migrations), [SQL Server](https://ziptwig.github.io/deploy/#sql-server-migrations) or [MySQL or MariaDB](https://ziptwig.github.io/deploy/#mysql-and-mariadb-migrations). Migrate first. Provide it through a private environment or protected environment file; there is no URL flag. The supplied Compose files set the database explicitly, so use your own container configuration for an external database. Vercel and Lambda require PostgreSQL. Workers use the `DB` binding instead. |
| `PG_POOL_SIZE`                          | Maximum PostgreSQL connections per instance: 8 with Docker or standalone, 2 on Lambda or Vercel.                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `--mssql-pool-size` (`MSSQL_POOL_SIZE`) | Maximum SQL Server connections per Docker or standalone server process, default 8.                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `--mysql-pool-size` (`MYSQL_POOL_SIZE`) | Maximum MySQL or MariaDB connections per Docker or standalone server process, default 8.                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `POSTGRES_PASSWORD_FILE`                | Replaces the password in a nonempty PostgreSQL `DATABASE_URL` with the password read from a file. With Docker, mount the file at a path readable by the container user and set this variable to that path. The supplied PostgreSQL Compose override sets it for you.                                                                                                                                                                                                                                                                                           |
| `TIMEZONE`                              | `UTC`. Use an IANA name such as `Europe/Warsaw` for local date parsing, report filters, and display. This does not change stored instants. Send an explicit offset when clocks change.                                                                                                                                                                                                                                                                                                                                                                         |

## Access and browser clients

| Setting                                        | What it controls                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `API_KEY`, `API_KEY_NAME`                      | Administrator secret (at least 32 printable ASCII characters without spaces) and optional author name. Generate a separate secret for each environment. Bun server deployments can start without `API_KEY` if the database already has an enabled, unexpired [managed key](https://ziptwig.github.io/guide/security#manage-keys-in-the-database) and `API_KEYS` is unset. The Worker uploader and supplied Compose files require `API_KEY`. |
| `API_KEYS`                                     | Optional JSON array of [named credentials and scopes](https://ziptwig.github.io/guide/security#use-scoped-api-keys). Requires `API_KEY`. Preserve author names when rotating environment keys.                                                                                                                                                                                                                                              |
| `CORS_ALLOW_ORIGIN`                            | Defaults to `*`. Prefer a comma-separated list of exact browser origins, with no paths.                                                                                                                                                                                                                                                                                                                                                     |
| `CORS_ALLOW_CREDENTIALS`                       | `false`. To allow credentials, list exact origins instead of using `*` or `<origin>`.                                                                                                                                                                                                                                                                                                                                                       |
| `CORS_MAX_AGE`                                 | Browser preflight cache lifetime in seconds. Default `3600`.                                                                                                                                                                                                                                                                                                                                                                                |
| `AUTO_RESOLVE_TITLES`, `TITLE_ALLOWED_ORIGINS` | Title fetching is off. To enable it, set the switch to `true` and [allow trusted destination origins](https://ziptwig.github.io/guide/security#separate-browser-and-outbound-origins).                                                                                                                                                                                                                                                      |
| `TITLE_ALLOW_LOOPBACK`                         | Unset by default. Local testing only: lets a Docker or standalone server fetch titles from its own loopback when the origin is also allowlisted. Not used by hosted runtimes or the management CLI.                                                                                                                                                                                                                                         |

## Short codes and redirects

| Setting                                                | Default and behavior                                                                                                                                                                                                                                                                                     |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `DEFAULT_SHORT_CODES_LENGTH`                           | `5`. A create request can override it with `shortCodeLength` (minimum 4).                                                                                                                                                                                                                                |
| `SHORT_URL_MODE`                                       | `strict`. In `loose` mode, ZipTwig converts uppercase ASCII letters in new custom short codes to lowercase.                                                                                                                                                                                              |
| `MULTI_SEGMENT_SLUGS_ENABLED`                          | `false`. By default, `docs/start` becomes `docs-start`. Enable this to retain the slash.                                                                                                                                                                                                                 |
| `SHORT_URL_TRAILING_SLASH`                             | `false`. Enable to accept a trailing slash when resolving a short code.                                                                                                                                                                                                                                  |
| `DELETE_SHORT_URL_THRESHOLD`                           | `15`. Blocks API deletion at 15 visits or more. The CLI asks for confirmation at the same threshold unless it was explicitly told to ignore it. An empty environment value turns protection off.                                                                                                         |
| `REDIRECT_STATUS_CODE`                                 | `302`. Also accepts `301`, `307` and `308`. A permanent redirect can remain cached after a destination changes.                                                                                                                                                                                          |
| `REDIRECT_EXTRA_PATH_MODE`                             | `default` requires an exact match for the short code. If there is no exact match, `append` adds the extra path to the destination and `ignore` discards it.                                                                                                                                              |
| `REDIRECT_CACHE_VISIBILITY`, `REDIRECT_CACHE_LIFETIME` | For `301` and `308`, the defaults are `private` and 30 seconds. Set `public` only for redirects that are safe to share between visitors. The lifetime must be a positive number of seconds. Cached redirects can bypass rules, counts and visit limits.                                                  |
| `DEFAULT_BASE_URL_REDIRECT`                            | Optional destination for requests to the site root.                                                                                                                                                                                                                                                      |
| `DEFAULT_INVALID_SHORT_URL_REDIRECT`                   | Optional destination for an invalid short link.                                                                                                                                                                                                                                                          |
| `DEFAULT_REGULAR_404_REDIRECT`                         | Optional destination for other missing pages.                                                                                                                                                                                                                                                            |
| `ROBOTS_USER_AGENTS`, `ROBOTS_ALLOW_ALL_SHORT_URLS`    | `*` and `false`. By default, `robots.txt` allows crawlers to follow links marked `crawlable`. Set a comma-separated list of user agents to target specific crawlers. Set `ROBOTS_ALLOW_ALL_SHORT_URLS=true` to allow crawling regardless of a link's `crawlable` flag. Neither setting restricts access. |

[Domain redirects](https://ziptwig.github.io/api/domains#operation-setDomainRedirects) override the corresponding default for that hostname. They do not configure DNS or TLS.

## Visit data and notifications

- **Counting:** `DISABLE_TRACKING` defaults to `false` and `TRACK_ORPHAN_VISITS` to `true`. `DISABLE_TRACK_PARAM` and `DISABLE_TRACKING_FROM` are optional exclusions. See [what counts as a visit](https://ziptwig.github.io/guide/analytics#control-what-you-collect).
- **Privacy:** `DISABLE_REFERRER_TRACKING`, `DISABLE_UA_TRACKING` and `DISABLE_IP_TRACKING` default to `false`. They affect new records, not existing history. URLs can still contain personal data.
- **Visit addresses:** With IP tracking enabled, `ANONYMIZE_REMOTE_ADDR=true` masks the last IPv4 octet except for `127.0.0.1` and drops native IPv6 addresses. Set it to `false` only if you intend to retain full IP addresses. `visit:locate` prints stored addresses while updating locations. Protect console logs and database backups.
- **Location:** In Docker, mount the directory containing the City MMDB and set `GEOLITE_DB_PATH` to its path inside the container. For standalone, start the server with `--geolite-db-path=/path/to/GeoLite2-City.mmdb`. Replace the file atomically in the same directory. The server checks for changes every second and keeps its previous reader if the new file cannot be loaded. Workers use Cloudflare metadata. Use `--trust-cf-connecting-ip=true` only when a [trusted proxy](https://ziptwig.github.io/guide/security#put-the-server-behind-a-reverse-proxy) overwrites the header and clients cannot bypass the proxy.
- **Strategy order on Docker or standalone:** Use `--geolocation-strategies=cloudflare,geolite2` to try trusted headers first, or reverse the order to prefer the local database. ZipTwig uses the first provider that returns a location and never combines fields from different sources. The default is `geolite2`, which needs a configured file, mirror or license. An error opening the MMDB at startup can stop the server if trusted Cloudflare headers are not configured as an alternative. In Compose, use the same comma-separated list in `GEOLOCATION_STRATEGIES`.
- **Cloudflare on Docker or standalone:** Use `--geolocation-strategies=cloudflare` for visitor location headers alone. Any list containing `cloudflare` requires `--trust-cf-connecting-ip=true` (`TRUST_CF_CONNECTING_IP=true` in Compose) to use those headers. Enable it only behind a [trusted Cloudflare proxy](https://ziptwig.github.io/guide/security#put-the-server-behind-a-reverse-proxy). A missing or malformed `CF-IPCountry` makes Cloudflare location unavailable. `XX` and `T1` leave the country blank but retain other fields.
- **Mercure:** Use `--mercure-public-hub-url` and a separate `MERCURE_JWT_SECRET` of at least 32 characters. `--mercure-internal-hub-url` is optional. `--mercure-version` defaults to `legacy`, and `--mercure-jwt-issuer` to `Shlink`. By default, `--real-time-updates-topics` includes [all four event types](https://ziptwig.github.io/guide/analytics#subscribe-to-live-updates-with-mercure); pass a comma-separated list to publish only selected types.

## Live brokers

Redis and RabbitMQ delivery are available on Docker and standalone servers, not on Workers. In Compose, use the matching uppercase, underscore-separated names in `.env.runtime`. Keep credentials out of version control and command-line arguments.

The Docker startup examples below use the same `image`, exported `API_KEY` and `DEFAULT_ORIGIN`, and SQLite volume as [Start ZipTwig](https://ziptwig.github.io/deploy/#run-the-standalone-server). Use them as alternatives when creating the container, not as additional servers alongside an existing `ziptwig` container.

**Docker**

```sh
docker run -d --name ziptwig -p 127.0.0.1:8787:8080 \
  -e API_KEY -e DEFAULT_ORIGIN -v ziptwig-data:/var/lib/ziptwig \
  "$image" --redis-pub-sub-enabled=true --redis-servers=rediss://redis.example.com:6379
```

**Standalone**

```sh
./ziptwig --redis-pub-sub-enabled=true --redis-servers=rediss://redis.example.com:6379
```

- **Redis or Valkey:** Use `--redis-pub-sub-enabled=true` and select a topology below.
- **RabbitMQ:** Use `--rabbitmq-enabled=true --rabbitmq-host=rabbit.example.com --rabbitmq-use-ssl=true --rabbitmq-port=5671` for a TLS listener on port 5671\. The default port is 5672 and `--rabbitmq-vhost` defaults to `/`. Inject `RABBITMQ_USER` and `RABBITMQ_PASSWORD` privately. Grant configure, write and read access for the [event topics](https://ziptwig.github.io/guide/analytics#publish-to-redis-or-rabbitmq).

### Redis connection

These settings apply to both Pub/Sub and the optional shared query cache.

| Redis topology | Runtime settings                                                                                                                                                                                                                                                                                                                                    |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Single server  | `--redis-servers=redis://redis.example.com:6379`. Use `?database=2` (or `/2`) in `REDIS_SERVERS` to select a database. Unix sockets use `unix:///path/to/redis.sock`; with Docker, mount the socket where ZipTwig can access it.                                                                                                                    |
| Cluster        | `--redis-servers=redis://seed-a.example.com:6379,redis://seed-b.example.com:6379`. Supply at least two seed endpoints using the same transport and database zero. The server must be able to reach the member addresses Redis advertises. Nodes discovered from the slot map use the first seed's credentials.                                      |
| Sentinel       | `--redis-servers=redis://sentinel-a.example.com:26379,redis://sentinel-b.example.com:26379 --redis-sentinel-service=mymaster`. One Sentinel endpoint also works. Use the same transport and credentials for every Sentinel endpoint. Set `REDIS_SERVERS_USER` and `REDIS_SERVERS_PASSWORD` privately for the discovered primary, not the Sentinels. |

`--redis-servers` accepts only credential-free URLs without query strings. To authenticate to a single Redis server, Cluster seed or Sentinel, omit that flag and inject `REDIS_SERVERS` privately with credentials in each URL (percent-encode reserved characters). Prefer `rediss://` (also `tls://`) over `redis://` (also `tcp://`) for network connections. In Sentinel mode, TLS protects discovery only; as in Shlink 5.2.1, the connection to the primary is unencrypted, so keep it on a trusted private network. The Sentinel account must allow discovery and subscribe to `+switch-master` to follow promotions. Do not enable ioredis debug logging in environments with secrets.

Redis uses classic Pub/Sub with the original [Shlink event channels](https://ziptwig.github.io/guide/analytics#publish-to-redis-or-rabbitmq). `CACHE_NAMESPACE` does not prefix those channels. Notifications can be missed during downtime or failover; ZipTwig does not queue them for later delivery.

## Shared query cache

On Docker or standalone servers with SQLite or PostgreSQL, start ZipTwig with `--redis-cache-enabled=true` and a [Redis connection](https://ziptwig.github.io/deploy/configuration#redis-connection). The cache is off by default and independent of `--redis-pub-sub-enabled`. Workers and hosted mode do not use it.

**Docker**

```sh
docker run -d --name ziptwig -p 127.0.0.1:8787:8080 \
  -e API_KEY -e DEFAULT_ORIGIN -v ziptwig-data:/var/lib/ziptwig \
  "$image" --redis-cache-enabled=true --redis-servers=rediss://redis.example.com:6379 \
  --cache-namespace=shortlinks
```

**Standalone**

```sh
./ziptwig --redis-cache-enabled=true --redis-servers=rediss://redis.example.com:6379 \
  --cache-namespace=shortlinks
```

Apply the pending schema migrations when upgrading an existing deployment. SQLite does this when the database opens; [migrate PostgreSQL](https://ziptwig.github.io/deploy/#postgresql-migrations) before starting the upgraded server.

- Set `--cache-namespace` to the same value on replicas that share a SQL database. Use a distinct value for each deployment sharing one Redis instance. The default is `Shlink`; use 1–64 letters, digits, underscores, dots or hyphens.
- The cache stores only pages of short codes already public in `robots.txt`. SQL remains authoritative; changes to which codes are crawlable take effect without waiting for cached pages to expire. Redirect destinations, permissions, visits and other query results are not cached. With `--robots-allow-all-short-urls=true`, ZipTwig does not need to look up individual codes.
- Limit the Redis account to `GET` and `SET` on `~ziptwig:query:v1:<namespace>:*`, plus any connection, health and discovery commands your selected topology requires. Pub/Sub requires its own channel permissions if enabled. Use a trusted Redis service.
- Slow or unavailable Redis does not stop `robots.txt` from being served from SQL. To disable the cache, recreate the container or restart the standalone server with `--redis-cache-enabled=false`. Entries expire within 60 seconds; do not flush a shared Redis database.

## Maintenance commands

These settings apply to the [CLI](https://ziptwig.github.io/cli/) and server in Docker or standalone, not Worker/D1 bindings.

Put GeoLite flags before the command name. In Docker, use the running container for maintenance so it can access the same environment and mounts. With Compose, use the corresponding environment variables.

| Setting                                                                                                     | What to set                                                                                                                                                                                                                                                                                                                                            |
| ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `--geolite-db-path` (`GEOLITE_DB_PATH`)                                                                     | City MMDB used by the server, `visit:download-db` and `visit:locate`. In Docker, set a path on a writable mounted volume when downloading, such as `/var/lib/ziptwig/GeoLite2-City.mmdb` on the SQLite volume. For standalone, downloads default to `.local/GeoLite2-City.mmdb`. For local lookups without download settings, set the path explicitly. |
| `GEOLITE_LICENSE_KEY`                                                                                       | Keep the MaxMind license key in the private environment, never in arguments. When using GeoLite2 with a license key or mirror, the server downloads a missing database or refreshes one at least 30 days old at startup. A failed transfer leaves the previous file in place. Disabling tracking or IP tracking disables downloads.                    |
| `--geolite-download-url` (`GEOLITE_DOWNLOAD_URL`)                                                           | Use a trusted mirror serving a tar archive with one `GeoLite2-City.mmdb`. Pass only a public, credential-free URL as a flag. Keep private or signed mirror URLs in the environment. ZipTwig never sends the MaxMind license to the mirror.                                                                                                             |
| `--skip-initial-geolite-download=true` (`SKIP_INITIAL_GEOLITE_DOWNLOAD=true`)                               | Start the server without waiting for the download. If no database is ready, visits may lack a location and geographic rules may not match until one loads.                                                                                                                                                                                             |
| `--matomo-enabled`                                                                                          | Set to `true` to enable `integration:matomo:send-visits`. This alone does not export future visits.                                                                                                                                                                                                                                                    |
| `--matomo-live-enabled`                                                                                     | Set both Matomo switches to `true` on the Docker or standalone server to forward new recorded visits, including tracked orphans. Unlike Shlink, ZipTwig uses the address after applying tracking and anonymization settings. Set `--matomo-live-enabled=false` to stop live exports without disabling history transfer.                                |
| `--matomo-base-url`, `--matomo-site-id`, `MATOMO_API_TOKEN`                                                 | Matomo endpoint (use HTTPS), target site ID and secret API token. Inject the token privately. The transfer can contain URLs, referrers, user agents, stored addresses and location data.                                                                                                                                                               |
| `--matomo-visit-type-dimension-id`, `--matomo-is-orphan-dimension-id`, `--matomo-visit-domain-dimension-id` | Optional Matomo dimension IDs. Create the corresponding dimensions in Matomo first.                                                                                                                                                                                                                                                                    |

To enable live delivery, inject `MATOMO_API_TOKEN` through the private environment before starting the server:

**Docker**

```sh
docker run -d --name ziptwig -p 127.0.0.1:8787:8080 \
  -e API_KEY -e DEFAULT_ORIGIN -e MATOMO_API_TOKEN -v ziptwig-data:/var/lib/ziptwig \
  "$image" --matomo-enabled=true --matomo-live-enabled=true \
  --matomo-base-url=https://analytics.example.com/ --matomo-site-id=7
```

**Standalone**

```sh
./ziptwig --matomo-enabled=true --matomo-live-enabled=true \
  --matomo-base-url=https://analytics.example.com/ --matomo-site-id=7
```

`env-var:read` reads the pinned Shlink environment namespace and may report Shlink defaults rather than the live ZipTwig settings above. Do not copy a Shlink `.env` verbatim. ZipTwig does not implement a general `_FILE` override for server settings. The Docker and standalone server read `POSTGRES_PASSWORD_FILE` for PostgreSQL, and the Matomo CLI's compatible environment reader accepts `_FILE` for its settings.

The optional [Shlink data transfer](https://ziptwig.github.io/guide/migration) uses `short-url:import shlink --extended`, not runtime environment settings.

### Redis maintenance locks

Use the same [Redis connection](https://ziptwig.github.io/deploy/configuration#redis-connection) and `--cache-namespace` on every Docker or standalone server and CLI process that shares a database or GeoLite file. Use a distinct namespace per independent installation on that Redis service. The default is `Shlink`. ZipTwig prefixes its lock keys with `ziptwig:lock:`; they do not coordinate with Shlink processes. Pub/Sub can remain off.

For example, to refresh an SQLite deployment's shared GeoLite file over a credential-free Redis connection, give the maintenance command the same Redis and GeoLite settings as the server. Inject the license key or mirror settings privately before creating the container or running the standalone command.

**Docker**

```sh
docker exec ziptwig /usr/local/bin/ziptwig \
  --redis-servers=rediss://redis.example.com:6379 --cache-namespace=shortlinks \
  --geolite-db-path=/var/lib/ziptwig/GeoLite2-City.mmdb visit:download-db
```

**Standalone**

```sh
./ziptwig --redis-servers=rediss://redis.example.com:6379 --cache-namespace=shortlinks \
  --sqlite-path=/srv/ziptwig/links.sqlite --geolite-db-path=/srv/ziptwig/GeoLite2-City.mmdb \
  visit:download-db
```

- If another `visit:locate` is already running in the same namespace, the new command skips and exits with status `2`.
- Server startup, the installer, `visit:download-db` and the refresh step in `visit:locate` wait for the same lease and recheck the file after acquiring it. This avoids downloading the same archive twice when processes share the target file.
- Installer initialization and explicit `db:create`, `db:migrate`, `migrate:mssql`, `migrate:mysql` and `migrate:pg` calls wait for a separate schema lease if those commands share the Redis settings. MySQL and MariaDB still commit DDL as it runs; a lease does not make these migrations transactional.

Blocking commands retry contention for up to three minutes. The owner renews its 30-second lease while working. If ZipTwig cannot confirm the lease, the command fails rather than starting or proceeding to the next protected step. It cannot undo completed changes or interrupt a database operation already in progress.

Use a Redis ACL that permits `SET`, `EVAL`, `GET`, `PEXPIRE` and `DEL` on the lock keys, in addition to the commands needed by your connection topology. Do not evict lock keys. A Redis restart or failover to a replica can lose a live lease. Before restarting maintenance after a failover, check that the original job has stopped.

Without a Redis connection (`--redis-servers` or private `REDIS_SERVERS`), those commands run without cross-process coordination through Redis. Normal HTTP requests and Worker/D1 do not use these leases.

## Deployment tooling

`CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` authenticate the [D1 and Worker uploader](https://ziptwig.github.io/deploy/cloud#cloudflare-workers-and-d1); the token is not an application key. `D1_DATABASE_ID` selects the migrated database and `WORKER_NAME` selects the Worker to replace (`ziptwig` by default). For the supplied Compose stack, `ZIPTWIG_IMAGE` selects the image and `POSTGRES_PASSWORD` supplies the PostgreSQL override's secret. These settings are not application switches.

[Source](https://ziptwig.github.io/deploy/configuration)
