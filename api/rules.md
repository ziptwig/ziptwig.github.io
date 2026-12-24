# Redirect rules

Read or replace the ordered redirect rules for a short link.

Examples use the [local setup](https://ziptwig.github.io/guide/getting-started). See [base URLs and authentication](https://ziptwig.github.io/api/#base-url) for other deployments.

## List short URL redirect rules

**GET** `/rest/v3/short-urls/{shortCode}/redirect-rules`

**Access:** `X-Api-Key` header

```sh
printf 'X-Api-Key: %s\n' "$API_KEY" | \
  curl -H @- "$DEFAULT_ORIGIN/rest/v3/short-urls/article/redirect-rules"
```

| Parameter                   | Value  |
| --------------------------- | ------ |
| `shortCode` path · required | string |
| `domain` query · optional   | string |

**HTTP statuses:** `200` OK, `401` Unauthorized, `404` Not Found

**Response fields:** `defaultLongUrl`, `redirectRules`

## Set short URL redirect rules

**POST** `/rest/v3/short-urls/{shortCode}/redirect-rules`

**Access:** `X-Api-Key` header

Replaces every rule. An empty list or omitted `redirectRules` clears them. ZipTwig also accepts PATCH with the same body and response. See [rule syntax and priority](https://ziptwig.github.io/guide/links#route-a-campaign-to-another-destination).

| Parameter                       | Value            |
| ------------------------------- | ---------------- |
| `shortCode` path · required     | string           |
| `domain` query · optional       | string           |
| `redirectRules` JSON · optional | array of objects |

**HTTP statuses:** `200` OK, `400` Bad Request, `401` Unauthorized, `404` Not Found, `413` Payload Too Large

**Response fields:** `defaultLongUrl`, `redirectRules`

[Source](https://ziptwig.github.io/api/rules)
