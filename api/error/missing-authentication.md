# Invalid authorization

**Type:** `https://ziptwig.org/api/error/missing-authentication`

**HTTP status:** `401` Unauthorized

The API did not receive a non-empty credential in the required location. The problem names either `expectedHeaders` or the expected query `param`.

## What to do

Send `X-Api-Key` on management requests. Single-step shortening under `/rest/v1`, `/rest/v2` or `/rest/v3` requires the `apiKey` query parameter instead, for both GET and HEAD. See [authentication](https://ziptwig.github.io/api/#authentication).

[All API problem types](https://ziptwig.github.io/api/error/)

[Source](https://ziptwig.github.io/api/error/missing-authentication)
