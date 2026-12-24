# Troubleshooting

Start with the [local setup](https://ziptwig.github.io/guide/getting-started). The commands below assume the default port, no mount path and the `article` link. For a deployment under `/go`, include `/go` before both `/rest` and `/article`.

## The server fails to start

```sh
curl -i http://127.0.0.1:8787/rest/health
```

- **Connection refused:** For Docker, check `docker logs ziptwig` and confirm the published port. In the local setup, Docker maps host port `8787` to container port `8080`. If the host port is in use, recreate the container with a free host port and matching `DEFAULT_ORIGIN`, keeping the data volume. For standalone, check the startup output and `HOST` and `PORT`. The binary reads exported variables, not `.env`. If port `8787` is in use, set `PORT` to a free port, update `DEFAULT_ORIGIN` to match and restart.
- **404 or an HTML page:** Check `BASE_PATH` and the proxy route. Use `/rest/health` for the readiness check; the versioned `/rest/v1/health`, `/rest/v2/health`, and `/rest/v3/health` aliases also work. Requesting `/` does not open a dashboard.
- **503:** Check that the database is reachable and the default domain is ready. Verify the SQLite directory is writable, the [PostgreSQL](https://ziptwig.github.io/deploy/#postgresql-migrations), [SQL Server](https://ziptwig.github.io/deploy/#sql-server-migrations) or [MySQL and MariaDB](https://ziptwig.github.io/deploy/#mysql-and-mariadb-migrations) migration ran against the intended database, or the [Worker binding](https://ziptwig.github.io/deploy/cloud#cloudflare-workers-and-d1) points to the migrated D1 database.

## The API rejects my request

Use `curl -i` to see the HTTP status and problem body together. Check `type` and `detail`. Don’t include keys or visitor data in a support request.

| Symptom                                             | Next step                                                                                                                                                                                                                                                                                                  |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `curl: option --json: is unknown`                   | Use curl 7.82 or later. On older versions, replace `--json` with `-H 'Content-Type: application/json' -d` before the same JSON body.                                                                                                                                                                       |
| `400` with `non-unique-slug`                        | Another link on this domain already uses the short code you requested. Retry with a different `customSlug`, or omit that field to let ZipTwig generate a short code.                                                                                                                                       |
| `400` with `invalid-data`                           | Check `invalidElements` when present. For creation, include `longUrl` and send a JSON object, not a quoted JSON string.                                                                                                                                                                                    |
| `401`                                               | Send `X-Api-Key` for management requests. The single-step `/rest/v3/short-urls/shorten` endpoint instead requires `apiKey` in the query string; prefer `POST /rest/v3/short-urls` to keep secrets out of URLs. Check that the key matches the running server's configuration and is enabled and unexpired. |
| `403`, or `404` for a link an administrator can see | Check [key scopes](https://ziptwig.github.io/guide/security#use-scoped-api-keys). An out-of-scope link can look like a missing link. On an individual request for a custom-domain link, pass `?domain=go.example.org` with its actual domain.                                                              |
| `422` when deleting a link                          | The link's recorded visit count has reached `DELETE_SHORT_URL_THRESHOLD` (15 by default). Confirm the target and check your backup before changing the threshold.                                                                                                                                          |
| `501` on `/rest/v3/mercure-info`                    | No Mercure hub is configured. This does not mean visit reports are disabled. [Read reports](https://ziptwig.github.io/guide/analytics#read-totals-and-visit-details) or [configure a hub](https://ziptwig.github.io/guide/analytics#subscribe-to-live-updates-with-mercure).                               |

## The browser client fails but curl works

Use the server origin plus its mount path in the client, without `/rest/v3`. Check the browser’s network panel for a failed preflight. Allow the **client’s** origin, including its scheme and non-default port, in [CORS settings](https://ziptwig.github.io/guide/security#separate-browser-and-outbound-origins). A successful `OPTIONS` status alone doesn’t grant access. Use HTTPS for both the client and the deployed API.

## The link goes to the wrong place

```sh
curl -I "$DEFAULT_ORIGIN/article"
```

This shows `Location` without following the redirect or recording a visit. If you reach a link on the wrong short domain, check the domain on the link and the host forwarded by your proxy. If `Location` is wrong, check [redirect rules](https://ziptwig.github.io/guide/links#route-a-campaign-to-another-destination) and any cached permanent redirect. `HEAD` may match different rules from a browser request because the headers, user agent or source address differ. For a missing link, check its validity dates, visit limit and the spelling of the short code. Case matters in the default `strict` mode.

## The visit count hasn’t changed

`curl -I` sends `HEAD`. To count a visit, use [the GET example](https://ziptwig.github.io/guide/getting-started#check-the-redirect). If the count is still unchanged, check [tracking exclusions](https://ziptwig.github.io/guide/analytics#control-what-you-collect), proxy caching, key scopes and report filters. Omit `excludeBots` entirely to include potential bots. The tracking pixel can return a GIF even when it records no visit.

## Links disappeared after a restart

For Docker, check the mounted volume and, if using Compose, the project name. For standalone SQLite, check `SQLITE_PATH` and the working directory. For other storage, check the selected database or D1 binding. A new empty database can pass a health check. Keep the old storage intact and follow [the recovery guide](https://ziptwig.github.io/deploy/#back-up-and-roll-back) before changing any data.

## The CLI lists different links than the API

The CLI opens a database rather than connecting to the running server. In Docker, run the CLI in the existing server container; a new container without the server’s volume or database connection can’t see its links. For standalone, check `DATABASE_URL` or the absolute `SQLITE_PATH` in the CLI’s environment. If neither is set, the current working directory determines which `.local/ziptwig.sqlite` it opens or initializes. `DEFAULT_ORIGIN` and `BASE_PATH` also need to match to display the same short URLs. Finally, a [scoped HTTP key](https://ziptwig.github.io/guide/security#use-scoped-api-keys) may hide links that the trusted operator sees in the CLI. See [choose the database first](https://ziptwig.github.io/cli/#choose-the-database-first).

[Source](https://ziptwig.github.io/guide/troubleshooting)
