# Mercure

Request credentials for a private Mercure event stream.

Examples use the [local setup](https://ziptwig.github.io/guide/getting-started). See [base URLs and authentication](https://ziptwig.github.io/api/#base-url) for other deployments.

## Get a subscription token

**GET** `/rest/v3/mercure-info`

**Access:** `X-Api-Key` header

Read the subscriber credential from `token`, not the upstream schema’s `jwt`. A configured hub refuses restricted keys with a [403 problem](https://ziptwig.github.io/api/error/forbidden). Without a hub, expect a [501 problem](https://ziptwig.github.io/api/error/mercure-not-configured). See [live updates](https://ziptwig.github.io/guide/analytics#subscribe-to-live-updates-with-mercure).

**HTTP statuses:** `200` OK, `401` Unauthorized, `403` Forbidden, `501` Not Implemented

**Response fields:** `mercureHubUrl`, `token`, `jwtExpiration`, `version`

[Source](https://ziptwig.github.io/api/mercure)
