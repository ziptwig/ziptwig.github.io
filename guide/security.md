# Secure a deployment

Short links and tracking pixels are public. Keep management credentials out of public pages and require HTTPS on deployed instances. Redirect rules and `robots.txt` are not access controls for the destination.

## Use scoped API keys

`API_KEY` is the environment administrator key. Use separate named keys in the `API_KEYS` runtime secret or [create database-managed keys](https://ziptwig.github.io/guide/security#manage-keys-in-the-database). Send keys in the `X-Api-Key` header. Prefer `POST /rest/v3/short-urls` to `GET /rest/v3/short-urls/shorten`, which takes the key in the `apiKey` query parameter and can expose it in logs.

Use randomly generated tokens, never passwords or repeated characters. For `API_KEY`, `API_KEYS` and `api-key:initial`, generate each secret separately with `openssl rand -hex 32` or a password manager’s random generator. The length check alone cannot tell whether a key is hard to guess.

ZipTwig stores SHA-256 fingerprints of database-managed tokens for indexed lookups and compatibility with imported Shlink keys. Anyone with a database copy can check guesses offline. If you chose a predictable token, create a random replacement, switch clients to it, verify access and revoke the old token. For author-scoped keys, check access to existing links before revoking the old key.

To try an author-scoped key on the disposable local instance from [Getting started](https://ziptwig.github.io/guide/getting-started), configure a new writer. This example replaces `API_KEYS`; when adding a key to an existing deployment, preserve the other entries in its secret store.

```sh
export WRITER_KEY="$(openssl rand -hex 32)"
export API_KEYS="$(printf '[{"name":"writer","key":"%s","authorOnly":true,"noOrphanVisits":true}]' "$WRITER_KEY")"
```

Apply the new environment to the local server, keeping its original `API_KEY` and database. These commands apply only to the disposable instance from Getting started. Docker recreates the container with the new setting and reuses the named volume; `docker restart` alone would keep the old environment.

**Docker**

```sh
docker stop ziptwig && docker rm ziptwig && \
  docker run -d --name ziptwig -p 127.0.0.1:8787:8080 \
    -e API_KEY -e API_KEYS -e DEFAULT_ORIGIN -v ziptwig-data:/var/lib/ziptwig "$image"
```

**Standalone**

```sh
kill "$ziptwig_pid"
wait "$ziptwig_pid" 2>/dev/null
./ziptwig --default-origin "$DEFAULT_ORIGIN" &
ziptwig_pid=$!
```

Once the server is ready, list links with the new key:

```sh
printf 'X-Api-Key: %s\n' "$WRITER_KEY" | curl -H @- "$DEFAULT_ORIGIN/rest/v3/short-urls"
```

`shortUrls.data` is empty until this writer creates links; it does not include `article` created by the administrator. Every entry needs a unique `name` and a unique `key` of at least 32 printable ASCII characters without spaces. Keep the name stable when rotating its secret: it identifies the author of stored links. Never assign a retired name to someone else.

| Setting                    | What it restricts                                                                                                                                                                                      |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `authorOnly: true`         | Link access and linked reports to links created under this key's name.                                                                                                                                 |
| `domain: "go.example.org"` | Link access to one non-default domain. Creation is forced onto that domain. Pass `?domain=go.example.org` when addressing an individual link.                                                          |
| `noOrphanVisits: true`     | Orphan totals are zero, orphan reports are empty, and orphan deletion does nothing. Without this setting, even an author- or domain-scoped key can see and delete orphan visits across the deployment. |

You can combine restrictions. Scoped keys are not read-only: they can edit or delete links they can access and clear those links' visit history. A domain-scoped key can change fallback redirects for its assigned domain. An author-scoped key can change fallbacks on custom domains where it owns links, subject to any domain restriction. Author and domain restrictions block global tag rename and deletion.

Any restriction, including `noOrphanVisits` on its own, prevents a key from obtaining the all-topic [Mercure credential](https://ziptwig.github.io/guide/analytics#subscribe-to-live-updates-with-mercure). To revoke an environment key, set `enabled: false`; to limit its lifetime, set `expiresAt` to an ISO 8601 timestamp with an explicit offset or `Z`. Restart or redeploy after updating secrets.

## Manage keys in the database

On SQLite, PostgreSQL, SQL Server, MySQL or MariaDB, run the [CLI](https://ziptwig.github.io/cli/api-key) against the server’s database. For example, on the disposable local instance:

**Docker**

```sh
docker exec ziptwig /usr/local/bin/ziptwig api-key:generate --name report-writer --author-only --no-orphan-visits
```

**Standalone**

```sh
./ziptwig api-key:generate --name report-writer --author-only --no-orphan-visits
```

Save the displayed secret to your secret manager. The new key can create links and manage links it created; it is not read-only. Add `--domain-only go.example.org` to restrict a key to a custom domain and `--expiration-date` to set its expiry. `api-key:list` lists managed key metadata, not secrets or environment keys.

To revoke the managed key, disable it:

**Docker**

```sh
docker exec ziptwig /usr/local/bin/ziptwig api-key:disable report-writer
```

**Standalone**

```sh
./ziptwig api-key:disable report-writer
```

Renaming a managed key preserves ownership. Deleting the key leaves its links in place; a new key with the same name does not inherit them. For a D1 deployment, manage keys through environment bindings; the CLI cannot open the Worker database.

## Separate browser and outbound origins

**Browser access.** Set `CORS_ALLOW_ORIGIN` to a comma-separated list of exact UI origins (scheme, hostname, and port if non-default, with no path). The default `*` is broad; `<origin>` reflects a web origin. Neither can be used with `CORS_ALLOW_CREDENTIALS=true`. CORS constrains browsers; it does not authenticate requests or block non-browser clients.

On the local server from Getting started, recreate the Docker container as above with `-e CORS_ALLOW_ORIGIN=https://console.example.org` before the image name. For standalone, export `CORS_ALLOW_ORIGIN=https://console.example.org` before restarting. Then check the preflight without sending a key:

```sh
curl -i -X OPTIONS "$DEFAULT_ORIGIN/rest/v3/short-urls" \
  -H 'Origin: https://console.example.org' \
  -H 'Access-Control-Request-Method: GET' \
  -H 'Access-Control-Request-Headers: X-Api-Key'
```

Expect `204` and `Access-Control-Allow-Origin: https://console.example.org`. Repeat with an origin not on the list. You should still see `204`, but without the `Access-Control-Allow-Origin` header.

**Outbound title lookups.** Keep `AUTO_RESOLVE_TITLES=false` unless you need the server to fetch page titles. To opt in, set it to `true` and use `TITLE_ALLOWED_ORIGINS` for exact trusted public HTTP(S) origins, for example `https://docs.example.org,https://www.example.org`. Each redirect during the lookup must stay on the allowlist. Native servers connect to a vetted public address without a second DNS lookup. Deployed Workers rely on [Cloudflare’s outbound IP protections](https://developers.cloudflare.com/workers/runtime-apis/fetch/#outbound-fetch-ip-protections); use hostnames, not IP literals. Leave `TITLE_ALLOW_LOOPBACK` unset outside isolated native test instances. The title allowlist does not limit where short links may send visitors.

A lookup reads at most 64 KiB of HTML and has a three-second timeout. Each process or Worker isolate handles up to eight lookups at once. If a lookup fails or all slots are busy, ZipTwig still saves the link without the fetched title.

## Put the server behind a reverse proxy

1. **Set the public origin.** Set `DEFAULT_ORIGIN` to the canonical HTTPS origin without a path. If using a mount such as `/go`, set `BASE_PATH=/go` and forward the prefix unchanged. Health then lives at `/go/rest/health` and the API starts at `/go/rest/v3`.
2. **Allowlist hostnames.** Route only configured short domains to ZipTwig, preserve the requested host and port, and provision DNS and TLS for each domain. Publish the Docker port only on loopback or a private network, or bind the standalone server to a private listener. Block direct public access.
3. **Choose whose address to trust.** The server uses the socket peer by default. Behind a proxy this is the proxy’s address. If you need the visitor’s address for IP rules, exclusions, or local GeoIP, set `TRUST_CF_CONNECTING_IP=true` on the container or pass `--trust-cf-connecting-ip=true` to the standalone binary **only** when your trusted proxy always overwrites `CF-Connecting-IP` with a verified address and clients cannot reach the server directly. Never pass through a client-supplied header. On Workers, use Cloudflare’s connecting address and location metadata.  
To use Cloudflare location headers on Docker or standalone, include `cloudflare` in `GEOLOCATION_STRATEGIES` or `--geolocation-strategies`, keep the trusted-IP setting above, and enable [Add visitor location headers](https://developers.cloudflare.com/rules/transform/managed-transforms/reference/#add-visitor-location-headers). Make sure the proxy replaces or strips every incoming `CF-IPCountry`, `CF-Region`, `CF-IPCity`, `CF-IPLatitude`, `CF-IPLongitude` and `CF-Timezone` header, including fields it cannot determine. Otherwise a visitor could influence redirect rules and reports.
4. **Avoid stale redirects and sensitive logs.** Bypass shared caches for tracked redirects and pixels; caching can bypass visit recording, redirect rules, and visit limits. Avoid caching authenticated API responses. Keep API keys, subscriber tokens, and sensitive query strings out of proxy logs.

Before routing production traffic, check health, create a disposable link, and confirm the redirect and its report on each supported hostname. See [Deployment](https://ziptwig.github.io/deploy/) and [Visit reports and live updates](https://ziptwig.github.io/guide/analytics).

[Source](https://ziptwig.github.io/guide/security)
