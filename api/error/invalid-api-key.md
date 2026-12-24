# Invalid API key

**Type:** `https://ziptwig.org/api/error/invalid-api-key`

**HTTP status:** `401` Unauthorized

The key was not accepted. It may be wrong, disabled or expired. Single-step shortening also rejects duplicate or malformed `apiKey` parameters.

## What to do

Check that you have a current key for this instance. Follow the [authentication instructions](https://ziptwig.github.io/api/#authentication) and send exactly one credential in the required location. Prefer the POST endpoint so the key stays out of the URL.

[All API problem types](https://ziptwig.github.io/api/error/)

[Source](https://ziptwig.github.io/api/error/invalid-api-key)
