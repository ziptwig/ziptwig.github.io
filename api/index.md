# HTTP API reference

[Start a local server](https://ziptwig.github.io/guide/getting-started#start-a-local-server) to run the examples below, or use your own ZipTwig installation.

## Base URL

| Environment                  | Management API                      | Health check      |
| ---------------------------- | ----------------------------------- | ----------------- |
| Local                        | `http://127.0.0.1:8787/rest/v3`     | `/rest/health`    |
| Example with `BASE_PATH=/go` | `https://go.example.org/go/rest/v3` | `/go/rest/health` |

Set `DEFAULT_ORIGIN` to the scheme and host, including the port if needed. Put any mount path in `BASE_PATH`. If you mount ZipTwig under a path, insert it between `$DEFAULT_ORIGIN` and `/rest` in the examples. Public short links include the mount path, without `/rest/v3`.

`GET /rest/health` reports the ZipTwig build version in `version` and the Shlink API target in `shlinkVersion`. For example, a development build can report `0.1.0` and `5.2.1`. Neither value changes the `/rest/v3` path. The management operations also accept `/rest/v1` and `/rest/v2`. Health checks work at `/rest/health` and under all three version prefixes.

## Authentication

Send `X-Api-Key` on management requests except for single-step shortening, which uses a query parameter. Use HTTPS outside loopback and keep credentials out of public URLs and logs. No key is required to follow links, load pixels, read `robots.txt` or check health.

```sh
printf 'X-Api-Key: %s\n' "$API_KEY" | \
  curl -H @- "$DEFAULT_ORIGIN/rest/v3/short-urls?itemsPerPage=10"
```

The example passes the credential on standard input rather than in a `curl` argument. Look for `shortUrls.data` and `shortUrls.pagination`. For requests with a JSON body, use `Content-Type: application/json`. The [creation example](https://ziptwig.github.io/guide/getting-started#create-a-short-link) sets it with `curl --json`. Prefer `POST /rest/v3/short-urls` to the single-step `GET` endpoint: the latter requires a query-string credential that can appear in logs.

## Operations

| Resource                                                        | What you can do                                           |
| --------------------------------------------------------------- | --------------------------------------------------------- |
| [Short links](https://ziptwig.github.io/api/links)              | Create, retrieve, search, update and delete links.        |
| [Redirect rules](https://ziptwig.github.io/api/rules)           | Read or replace the routing conditions on one link.       |
| [Tags](https://ziptwig.github.io/api/tags)                      | List, rename or delete tags and compare tag statistics.   |
| [Visit reports](https://ziptwig.github.io/api/visits)           | Count, filter or delete visits, including orphan traffic. |
| [Domains](https://ziptwig.github.io/api/domains)                | Inspect domains and configure fallback destinations.      |
| [Mercure](https://ziptwig.github.io/api/mercure)                | Obtain a live-update subscription credential.             |
| [Health](https://ziptwig.github.io/api/health)                  | Check database connectivity and the default domain.       |
| [Redirects and pixels](https://ziptwig.github.io/api/redirects) | Resolve short links or record pixel visits.               |

The table covers every operation in the pinned Shlink 5.2.1 OpenAPI document. The resource pages also describe ZipTwig’s aliases and its public `robots.txt` endpoint. Registered REST paths accept `OPTIONS` without a key and return `204` with `Allow`; an allowed browser origin can use this for CORS preflight. Preflight does not authorize the actual request. See [browser access settings](https://ziptwig.github.io/deploy/configuration#access-and-browser-clients).

GET routes also answer `HEAD` without a response body. Use HEAD to inspect a redirect without recording a visit, but do not use it to probe the single-step shortening endpoint: that endpoint can create a link.

## Paths and filters

Replace braced path parameters with URL-encoded values. For example, `GET /rest/v3/short-urls/article` returns the link with the short code `article`. For a custom-domain link, add `?domain=go.example.org`. Omit it for a default-domain link.

Use `page=1` and an explicit `itemsPerPage` for paginated reports. Check `pagination.pagesCount` before fetching the next page. Send repeated array parameters separately, for example `tags[]=docs&tags[]=news`. Use `curl --get --data-urlencode` for filters with special characters.

## Responses and errors

`200` usually includes a response body. `204` has no body. A public redirect carries its destination in `Location`. When an error includes a problem document, inspect the HTTP status and `type` rather than matching message text. For example, creating `article` a second time on the same domain returns `400` with `Content-Type: application/problem+json`:

```json
{
  "customSlug": "article",
  "title": "Invalid custom slug",
  "type": "https://ziptwig.org/api/error/non-unique-slug",
  "status": 400,
  "detail": "Provided slug \"article\" is already in use."
}
```

See the [duplicate-slug problem](https://ziptwig.github.io/api/error/non-unique-slug) for how to resolve this conflict. Look up other ZipTwig types in the [API problem type index](https://ziptwig.github.io/api/error/), or see [Troubleshooting](https://ziptwig.github.io/guide/troubleshooting#the-api-rejects-my-request) if you do not have a problem response.

The resource pages start from the [Shlink 5.2.1 OpenAPI document](https://ziptwig.github.io/openapi.json) and note where ZipTwig differs. They list operation-specific HTTP statuses, not every possible response. A request to an unknown REST route can return `404`, and an unexpected failure can return `500`. See [compatibility](https://ziptwig.github.io/guide/compatibility) and [licenses](https://ziptwig.github.io/licenses).

[Source](https://ziptwig.github.io/api/)
