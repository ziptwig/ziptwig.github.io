# Visit reports and live updates

These examples use the local `article` link tagged `docs` and the environment from [Getting started](https://ziptwig.github.io/guide/getting-started). Requests to the reporting API do not create visits.

## Read totals and visit details

```sh
api="$DEFAULT_ORIGIN/rest/v3"
printf 'X-Api-Key: %s\n' "$API_KEY" | curl -H @- "$api/visits"
```

The response gives `visits.nonOrphanVisits` and `visits.orphanVisits`, each with `total`, `nonBots` and `bots`. Orphan visits are requests not attributed to a link, such as a request to the site root or an invalid short URL. Author and domain restrictions limit linked totals to visible links. Only the `noOrphanVisits` restriction hides orphan traffic. To count visits within a date range, use a detail report's filtered `totalItems`, not `/visits`.

To see the 20 most recently recorded visits to `article`:

```sh
printf 'X-Api-Key: %s\n' "$API_KEY" | \
  curl -H @- "$api/short-urls/article/visits?itemsPerPage=20"
```

Detail reports return `visits.data` in reverse order of recording or import, not sorted by the visit's `date`. Pagination is in `visits.pagination`; `totalItems` counts visits after filtering. Set a positive `itemsPerPage` so the API does not return all matches, and request successive `page` values from `1` through `pagesCount`. A page beyond that range can return `500` instead of an empty page. Each row has `date`, `visitedUrl`, `redirectUrl`, `referer`, `userAgent`, `visitLocation`, and `potentialBot`. Orphan rows also have `type`.

To see visits to links tagged `docs` across domains, excluding potential bots:

```sh
printf 'X-Api-Key: %s\n' "$API_KEY" | \
  curl -H @- "$api/tags/docs/visits?excludeBots=true&itemsPerPage=20"
```

Use `excludeBots=true` to filter out potential bots. To include them, leave the parameter out: even `excludeBots=false` excludes them. Bot detection is approximate. Use `startDate` and `endDate` for inclusive bounds. URL-encode ISO 8601 timestamps that include an offset, including the `+` in a positive offset.

| To inspect                        | `GET` path (after `/rest/v3`) | Notes                                                                                                                                                       |
| --------------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tag totals                        | `/tags/stats`                 | `tags.data` contains `tag`, `shortUrlsCount`, and `visitsSummary`.                                                                                          |
| Traffic linked to any short URL   | `/visits/non-orphan`          | Combine with `domain=DEFAULT` for the default domain only.                                                                                                  |
| One domain                        | `/domains/DEFAULT/visits`     | Use the custom hostname in place of `DEFAULT` where applicable.                                                                                             |
| Requests not attributed to a link | `/visits/orphan`              | Filter with `type=base_url`, `type=regular_404`, or `type=invalid_short_url`. A `domain` filter matches text in the visited URL, not a short link's domain. |

See the [API reference](https://ziptwig.github.io/api/) for paths and more query options.

### Export or delete visit history

To export the `article` visits from SQLite, PostgreSQL, SQL Server, MySQL or MariaDB without following the short URL, run the [CLI](https://ziptwig.github.io/cli/#choose-the-database-first) against the server’s database. Set `REPORT_DIR` to the absolute path of a private directory on the host and use a new output file. In Docker, the host shell writes the CSV; don’t allocate a terminal with `-t`. For standalone SQLite, keep the server’s working directory unless you set an absolute database path.

**Docker**

```sh
umask 077
docker exec ziptwig /usr/local/bin/ziptwig short-url:visits --format=csv article > "$REPORT_DIR/article-visits.csv"
```

**Standalone**

```sh
umask 077
./ziptwig short-url:visits --format=csv article > "$REPORT_DIR/article-visits.csv"
```

Use `--start-date` and `--end-date` to limit the export. CLI exports include potential bots. Use a filtered HTTP report if you need to exclude them.

The [visit API](https://ziptwig.github.io/api/visits) can delete all visits of a specific link or all orphan visits. Report filters do not narrow either deletion. Deleting a link's visits leaves the link in place and resets its recorded count, which can make a link that reached `maxVisits` available again. The CLI equivalents are [short-url:visits-delete](https://ziptwig.github.io/cli/short-url#command-short-url-visits-delete) and [visit:orphan-delete](https://ziptwig.github.io/cli/visit#command-visit-orphan-delete). Review the target and backup before deleting. Protect exported records as you would the original data.

## Control what you collect

A public `GET` can record a visit without the visitor following the redirect. `HEAD` does not count. To record a pixel visit without issuing a redirect, request `<shortUrl>/track`. On the local instance this adds one visit with `redirectUrl: null` if tracking is enabled:

```sh
curl -D - -o /dev/null "$DEFAULT_ORIGIN/article/track"
```

`-D -` shows the headers and `-o /dev/null` discards the GIF instead of printing binary data. Look for `Content-Type: image/gif`. ZipTwig can return the same image even if no link matches the short code. Check the visit report to confirm that ZipTwig recorded the visit.

| Runtime setting                                                                          | Effect on new visits                                                                                                                                                                                                                     |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `DISABLE_TRACKING=true`                                                                  | Stops all visit recording.                                                                                                                                                                                                               |
| `TRACK_ORPHAN_VISITS=false`                                                              | Stops recording requests not attributed to a link.                                                                                                                                                                                       |
| `DISABLE_TRACK_PARAM=no_track`                                                           | Lets visitors opt out by including the parameter, for example `?no_track=1`. Its value does not matter.                                                                                                                                  |
| `DISABLE_TRACKING_FROM`                                                                  | Skips tracking for a comma-separated list of addresses, CIDRs, or IPv4 wildcards, for example `192.0.2.7,198.51.*.4,2001:db8::/64`. Matching visitors can still follow links.                                                            |
| `DISABLE_REFERRER_TRACKING=true`, `DISABLE_UA_TRACKING=true`, `DISABLE_IP_TRACKING=true` | Keep counting visits. The first two store empty strings; the last stores neither an address nor a location. ZipTwig can still classify bots from the user agent and use the incoming address for redirect rules and tracking exclusions. |

Skipped requests do not create visit notifications or count toward `maxVisits`. These settings do not erase existing records. Treat both URLs and their query strings as sensitive even if you suppress location, referrers, and user agents. Restrict report access, set a retention policy, and review proxy and hub logs separately.

### Refresh location data or send a Matomo report

[visit:download-db](https://ziptwig.github.io/cli/visit#command-visit-download-db) downloads a missing GeoLite2 City file or refreshes one at least 30 days old. For downloads, provide a MaxMind license key through the private environment or configure a [trusted mirror](https://ziptwig.github.io/deploy/configuration#maintenance-commands). Configure the server to use the same path as the CLI. For the Docker example, set `GEOLITE_DB_PATH=/var/lib/ziptwig/GeoLite2-City.mmdb` when creating the container so the file is in the persistent volume. For standalone, run from the server’s working directory and use the path shown or substitute the server’s configured path.

**Docker**

```sh
docker exec ziptwig /usr/local/bin/ziptwig visit:download-db
docker exec ziptwig /usr/local/bin/ziptwig visit:locate
```

**Standalone**

```sh
./ziptwig --geolite-db-path=.local/GeoLite2-City.mmdb visit:download-db
./ziptwig --geolite-db-path=.local/GeoLite2-City.mmdb visit:locate
```

The server picks up replacements without a restart, but existing visit records do not change automatically. [visit:locate](https://ziptwig.github.io/cli/visit#command-visit-locate) uses addresses already stored in the database; it cannot recover addresses that were never saved. Treat its output as sensitive because it can print those addresses. Use `--retry` to revisit empty locations and `--retry --all` to recalculate existing locations after confirmation. For confirmation prompts in Docker, use `docker exec -it`. Recalculation can reduce precision if the stored address is anonymized. These commands do not update Cloudflare’s location metadata.

[integration:matomo:send-visits](https://ziptwig.github.io/cli/integration#command-integration-matomo-send-visits) sends both linked and orphan visits within an inclusive date range. It has no per-link filter. Before running it, set `MATOMO_BASE_URL` to the HTTPS endpoint, `MATOMO_SITE_ID` to your target site and `MATOMO_API_TOKEN` through the private environment. Supply them to the container when creating it or export them before running the standalone CLI. Replace the example dates with the range you want to send and review the prompt before confirming.

**Docker**

```sh
docker exec -it ziptwig /usr/local/bin/ziptwig --matomo-enabled=true integration:matomo:send-visits \
  --since 2026-01-01T00:00:00Z --until 2026-01-31T23:59:59Z
```

**Standalone**

```sh
./ziptwig --matomo-enabled=true integration:matomo:send-visits \
  --since 2026-01-01T00:00:00Z --until 2026-01-31T23:59:59Z
```

Check receipt in Matomo: ZipTwig counts a completed request as sent even if Matomo returns an error status. Avoid overlapping date ranges and visits already forwarded live; the command does not check whether a visit has already been sent. To forward new visits, opt in separately with [both Matomo switches](https://ziptwig.github.io/deploy/configuration#maintenance-commands).

## Publish to Redis or RabbitMQ

A persistent Bun server can publish [Shlink updates](https://getshlink.org/documentation/advanced/real-time-updates/) to Redis or RabbitMQ alongside Mercure. [Configure each destination](https://ziptwig.github.io/deploy/configuration#live-brokers) separately. All use the same JSON and `--real-time-updates-topics` filter (`REAL_TIME_UPDATES_TOPICS` in the environment).

Subscribe to the Redis channel or consume the durable RabbitMQ queue named after the full topic URL:

- `https://shlink.io/new-short-url`: a new link, not an existing link returned again.
- `https://shlink.io/new-visit` and `https://shlink.io/new-visit/{shortCode}`: a recorded link visit.
- `https://shlink.io/new-orphan-visit`: a recorded orphan visit.

Restrict broker access. Events can include destinations, visited URLs, referrers and location data across all domains. RabbitMQ creates a durable direct exchange and queue per topic, including each visited code when per-link updates are enabled. Plan queue retention accordingly. Delivery is best effort, not a transaction with the database.

## Subscribe to live updates with Mercure

Set the [Mercure public hub URL](https://ziptwig.github.io/deploy/configuration#visit-data-and-notifications) to its HTTPS base **without** `/.well-known/mercure`. Set a separate `MERCURE_JWT_SECRET` of at least 32 characters and configure the hub to trust it. Match `MERCURE_VERSION` (`legacy` or `stable`) and `MERCURE_JWT_ISSUER` (default `Shlink`) to the hub. An optional internal hub URL changes where ZipTwig publishes, not where clients subscribe.

Use an unrestricted key on a trusted instance. `GET /rest/v3/mercure-info` returns `mercureHubUrl`, `token`, `version` and `jwtExpiration`. Send the token to the hub in an `Authorization` header, never in the URL. Refresh it before `jwtExpiration`.

**Subscribe from a terminal with Bun**

This Bun example opens a private event stream for the `article` short code without printing the token or passing it on the command line. Set `DEFAULT_ORIGIN` and `API_KEY` for the deployment first. If you mounted ZipTwig under a prefix, add it before `/rest/v3/mercure-info` in the script.

```sh
bun --no-env-file -e '
  const { DEFAULT_ORIGIN, API_KEY } = process.env
  const info = await fetch(`${DEFAULT_ORIGIN}/rest/v3/mercure-info`, {
    headers: { "X-Api-Key": API_KEY },
    redirect: "error"
  })
  if (!info.ok) throw Error(`Subscription credentials: HTTP ${info.status}`)

  const { mercureHubUrl, token, version } = await info.json()
  const hub = new URL(mercureHubUrl)
  const selector = version === "stable" ? "match" : "topic"
  hub.searchParams.set(selector, "https://shlink.io/new-visit/article")
  const events = await fetch(hub, {
    headers: { Authorization: `Bearer ${token}`, Accept: "text/event-stream" },
    redirect: "error"
  })
  if (!events.ok) throw Error(`Hub: HTTP ${events.status}`)
  for await (const chunk of events.body) process.stdout.write(chunk)
'
```

Make a tracked `GET` to the short URL in another terminal. The event data contains `visit` and `shortUrl`. Press Ctrl+C to stop the stream.

ZipTwig marks events private, but the subscriber credential grants access to all topics. The topic for a link includes only its short code, not its domain or owner. When a hub is configured, the information endpoint returns `403` for scoped keys. `REAL_TIME_UPDATES_TOPICS` can limit what ZipTwig publishes (`NEW_SHORT_URL`, `NEW_VISIT`, `NEW_SHORT_URL_VISIT`, `NEW_ORPHAN_VISIT`) but does not narrow the credential. Without a hub, the information endpoint returns `501`. Delivery is best effort; use visit reports to reconcile counts. See [Secure a deployment](https://ziptwig.github.io/guide/security) for guidance on credentials and proxy trust.

[Source](https://ziptwig.github.io/guide/analytics)
