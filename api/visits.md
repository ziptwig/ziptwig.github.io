# Visit reports

Query visit totals, filter reports and delete visit history.

Examples use the [local setup](https://ziptwig.github.io/guide/getting-started). See [base URLs and authentication](https://ziptwig.github.io/api/#base-url) for other deployments.

## Get general visits stats

**GET** `/rest/v3/visits`

**Access:** `X-Api-Key` header

Compare `visits.nonOrphanVisits` and `visits.orphanVisits`. Each provides `total`, `bots` and `nonBots`.

```sh
printf 'X-Api-Key: %s\n' "$API_KEY" | \
  curl -H @- "$DEFAULT_ORIGIN/rest/v3/visits"
```

**HTTP statuses:** `200` OK, `401` Unauthorized

**Response fields:** `visits`

## List visits for short URL

**GET** `/rest/v3/short-urls/{shortCode}/visits`

**Access:** `X-Api-Key` header

Read `visits.data` and `visits.pagination`. Omit `excludeBots` to include bots; sending `excludeBots=false` still excludes them. See [report examples](https://ziptwig.github.io/guide/analytics).

```sh
printf 'X-Api-Key: %s\n' "$API_KEY" | \
  curl -H @- "$DEFAULT_ORIGIN/rest/v3/short-urls/article/visits?itemsPerPage=20"
```

| Parameter                       | Value  |
| ------------------------------- | ------ |
| `shortCode` path · required     | string |
| `domain` query · optional       | string |
| `startDate` query · optional    | string |
| `endDate` query · optional      | string |
| `page` query · optional         | number |
| `itemsPerPage` query · optional | number |
| `excludeBots` query · optional  | `true` |

**HTTP statuses:** `200` OK, `400` Bad Request, `401` Unauthorized, `404` Not Found

**Response fields:** `visits`

## Delete visits for short URL

**DELETE** `/rest/v3/short-urls/{shortCode}/visits`

**Access:** `X-Api-Key` header

Deletes every visit for this link and returns the count in `deletedVisits`. The link remains.

| Parameter                   | Value  |
| --------------------------- | ------ |
| `shortCode` path · required | string |
| `domain` query · optional   | string |

**HTTP statuses:** `200` OK, `401` Unauthorized, `404` Not Found

**Response fields:** `deletedVisits`

## List visits for tag

**GET** `/rest/v3/tags/{tag}/visits`

**Access:** `X-Api-Key` header

```sh
printf 'X-Api-Key: %s\n' "$API_KEY" | \
  curl -H @- "$DEFAULT_ORIGIN/rest/v3/tags/docs/visits?itemsPerPage=20"
```

| Parameter                       | Value  |
| ------------------------------- | ------ |
| `tag` path · required           | string |
| `startDate` query · optional    | string |
| `endDate` query · optional      | string |
| `page` query · optional         | number |
| `itemsPerPage` query · optional | number |
| `excludeBots` query · optional  | `true` |
| `domain` query · optional       | string |

**HTTP statuses:** `200` OK, `400` Bad Request, `401` Unauthorized, `404` Not Found

**Response fields:** `visits`

## List visits for domain

**GET** `/rest/v3/domains/{domain}/visits`

**Access:** `X-Api-Key` header

```sh
printf 'X-Api-Key: %s\n' "$API_KEY" | \
  curl -H @- "$DEFAULT_ORIGIN/rest/v3/domains/DEFAULT/visits?itemsPerPage=20"
```

| Parameter                       | Value  |
| ------------------------------- | ------ |
| `domain` path · required        | string |
| `startDate` query · optional    | string |
| `endDate` query · optional      | string |
| `page` query · optional         | number |
| `itemsPerPage` query · optional | number |
| `excludeBots` query · optional  | `true` |

**HTTP statuses:** `200` OK, `400` Bad Request, `401` Unauthorized, `404` Not Found

**Response fields:** `visits`

## List orphan visits

**GET** `/rest/v3/visits/orphan`

**Access:** `X-Api-Key` header

```sh
printf 'X-Api-Key: %s\n' "$API_KEY" | \
  curl -H @- "$DEFAULT_ORIGIN/rest/v3/visits/orphan?itemsPerPage=20"
```

| Parameter                       | Value                                          |
| ------------------------------- | ---------------------------------------------- |
| `startDate` query · optional    | string                                         |
| `endDate` query · optional      | string                                         |
| `page` query · optional         | number                                         |
| `itemsPerPage` query · optional | number                                         |
| `excludeBots` query · optional  | `true`                                         |
| `type` query · optional         | `invalid_short_url`, `base_url`, `regular_404` |
| `domain` query · optional       | string                                         |

**HTTP statuses:** `200` OK, `400` Bad Request, `401` Unauthorized

**Response fields:** `visits`

## Delete orphan visits

**DELETE** `/rest/v3/visits/orphan`

**Access:** `X-Api-Key` header

Deletes orphan visits across the instance. This operation does not accept filters. Author and domain restrictions alone do not prevent deletion. A key with `noOrphanVisits` deletes nothing and receives `deletedVisits: 0`.

**HTTP statuses:** `200` OK, `401` Unauthorized

**Response fields:** `deletedVisits`

## List non-orphan visits

**GET** `/rest/v3/visits/non-orphan`

**Access:** `X-Api-Key` header

```sh
printf 'X-Api-Key: %s\n' "$API_KEY" | \
  curl -H @- "$DEFAULT_ORIGIN/rest/v3/visits/non-orphan?itemsPerPage=20"
```

| Parameter                       | Value  |
| ------------------------------- | ------ |
| `startDate` query · optional    | string |
| `endDate` query · optional      | string |
| `page` query · optional         | number |
| `itemsPerPage` query · optional | number |
| `excludeBots` query · optional  | `true` |
| `domain` query · optional       | string |

**HTTP statuses:** `200` OK, `400` Bad Request, `401` Unauthorized

**Response fields:** `visits`

[Source](https://ziptwig.github.io/api/visits)
