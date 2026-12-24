# Redirects and pixels

Check a destination, follow a short link or record a tracking pixel visit.

Examples use the [local setup](https://ziptwig.github.io/guide/getting-started). See [base URLs and authentication](https://ziptwig.github.io/api/#base-url) for other deployments.

## Follow a short link

**GET** `/{shortCode}`

**Access:** Public

Read the `Location` header. The default redirect is `302`; `REDIRECT_STATUS_CODE` also accepts `301`, `307` and `308`. Use HEAD to check the destination without recording a visit. If no link or fallback destination applies, expect HTML with `404`, not an API problem document.

```sh
curl -I "$DEFAULT_ORIGIN/article"
```

| Parameter                   | Value  |
| --------------------------- | ------ |
| `shortCode` path · required | string |

**HTTP statuses:** `301` Moved Permanently, `302` Found, `307` Temporary Redirect, `308` Permanent Redirect, `404` Not Found

## Request a tracking pixel

**GET** `/{shortCode}/track`

**Access:** Public

Returns `image/gif` even if no link matches the short code. HEAD returns no body and does not record a visit. If you need to confirm that a GET recorded a visit, check the [visit report](https://ziptwig.github.io/guide/analytics).

| Parameter                   | Value  |
| --------------------------- | ------ |
| `shortCode` path · required | string |

**HTTP statuses:** `200` OK

## Read robots.txt

**GET** `/robots.txt`

**Access:** Public

Returns `200` and `text/plain` with crawl directives for the configured user agents. Include `BASE_PATH` before `/robots.txt` when the service is mounted under a path.

Directives reflect the [crawler settings](https://ziptwig.github.io/deploy/configuration#short-codes-and-redirects). They are not access controls.

[Source](https://ziptwig.github.io/api/redirects)
