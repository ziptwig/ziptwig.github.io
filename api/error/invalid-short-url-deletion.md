# Cannot delete short URL

**Type:** `https://ziptwig.org/api/error/invalid-short-url-deletion`

**HTTP status:** `422` Unprocessable Entity

The link has reached or exceeded the configured visit threshold. The response includes `shortCode`, `threshold`, and `domain` if applicable.

## What to do

Leave the link in place if its address must stay valid, or ask the operator to review the [deletion threshold](https://ziptwig.github.io/deploy/configuration#short-codes-and-redirects) before retrying. Changing the server-wide threshold affects other links too.

[All API problem types](https://ziptwig.github.io/api/error/)

[Source](https://ziptwig.github.io/api/error/invalid-short-url-deletion)
