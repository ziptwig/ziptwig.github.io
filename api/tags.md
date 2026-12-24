# Tags

List, rename and delete tags, or compare their link and visit counts.

Examples use the [local setup](https://ziptwig.github.io/guide/getting-started). See [base URLs and authentication](https://ziptwig.github.io/api/#base-url) for other deployments.

## List existing tags

**GET** `/rest/v3/tags`

**Access:** `X-Api-Key` header

Read tag names from `tags.data`. For link and visit counts, use [tag statistics](https://ziptwig.github.io/api/tags#operation-tagsWithStats).

```sh
printf 'X-Api-Key: %s\n' "$API_KEY" | \
  curl -H @- "$DEFAULT_ORIGIN/rest/v3/tags?itemsPerPage=20"
```

| Parameter                       | Value                 |
| ------------------------------- | --------------------- |
| `page` query · optional         | number                |
| `itemsPerPage` query · optional | number                |
| `searchTerm` query · optional   | string                |
| `orderBy` query · optional      | `tag-ASC`, `tag-DESC` |

**HTTP statuses:** `200` OK, `400` Bad Request, `401` Unauthorized

**Response fields:** `tags`

## Rename tag

**PUT** `/rest/v3/tags`

**Access:** `X-Api-Key` header

Send `oldName` and `newName` together. A successful rename returns no body.

| Parameter                 | Value  |
| ------------------------- | ------ |
| `oldName` JSON · required | string |
| `newName` JSON · required | string |

**HTTP statuses:** `204` No Content, `400` Bad Request, `401` Unauthorized, `403` Forbidden, `404` Not Found, `409` Conflict, `413` Payload Too Large

## Delete tags

**DELETE** `/rest/v3/tags`

**Access:** `X-Api-Key` header

Repeat `tags[]` to select multiple names. This removes tags, not the links they label.

| Parameter                 | Value            |
| ------------------------- | ---------------- |
| `tags[]` query · required | array of strings |

**HTTP statuses:** `204` No Content, `401` Unauthorized, `403` Forbidden

## Get tags with stats

**GET** `/rest/v3/tags/stats`

**Access:** `X-Api-Key` header

Each item in `tags.data` contains `tag`, `shortUrlsCount` and `visitsSummary`.

```sh
printf 'X-Api-Key: %s\n' "$API_KEY" | \
  curl -H @- "$DEFAULT_ORIGIN/rest/v3/tags/stats?itemsPerPage=20"
```

| Parameter                       | Value                                                                                                                                    |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `page` query · optional         | number                                                                                                                                   |
| `itemsPerPage` query · optional | number                                                                                                                                   |
| `searchTerm` query · optional   | string                                                                                                                                   |
| `orderBy` query · optional      | `tag-ASC`, `tag-DESC`, `shortUrlsCount-ASC`, `shortUrlsCount-DESC`, `visits-ASC`, `visits-DESC`, `nonBotVisits-ASC`, `nonBotVisits-DESC` |

**HTTP statuses:** `200` OK, `400` Bad Request, `401` Unauthorized

**Response fields:** `tags`

[Source](https://ziptwig.github.io/api/tags)
