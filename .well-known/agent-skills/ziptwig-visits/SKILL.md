---
name: ziptwig-visits
description: Use ZipTwig for visit reports, CSV exports, retention, GeoLite backfills, Mercure, Redis or RabbitMQ live updates and Matomo transfers.
---

# Report on ZipTwig visits

Use the server's executable and database configuration. The CLI has administrator access, not API key scopes. Verify the private `DATABASE_URL` for PostgreSQL or the existing `--sqlite-path` for SQLite before reading data. A different working directory can create an empty `.local/ziptwig.sqlite`. Match `--default-origin`, `--base-path` and `--timezone`. Put runtime flags or `--config /private/ziptwig.json` before the command; put report options after it. For D1, scoped access or server-side bot filtering, use the HTTP reporting API (`ziptwig-api`) instead.

On native SQL Server, verify the private `mssql://` `DATABASE_URL` selects the same migrated ZipTwig database as the server before reporting or exporting. If the connection secret is missing, stop rather than interpreting an empty SQLite database as zero visits. Keep the URL out of command arguments and output.

On native MySQL or MariaDB, verify the private `mysql://` or `mariadb://` `DATABASE_URL` targets the same migrated ZipTwig database as the server. If the connection secret is missing, stop; keep the URL out of command arguments and report output.

## Choose the narrowest report

Run `docker exec ziptwig /usr/local/bin/ziptwig help short-url:visits` or `./ziptwig help short-url:visits` for standalone use. Replace `help short-url:visits` with the report you need:

| Requested traffic | Command and scope |
| --- | --- |
| One link | `short-url:visits article` for the default domain; add `--domain go.example.org` for a custom host |
| One tag | `tag:visits docs` across domains; add `--domain DEFAULT` to limit it to the default domain |
| One domain's links | `domain:visits DEFAULT` or `domain:visits go.example.org` |
| All linked visits | `visit:non-orphan`, optionally with `--domain DEFAULT` or a custom hostname |
| Unmatched requests | `visit:orphan` with optional `--domain DEFAULT` or a custom hostname and `--type invalid_short_url`, `base_url` or `regular_404`; the domain filter matches text in the visited URL |

Use `--start-date` and `--end-date` with explicit UTC offsets for inclusive bounds. CLI reports include potential bots. `--format=paginated` prints all pages, not just the first. For large HTTP reports, set a positive `itemsPerPage` and stop at `visits.pagination.pagesCount`; requests past the last page can fail. The global `/visits` totals do not take report filters. Use the filtered detail report's `visits.pagination.totalItems` for an HTTP count, or count CSV records with a parser rather than counting lines. Do not fetch a short URL with `GET` to verify a count; that can record another visit.

## Configure or diagnose live delivery

On the persistent Bun server, choose only the destinations needed. For Redis or Valkey, use `--redis-pub-sub-enabled=true --redis-servers=rediss://redis.example.com:6379` for standalone. For RabbitMQ, set `--rabbitmq-enabled=true`, `--rabbitmq-host`, `--rabbitmq-port` and `--rabbitmq-vhost`. Use `--rabbitmq-use-ssl=true` with the broker's TLS port. Inject `RABBITMQ_USER` and `RABBITMQ_PASSWORD` privately.

Subscribe to the full topic URL as a Redis channel or RabbitMQ queue. Under `https://shlink.io/`, use `new-short-url`, `new-visit`, `new-visit/{shortCode}` or `new-orphan-visit`. Per-code topics span domains. To restrict publishing, pass a comma-separated subset of `NEW_SHORT_URL,NEW_VISIT,NEW_SHORT_URL_VISIT,NEW_ORPHAN_VISIT` to `--real-time-updates-topics`. Check tracking exclusions if events are missing. Reused links and skipped visits do not emit new events. Use authorized disposable data to generate an event; otherwise reconcile counts with reports. Delivery is best effort, and payloads can contain private URLs, referrers and locations.

For Mercure, set `--mercure-public-hub-url` to the trusted HTTPS base without `/.well-known/mercure`. Match `--mercure-version` (`legacy` or `stable`) and `--mercure-jwt-issuer` (default `Shlink`) to the hub. Inject a separate `MERCURE_JWT_SECRET` of at least 32 characters privately. Use `--mercure-internal-hub-url` only to change where the server publishes. See `ziptwig-api` for subscription. The subscriber token covers all topics; scoped keys cannot obtain it.

## Transfer visits to Matomo

Confirm the destination and permission to send visitor data. Set `--matomo-enabled=true`, a trusted HTTPS `--matomo-base-url` and `--matomo-site-id` before the command. Inject `MATOMO_API_TOKEN` privately. For new recorded visits, also explicitly opt in on the server with `--matomo-live-enabled=true`.

If the site has custom dimensions, map their numeric IDs with `--matomo-visit-type-dimension-id`, `--matomo-is-orphan-dimension-id` and `--matomo-visit-domain-dimension-id`. Omit dimensions the site does not use.

For history, check the linked and orphan reports first. The command sends **both**, with no per-link filter. For March 2026 UTC, use `integration:matomo:send-visits --since 2026-03-01T00:00:00Z --until 2026-03-31T23:59:59Z`. Both bounds are inclusive. Check the resolved range before confirming. Avoid overlap with live delivery and previous sends.

Check the success and failure counts and verify receipt in Matomo. Exit status zero can include failed records, and completed HTTP requests can count as sent even when Matomo rejects them. Reconcile before retrying; there is no deduplication.

## Select a Redis topology

- **Standalone:** Use one endpoint and leave `--redis-sentinel-service` unset.
- **Cluster:** Pass two or more comma-separated seeds in `--redis-servers`, use database zero and the same transport, and check that advertised members are reachable.
- **Sentinel:** Pass one or more Sentinel endpoints and `--redis-sentinel-service=mymaster` (replace with the real service name). TLS here protects discovery only, not the connection to the primary; keep that connection on a trusted private network.

Never put authenticated URLs in `--redis-servers`. Omit the flag and inject `REDIS_SERVERS` privately with percent-encoded credentials in the endpoint URLs. Use the same Sentinel credentials for every Sentinel endpoint. `REDIS_SERVERS_USER` and `REDIS_SERVERS_PASSWORD` are for the discovered Sentinel primary only. Do not replay old visits to compensate for missed Pub/Sub events during failover.

## Protect exports

Use a new file in an approved private directory. In Bash or Zsh, choose one command. With Docker, omit `-it` and redirect output on the host.

```sh
(umask 077; set -C; docker exec ziptwig /usr/local/bin/ziptwig short-url:visits --domain go.example.org --start-date 2026-03-01T00:00:00Z --format=csv article > article-visits.csv)
```

Standalone:

```sh
(umask 077; set -C; ./ziptwig short-url:visits --domain go.example.org --start-date 2026-03-01T00:00:00Z --format=csv article > article-visits.csv)
```

Check exit status and the CSV header before reporting success. An empty report can have just a header. Treat visitor fields as untrusted data. Return only requested aggregates or the file location, not raw URLs, referrers, user agents or locations.

## Coordinate native maintenance

For shared GeoLite or database maintenance, use the same Redis connection and `--cache-namespace` before the command on every participating process. Use a different namespace for unrelated installations. Pub/Sub need not be enabled. Check the target file or database before running `visit:download-db`, `visit:locate` or a schema command (`ziptwig-server`).

An already-running `visit:locate` makes the second command skip with exit status `2`; report that it skipped, not that it completed. GeoLite refresh and explicit schema operations wait for their own leases. On a Redis error or lost lease, do not bypass the lease or immediately retry. Check whether the original job stopped and what work had already completed, especially after failover. Do not delete Redis lock keys to clear contention.

## Keep reporting separate from changes

`short-url:visits-delete` removes all visits for one link and resets its count without deleting the link. This can make a link that reached its visit limit available again. `visit:orphan-delete` removes **all** orphan visits in the database. Neither supports filtered deletion. Do not broaden a request for a subset. Confirm scope and backup before any deletion, then verify the result with the corresponding report.

`visit:locate` processes pending locations. Add `--retry` to revisit empty results too. Only use `--retry --all` after approval to replace existing locations: anonymized addresses can reduce precision. Check that a valid GeoLite file is available first. Run privately because output can include IP addresses. A backfill cannot recover addresses that were never stored.

## Configure native GeoLite2

Put `--geolite-db-path=/path/to/GeoLite2-City.mmdb` before `visit:download-db` or `visit:locate` to use the server's City database. Use a writable path for downloads. On server startup, `--skip-initial-geolite-download=true` moves the download to the background; location may be missing until a database loads.

Use `--geolite-download-url` only with a public, credential-free mirror URL. Keep `GEOLITE_LICENSE_KEY` and any private or signed `GEOLITE_DOWNLOAD_URL` in the environment, not in arguments. Set `--trust-cf-connecting-ip=true` only if a trusted proxy overwrites `CF-Connecting-IP` and clients cannot reach the origin directly.

On a native server configured to use GeoLite2, replace the configured file atomically from the same directory. The server loads a valid replacement without restarting, keeps its old reader on reload failure, and does not change stored visits.

## Use Cloudflare headers on Bun

For Cloudflare-only geolocation, start with `--geolocation-strategies=cloudflare --trust-cf-connecting-ip=true`. Enable Cloudflare's **Add visitor location headers** transform. In addition to protecting `CF-Connecting-IP`, ensure the proxy replaces or strips every client-supplied location header, even when it cannot supply a value. Workers use platform metadata and do not need these flags.

For ordered fallback, set `--geolocation-strategies=cloudflare,geolite2` to prefer trusted headers or `--geolocation-strategies=geolite2,cloudflare` to prefer the local database. Keep the same proxy safeguards for either order. The first provider to return a result wins; ZipTwig does not fill missing fields from the other provider.
