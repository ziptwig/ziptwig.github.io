---
name: ziptwig-api
description: Use the ZipTwig HTTP API when given a server URL and API key, working with Workers and D1, or acting within a scoped key. Covers short links, rules, tags, domains, visit reports and deletion, Mercure, and safe public redirect checks.
---

# Use the ZipTwig HTTP API

Use the existing installation and the user's authorized key. The native CLI opens a database as an administrator; it does not operate over HTTP or preserve API permissions. Do not substitute direct SQL, provision a server, or switch to an admin key after a denial. The HTTP API does not manage keys, import databases, or configure the server.

## Identify the target and scope

1. Start with the trusted server URL, including its **mount path** if configured, for example `https://go.example.org/go`. Use `https://go.example.org/go/rest/v3` for management and the returned `shortUrl` (no `/rest/v3`) for public checks. Use HTTPS outside loopback. `GET /rest/health`, below the same mount, needs no key: expect `200` with `status: "pass"` or `503` with `status: "fail"` in `application/health+json`. `version` identifies ZipTwig; `shlinkVersion` identifies Shlink compatibility. Neither is the REST prefix.
2. Send `X-Api-Key` only to the trusted management server. Inject it from a secret store into your HTTP client or use an owner-only header file. Never put keys or tokens in arguments, transcripts, query-string examples, or logs. Disable request tracing and automatic redirects on authenticated requests. Do not send the key to a short link, its destination, or the Mercure hub.
3. Use the URL-encoded `shortCode`, not the whole `shortUrl`. Omit `domain` for a default-domain link. For a custom-domain link, pass `?domain=go.example.org` (include any non-default port) for reads, edits, deletions, rules and visits. `DEFAULT` is a list/report selector, not a single-link domain. Use the actual authority for fallback edits. The same code can identify different links on different hosts. Confirm the returned identity before changing it.
4. An author-only key can manage its own links; a domain-only key can manage links on its assigned custom domain and creation is forced there. Combined restrictions both apply. These are **not read-only** roles. Author/domain scope hides inaccessible links as `404` and blocks global tag changes with `403`; it does not restrict orphan traffic by itself. `noOrphanVisits` hides orphan reports and makes orphan deletion a no-op. To check a scope, use the same key on a known allowed and a known out-of-scope read, not a test mutation. A missing, invalid, expired or disabled key yields `401`.

Paths below are relative to `/rest/v3` unless marked public. `/rest/v1` and `/rest/v2` also work; health is available under all three versions. Registered REST paths accept unauthenticated `OPTIONS` (`204`, `Allow`). For browser preflight also check `Access-Control-Allow-Origin` against the real UI origin; `204` alone does not grant access. `HEAD` on a GET route omits the body but is not safe on the legacy shortening endpoint. Unmatched `/rest/*` requests return `404` instead of resolving as short links. Requests outside the configured mount return `404` without tracking.

Use `Content-Type: application/json` for JSON bodies and `Accept: application/json` for API results. Bodies are limited to 2,000,000 bytes; the API does not accept file uploads. Inspect HTTP status and problem `type` (ZipTwig uses `https://ziptwig.org/api/error/…`), and use `X-Request-Id` for diagnostics. A `204` has no body. Do not expose private destinations, query strings, visitor details, or raw problem payloads.

## Find, create, or update links

| Task | Request | Inputs and verification |
| --- | --- | --- |
| Find links | `GET /short-urls` | `page`, `itemsPerPage`, `searchTerm`, `domain` (custom authority or `DEFAULT`), `apiKeyName`, `startDate`, `endDate`, `excludeMaxVisitsReached`, `excludePastValidUntil`, `orderBy`, repeated `tags[]` and `excludeTags[]`, and `tagsMode` / `excludeTagsMode` (`any` by default, or `all`). Dates filter creation time; the two status filters do not exclude future `validSince`. `orderBy` takes `longUrl`, `shortCode`, `dateCreated`, `title`, `visits` or `nonBotVisits` with `-ASC` or `-DESC`. A restricted key cannot use `apiKeyName` to select another author. Read `shortUrls.data` and `shortUrls.pagination`. |
| Create a link | `POST /short-urls` | Send `longUrl` and any link fields below. Creation-only fields: `customSlug`, `pathPrefix` (prepended to the slug or generated code), `shortCodeLength` for generated codes (minimum 4), `domain`, `findIfExists`. `findIfExists: true` may return a matching visible link without updating it; verify its actual domain and fields. Read `shortCode`, `shortUrl`, and `domain` from the `200` response, then verify with an exact GET. On `400 non-unique-slug`, inspect the conflict rather than overwriting it or silently choosing another code. |
| Resolve stored metadata | `GET /short-urls/{shortCode}` | Optional `domain`. Inspect `longUrl`, `tags`, `meta`, `forwardQuery`, `crawlable`, `hasRedirectRules`, and `visitsSummary`. This reports the stored default destination without tracking; it does not evaluate routing or show whether a link still redirects. |
| Edit a link | `PATCH /short-urls/{shortCode}` | Optional `domain`; send only intended link fields. Read first, then verify with the same GET. Replacing `tags` sets the entire tag list; `[]` clears it. Use `null` to clear `validSince`, `validUntil`, `maxVisits` or `title`. If the server can auto-resolve titles, a `longUrl` change without `title` can populate a new title and clear omitted limits. To change only the destination, send the stored `title` explicitly, including `null` if absent, and verify `meta` afterwards. |
| Legacy single-step shortening | `GET /short-urls/shorten` | Compatibility only: requires exactly one scalar `apiKey` query parameter and `longUrl`; `format=txt` returns plain text and `format=json` returns JSON. `Accept` can select text when `format` is omitted. A header key does not work here. Both GET and HEAD can create a link; never use either as a lookup or probe. Prefer the POST endpoint so the key stays out of URLs and access logs. |

Link fields: `longUrl` (use a trusted HTTP(S) destination), `validSince` and `validUntil` (ISO 8601 with explicit offset), `maxVisits` (integer), `tags` (array of strings), `title`, `crawlable` and `forwardQuery` (booleans). Send limits at the top level, not under `meta`. `crawlable` and `forwardQuery` do not restrict access to the destination.

Example read-only count for links tagged `docs` on the default domain. In Bash or Zsh, set `api` to the verified management base and `ZIPTWIG_KEY_HEADER_FILE` to the absolute path of a private file containing one `X-Api-Key` header supplied by your secret tooling:

```sh
(
  set -o pipefail
  curl -q --silent --show-error --fail --max-time 15 \
    --header "@$ZIPTWIG_KEY_HEADER_FILE" --header 'Accept: application/json' \
    --get --data-urlencode 'tags[]=docs' --data-urlencode 'domain=DEFAULT' \
    --data-urlencode 'page=1' --data-urlencode 'itemsPerPage=20' "$api/short-urls" |
    jq -e '.shortUrls.pagination.totalItems | numbers'
)
```

A minimal authorized create body is `{"longUrl":"https://example.org/campaign","customSlug":"campaign","forwardQuery":false}`. Use a disposable or explicitly requested link for write examples, and inspect the read result rather than blindly retrying a timed-out create.

## Route a link or configure a domain fallback

| Task | Request | Inputs and verification |
| --- | --- | --- |
| Read rules | `GET /short-urls/{shortCode}/redirect-rules` | Optional `domain`. Returns `defaultLongUrl` and `redirectRules`. |
| Replace rules | `POST /short-urls/{shortCode}/redirect-rules` (also `PATCH`) | Optional `domain`; send the complete `redirectRules` array. Empty array or omitted field clears all rules. Read before and after, then compare public HEAD requests that do and do not match. |
| List domains | `GET /domains` | Read `domains.data` (`domain`, `isDefault`, `redirects`) and `domains.defaultRedirects`. Results depend on key visibility. |
| Set a domain fallback | `PATCH /domains/redirects` | JSON: required `domain` (hostname and optional port, not `DEFAULT` or a URL), and any of `baseUrlRedirect`, `regular404Redirect`, `invalidShortUrlRedirect`. Omit unchanged fields; `null` removes a domain override and restores the global fallback, if any. This affects the whole domain and does not provision DNS, TLS or proxy routing. A domain-scoped key cannot patch another domain (`404`); an author-scoped key needs a visible link on the custom domain. Verify with `GET /domains` and public HEAD against a representative path on that host. |

Send rules in the order you want them evaluated. The first rule whose conditions all match wins. A rule with no conditions never matches. Each rule has `longUrl` and `conditions`; each condition has `type`, `matchKey` and `matchValue`. For example:

```json
{"redirectRules":[{"longUrl":"https://example.org/email","conditions":[{"type":"query-param","matchKey":"channel","matchValue":"email"}]}]}
```

For `any-value-query-param` and `valueless-query-param`, supply the query name in `matchKey` and `null` for `matchValue`. For the value-based types, use `matchKey: null` and supply the value: `device`, `browser`, `language`, `ip-address` (address or supported CIDR/pattern), `geolocation-country-code` (uppercase two-letter code), `geolocation-city-name`, `before-date`, `after-date`. IP and geolocation use trusted client metadata. Query rules still match with `forwardQuery: false`. Rules are not access controls.

Fallbacks distinguish the mounted root, an invalid or inactive short link, and another unmatched page. With no domain override, the server uses its corresponding global fallback or returns `404`. `{DOMAIN}` and `{ORIGINAL_PATH}` expand in the fallback destination's path or query, not in its hostname. Use an HTTP(S) fallback or a relative path, not script or data URLs.

## Verify public routing without counting a visit

- **Public `GET /{shortCode}`**: returns a redirect with `Location` (`302` by default; `301`, `307` or `308` also possible). `GET` can count a visit even if the client never follows it. To verify a destination, send **HEAD** to the exact returned public URL with the intended headers and query. Compare status and `Location` privately without following the redirect. Inactive/missing links may return a fallback `Location` or an HTML `404`. The mount, requested host, validity dates, visit limit, rule match, query forwarding, and deployment settings for trailing slashes and extra path segments can change the result. Body-bearing requests cannot resolve links or receive fallback redirects.
- **Public `GET /{shortCode}/track`**: returns a GIF, not a redirect; a GIF is returned even for a missing link. A tracked pixel visit has `redirectUrl: null`. Use HEAD for headers only. Generate a GET only when authorized to record a visit, preferably on disposable data; verify the new visit via the management report, not another public GET. Tracking exclusions, a configured opt-out query parameter, an inactive/exhausted link, or disabled tracking can prevent recording.
- **Public `GET /robots.txt`**: under the mount, returns crawl directives as `text/plain` without tracking. Check it for crawler visibility; it is not access control. A public root or unmatched page request can record an orphan visit, so use HEAD for fallback checks too.

## Read tags and visit reports

| Task | Request | Inputs and result |
| --- | --- | --- |
| List tags | `GET /tags` | `searchTerm`, `page`, `itemsPerPage`, `orderBy=tag-ASC` or `tag-DESC`. Read names in `tags.data`. |
| Compare tag statistics | `GET /tags/stats` | Same filters; `orderBy` can also sort `shortUrlsCount`, `visits`, or `nonBotVisits` with `-ASC` or `-DESC`. Read `tag`, `shortUrlsCount`, and `visitsSummary` per row. |
| Compare totals | `GET /visits` | No filters. `visits.nonOrphanVisits` and `visits.orphanVisits` each contain `total`, `bots`, and `nonBots` within that key's visibility. |
| One link's visits | `GET /short-urls/{shortCode}/visits` | Common detail filters below; use `domain` for a custom-domain link. |
| Visits to links with a tag | `GET /tags/{tag}/visits` | Common detail filters; optional `domain` (`DEFAULT` or custom authority). Use a URL-encoded tag from the list. |
| One domain's linked visits | `GET /domains/{domain}/visits` | Common detail filters; use `DEFAULT` or URL-encode the custom authority in the path. |
| All linked visits | `GET /visits/non-orphan` | Common detail filters; optional `domain` (`DEFAULT` or custom authority). |
| Unattributed traffic | `GET /visits/orphan` | Common detail filters; optional `type=base_url`, `regular_404` or `invalid_short_url`, and `domain` (`DEFAULT` or authority). The orphan domain filter matches text in the visited URL; it is not an exact host check or a permission boundary. |

For detail reports, set `page=1`, a positive `itemsPerPage`, optional inclusive `startDate` and `endDate` (URL-encoded ISO 8601 with explicit offset), and `excludeBots=true` only when requested. **Presence** of `excludeBots` filters potential bots even when set to `false`; omit it to include them. Reports do not create visits. Use `visits.pagination.totalItems` for the filtered count and `pagesCount` to decide whether to fetch another page. Only fetch `visits.data` beyond the first page when details are needed. Treat URLs, referrers, user agents, and location as private; prefer totals over raw rows and keep requested exports private.

## Confirm destructive scope before sending

Read the current state and confirm the exact code, domain, tag names, or instance-wide scope, and check backup/retention before deletion. These requests are not dry runs. Never substitute an unfiltered deletion for a date, bot, type, or domain subset.

| Task | Request | Effect and verification |
| --- | --- | --- |
| Rename a tag everywhere | `PUT /tags` | JSON `{"oldName":"draft","newName":"published"}`. `204` on success; `409` if the new name exists. Verify with `GET /tags`. To retag only one link, PATCH that link's tag list instead. |
| Remove tags everywhere | `DELETE /tags` | Repeat `tags[]=NAME` for each exact tag. Removes labels from all links, not the links. `204`; verify with `GET /tags`. Author/domain scopes cannot rename or delete tags globally. |
| Delete a link and its history | `DELETE /short-urls/{shortCode}` | Optional `domain`. `204`; verify the exact management GET gives `404` with the same key and domain that could read it before. `422 invalid-short-url-deletion` protects links at or above the configured threshold (15 by default). Do not clear the visit history to bypass it. |
| Delete one link's visits | `DELETE /short-urls/{shortCode}/visits` | Optional `domain`. Deletes **all** its visits, not the link. Returns `200` with the count in `deletedVisits`. Verify with the unfiltered link report and link metadata. |
| Delete all orphan visits | `DELETE /visits/orphan` | Instance-wide, with no filters, even for author/domain keys unless `noOrphanVisits` is set. Returns `200` with `deletedVisits`; `noOrphanVisits` returns zero without deleting anything. Verify with the unfiltered orphan report using a key that can see orphan traffic. A restricted empty report is not evidence that records were removed. |

## Subscribe to live updates with Mercure

`GET /mercure-info` takes no parameters. With a hub configured, an unrestricted key receives `mercureHubUrl`, `token` (not `jwt`), `version` and `jwtExpiration`. A restricted key, including `noOrphanVisits` alone, gets `403`; without a hub expect `501`. Do not work around the restriction with another key or an exact topic: the token grants access across domains, and per-link topics identify only the code.

Use a client that keeps the token in memory and requests the trusted returned hub URL with `Authorization: Bearer <token>` and `Accept: text/event-stream`, with redirects disabled. Never log the token, append it to the URL, or pass it as a command argument. Select `match` for `stable` or `topic` for `legacy`, with a full topic URL: `https://shlink.io/new-short-url`, `https://shlink.io/new-visit`, `https://shlink.io/new-visit/{shortCode}`, or `https://shlink.io/new-orphan-visit`. Refresh before `jwtExpiration`. Verify the event stream and, only on authorized disposable data, one matching event. Not every topic is enabled; reused links and skipped visits do not emit new events. Delivery is best effort; reconcile against visit reports rather than treating events as counts.

References: [ZipTwig HTTP API](https://ziptwig.github.io/api/), [link and rule examples](https://ziptwig.github.io/guide/links), [visit and Mercure examples](https://ziptwig.github.io/guide/analytics), and [compatibility notes](https://ziptwig.github.io/guide/compatibility).
