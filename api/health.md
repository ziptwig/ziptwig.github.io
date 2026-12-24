# Health

Check whether ZipTwig and its database are ready to serve requests.

Examples use the [local setup](https://ziptwig.github.io/guide/getting-started). See [base URLs and authentication](https://ziptwig.github.io/api/#base-url) for other deployments.

## Check readiness

**GET** `/rest/health`

**Access:** Public

The service returns `application/health+json`, including `status`, `version`, `shlinkVersion` and `links`. A ready database and default domain yield `200` with `status: "pass"`; a failed check yields `503` with `status: "fail"`. The versioned health paths (`/rest/v1/health`, `/rest/v2/health` and `/rest/v3/health`) also work.

```sh
curl -i "$DEFAULT_ORIGIN/rest/health"
```

**HTTP statuses:** `200` OK, `503` Service Unavailable

**Response fields:** `status`, `version`, `links`

[Source](https://ziptwig.github.io/api/health)
