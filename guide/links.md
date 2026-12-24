# Manage short links

Start with the local server, `API_KEY`, `DEFAULT_ORIGIN`, and the `article` link tagged `docs` from [Getting started](https://ziptwig.github.io/guide/getting-started). Use a disposable local instance for the write examples.

## Find links by tag, domain and status

```sh
api="$DEFAULT_ORIGIN/rest/v3"
printf 'X-Api-Key: %s\n' "$API_KEY" | \
  curl -H @- --get "$api/short-urls" \
  --data-urlencode 'tags[]=docs'
```

Look for `article` in `shortUrls.data`. Use `shortUrls.pagination.pagesCount` to decide whether to request another `page` (starting at 1). `--data-urlencode` keeps curl from interpreting the brackets in `tags[]`.

Add a `--data-urlencode` argument for each filter. For example, `domain=DEFAULT` selects the default domain and `excludeTags[]=draft` hides drafts. Repeat `tags[]` or `excludeTags[]` for multiple tags. Each set defaults to `any`. Use `tagsMode=all` to require every included tag or `excludeTagsMode=all` to exclude only links with every excluded tag.

Use `searchTerm` to search link text and tags, or `startDate` and `endDate` to filter by creation time. `excludeMaxVisitsReached=true` hides links that have reached their visit limit. `excludePastValidUntil=true` hides expired links. Neither filter hides links whose `validSince` is still in the future.

## Change a destination without changing the short URL

Use the [local test server](https://ziptwig.github.io/guide/getting-started) and set `api="$DEFAULT_ORIGIN/rest/v3"` if you skipped the previous example. Create a test link with the short code `campaign` and turn off query forwarding:

```sh
printf 'X-Api-Key: %s\n' "$API_KEY" | \
  curl -H @- "$api/short-urls" \
  --json '{
    "longUrl": "https://example.org/preview",
    "customSlug": "campaign",
    "forwardQuery": false
  }'
```

**Only edit the link you just created.** If the API returns `non-unique-slug`, another link on this domain already uses `campaign`. Set `customSlug` to a different short code and retry the creation request. Use the `shortCode` from the successful response in place of `campaign` in the paths below.

Save the `shortUrl` from the response. To send visitors to the campaign page instead of the preview, update `longUrl` on the existing link:

```sh
printf 'X-Api-Key: %s\n' "$API_KEY" | \
  curl -H @- -X PATCH "$api/short-urls/campaign" \
  --json '{"longUrl":"https://example.org/campaign","title":"Campaign landing page"}'
```

The response should show the same `shortUrl` and `shortCode` with the new `longUrl` and `title`. Check the redirect without recording a visit:

```sh
curl -I "$DEFAULT_ORIGIN/campaign"
```

Look for `Location: https://example.org/campaign`. This changes the default destination. A matching redirect rule can still send visitors elsewhere, and a browser or proxy may reuse a cached redirect. If you include `tags` in the update, the new list replaces the old one.

To limit a link, send `validSince`, `validUntil` and `maxVisits` at the top level. Read them back under `meta`. Use ISO 8601 timestamps with an explicit offset. Once the number of tracked visits reaches `maxVisits`, the link no longer redirects to its destination.

## Route a campaign to another destination

On the disposable link, send `?channel=email` to a separate destination. `PATCH` and `POST` to `redirect-rules` both **replace the entire list**. On a real link, read the current rules first and include any you want to keep. An empty array or an omitted `redirectRules` field clears them.

```sh
printf 'X-Api-Key: %s\n' "$API_KEY" | \
  curl -H @- "$api/short-urls/campaign/redirect-rules" \
  --json '{
    "redirectRules": [{
      "longUrl": "https://example.org/email",
      "conditions": [{
        "type": "query-param",
        "matchKey": "channel",
        "matchValue": "email"
      }]
    }]
  }'
```

The response contains `defaultLongUrl` and `redirectRules`. ZipTwig assigns `priority` in array order, starting at 1\. The first rule whose conditions all match wins. Compare the two paths without recording visits:

```sh
curl -I "$DEFAULT_ORIGIN/campaign?channel=email"
curl -I "$DEFAULT_ORIGIN/campaign"
```

The first `Location` should be `https://example.org/email`, the second `https://example.org/campaign`. The rule reads `channel` even though `forwardQuery: false` keeps it out of the destination URL. Rules do not control access.

## Use a custom domain

When creating a link, set `domain` to a hostname such as `go.example.org`, not a URL. Each short code must be unique on its domain. For example, `go.example.org/article` and `news.example.org/article` can point to different destinations. Include `?domain=go.example.org` when you edit the first link or request its rules or visits. For a link on the default domain, omit the parameter. Use `domain=DEFAULT` only when filtering a list.

`GET /rest/v3/domains` lists domains in `domains.data`. Adding a link on a custom domain does not set up DNS, TLS, or proxy routing. Set those up before sharing the returned `shortUrl`; see [Secure a deployment](https://ziptwig.github.io/guide/security) and the [API reference](https://ziptwig.github.io/api/).

### Configure fallback redirects

Set a fallback for requests to the base URL, a missing or inactive short link, or another unmatched page. The three fields are independent. If a domain has no value for one of them, ZipTwig uses the matching [global default](https://ziptwig.github.io/deploy/configuration#short-codes-and-redirects), or returns `404` if no fallback is set.

On the disposable instance, set the invalid-link fallback for the default host:

```sh
printf 'X-Api-Key: %s\n' "$API_KEY" | \
  curl -H @- -X PATCH "$api/domains/redirects" \
  --json '{"domain":"127.0.0.1:8787","invalidShortUrlRedirect":"https://example.org/help"}'
curl -I "$DEFAULT_ORIGIN/not-a-real-code"
```

Use your deployment’s actual hostname and non-default port in `domain`. The second request should show `Location: https://example.org/help` if the short code does not exist. Omitted fields keep their current values; send `null` to remove a domain override. To keep the default host unchanged, test on a separate hostname configured for your instance instead.

Alternatively, open the interactive [CLI editor](https://ziptwig.github.io/cli/domain#command-domain-redirects) for the disposable domain. Supply the hostname and port, not a URL.

**Docker**

```sh
docker exec -it ziptwig /usr/local/bin/ziptwig domain:redirects 127.0.0.1:8787
```

**Standalone**

```sh
./ziptwig domain:redirects 127.0.0.1:8787
```

Use `{DOMAIN}` for the visited host and `{ORIGINAL_PATH}` for the visited path in a fallback destination’s path or query. For example, `https://example.org/help?from={ORIGINAL_PATH}` includes the requested path as a URL-encoded query value. ZipTwig does not substitute placeholders in the destination hostname.

[Source](https://ziptwig.github.io/guide/links)
