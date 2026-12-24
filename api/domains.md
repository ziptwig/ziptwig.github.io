# Domains

List short domains and set fallback URLs for missing links and pages.

Examples use the [local setup](https://ziptwig.github.io/guide/getting-started). See [base URLs and authentication](https://ziptwig.github.io/api/#base-url) for other deployments.

## List configured domains

**GET** `/rest/v3/domains`

**Access:** `X-Api-Key` header

Read `domains.data`. The API key determines which domains are visible. For a domain report, use its hostname and any non-default port, or use `DEFAULT` for the default domain.

```sh
printf 'X-Api-Key: %s\n' "$API_KEY" | \
  curl -H @- "$DEFAULT_ORIGIN/rest/v3/domains"
```

**HTTP statuses:** `200` OK, `401` Unauthorized

**Response fields:** `domains`

## Set fallback redirects

**PATCH** `/rest/v3/domains/redirects`

**Access:** `X-Api-Key` header

Send the domain’s hostname with any non-default port, not a URL or `DEFAULT`. Omit fields you want to keep; send `null` to remove an override and fall back to the corresponding global setting. This does not provision DNS or TLS. A domain-scoped key targeting a different domain receives a [404 problem](https://ziptwig.github.io/api/error/domain-not-found).

| Parameter                                 | Value          |
| ----------------------------------------- | -------------- |
| `domain` JSON · required                  | string         |
| `baseUrlRedirect` JSON · optional         | string or null |
| `regular404Redirect` JSON · optional      | string or null |
| `invalidShortUrlRedirect` JSON · optional | string or null |

**HTTP statuses:** `200` OK, `400` Bad Request, `401` Unauthorized, `404` Not Found, `413` Payload Too Large

**Response fields:** `baseUrlRedirect`, `regular404Redirect`, `invalidShortUrlRedirect`

[Source](https://ziptwig.github.io/api/domains)
