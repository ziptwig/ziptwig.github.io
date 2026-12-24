# Short links

Create, look up, filter, edit and delete short links with the ZipTwig API.

Examples use the [local setup](https://ziptwig.github.io/guide/getting-started). See [base URLs and authentication](https://ziptwig.github.io/api/#base-url) for other deployments.

## List short URLs

**GET** `/rest/v3/short-urls`

**Access:** `X-Api-Key` header

Read `shortUrls.data` and `shortUrls.pagination`. See [filter examples](https://ziptwig.github.io/guide/links#find-links-by-tag-domain-and-status).

```sh
printf 'X-Api-Key: %s\n' "$API_KEY" | \
  curl -H @- "$DEFAULT_ORIGIN/rest/v3/short-urls?itemsPerPage=20"
```

| Parameter                                  | Value                                                                                                                                                                                                    |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `page` query · optional                    | integer                                                                                                                                                                                                  |
| `itemsPerPage` query · optional            | number                                                                                                                                                                                                   |
| `searchTerm` query · optional              | string                                                                                                                                                                                                   |
| `tags[]` query · optional                  | array of strings                                                                                                                                                                                         |
| `tagsMode` query · optional                | `any`, `all`                                                                                                                                                                                             |
| `excludeTags[]` query · optional           | array of strings                                                                                                                                                                                         |
| `excludeTagsMode` query · optional         | `any`, `all`                                                                                                                                                                                             |
| `orderBy` query · optional                 | `longUrl-ASC`, `longUrl-DESC`, `shortCode-ASC`, `shortCode-DESC`, `dateCreated-ASC`, `dateCreated-DESC`, `title-ASC`, `title-DESC`, `visits-ASC`, `visits-DESC`, `nonBotVisits-ASC`, `nonBotVisits-DESC` |
| `startDate` query · optional               | string                                                                                                                                                                                                   |
| `endDate` query · optional                 | string                                                                                                                                                                                                   |
| `excludeMaxVisitsReached` query · optional | `true`, `false`                                                                                                                                                                                          |
| `excludePastValidUntil` query · optional   | `true`, `false`                                                                                                                                                                                          |
| `domain` query · optional                  | string                                                                                                                                                                                                   |
| `apiKeyName` query · optional              | string                                                                                                                                                                                                   |

**HTTP statuses:** `200` OK, `400` Bad Request, `401` Unauthorized

**Response fields:** `shortUrls`

## Create short URL

**POST** `/rest/v3/short-urls`

**Access:** `X-Api-Key` header

Use `customSlug` to choose a code, or omit it to generate one. A code is unique within its domain. `findIfExists: true` may return a matching link without changing it. Compare the returned code, domain and fields with what you requested.

| Parameter                         | Value            |
| --------------------------------- | ---------------- |
| `longUrl` JSON · required         | string           |
| `validSince` JSON · optional      | string or null   |
| `validUntil` JSON · optional      | string or null   |
| `maxVisits` JSON · optional       | number or null   |
| `tags` JSON · optional            | array of strings |
| `title` JSON · optional           | string or null   |
| `crawlable` JSON · optional       | boolean          |
| `forwardQuery` JSON · optional    | boolean          |
| `customSlug` JSON · optional      | string           |
| `pathPrefix` JSON · optional      | string           |
| `findIfExists` JSON · optional    | boolean          |
| `domain` JSON · optional          | string           |
| `shortCodeLength` JSON · optional | number           |

**HTTP statuses:** `200` OK, `400` Bad Request, `401` Unauthorized, `413` Payload Too Large

**Response fields:** `shortCode`, `shortUrl`, `longUrl`, `dateCreated`, `visitsSummary`, `tags`, `meta`, `domain`, `title`, `crawlable`, `forwardQuery`, `hasRedirectRules`

## Single-step shortening

**GET** `/rest/v3/short-urls/shorten`

**Access:** `apiKey` query parameter

Prefer `POST /rest/v3/short-urls`, which keeps the key out of the URL. This older endpoint requires exactly one scalar `apiKey` query parameter. Set `format=txt` for plain text. Both GET and HEAD can create a link; neither is a lookup.

| Parameter                  | Value         |
| -------------------------- | ------------- |
| `apiKey` query · required  | string        |
| `longUrl` query · required | string        |
| `format` query · optional  | `txt`, `json` |

**HTTP statuses:** `200` OK, `400` Bad Request, `401` Unauthorized

**Response fields:** `shortCode`, `shortUrl`, `longUrl`, `dateCreated`, `visitsSummary`, `tags`, `meta`, `domain`, `title`, `crawlable`, `forwardQuery`, `hasRedirectRules`

## Get a short link

**GET** `/rest/v3/short-urls/{shortCode}`

**Access:** `X-Api-Key` header

Use the URL-encoded `shortCode`, not the full short URL. For a custom domain, pass its hostname and any non-default port in `domain`. This endpoint returns stored metadata without evaluating redirect rules or counting a visit.

```sh
printf 'X-Api-Key: %s\n' "$API_KEY" | \
  curl -H @- "$DEFAULT_ORIGIN/rest/v3/short-urls/article"
```

| Parameter                   | Value  |
| --------------------------- | ------ |
| `shortCode` path · required | string |
| `domain` query · optional   | string |

**HTTP statuses:** `200` OK, `401` Unauthorized, `404` Not Found

**Response fields:** `shortCode`, `shortUrl`, `longUrl`, `dateCreated`, `visitsSummary`, `tags`, `meta`, `domain`, `title`, `crawlable`, `forwardQuery`, `hasRedirectRules`

## Delete short URL

**DELETE** `/rest/v3/short-urls/{shortCode}`

**Access:** `X-Api-Key` header

By default, the API [blocks deletion](https://ziptwig.github.io/api/error/invalid-short-url-deletion) at 15 visits or more. A successful deletion removes both the link and its visit history.

| Parameter                   | Value  |
| --------------------------- | ------ |
| `shortCode` path · required | string |
| `domain` query · optional   | string |

**HTTP statuses:** `204` No Content, `401` Unauthorized, `404` Not Found, `422` Unprocessable Entity

## Edit short URL

**PATCH** `/rest/v3/short-urls/{shortCode}`

**Access:** `X-Api-Key` header

Providing `tags` replaces the list; `[]` clears it. Omitted fields normally stay unchanged. If you send `longUrl` without `title` and an automatic title lookup succeeds, ZipTwig saves the new title and clears omitted validity dates and visit limits. Send the existing `title` explicitly, including `null` if there is none, to avoid the lookup.

| Parameter                      | Value            |
| ------------------------------ | ---------------- |
| `shortCode` path · required    | string           |
| `domain` query · optional      | string           |
| `longUrl` JSON · optional      | string           |
| `validSince` JSON · optional   | string or null   |
| `validUntil` JSON · optional   | string or null   |
| `maxVisits` JSON · optional    | number or null   |
| `tags` JSON · optional         | array of strings |
| `title` JSON · optional        | string or null   |
| `crawlable` JSON · optional    | boolean          |
| `forwardQuery` JSON · optional | boolean          |

**HTTP statuses:** `200` OK, `400` Bad Request, `401` Unauthorized, `404` Not Found, `413` Payload Too Large

**Response fields:** `shortCode`, `shortUrl`, `longUrl`, `dateCreated`, `visitsSummary`, `tags`, `meta`, `domain`, `title`, `crawlable`, `forwardQuery`, `hasRedirectRules`

[Source](https://ziptwig.github.io/api/links)
