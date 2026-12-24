# Short URL not found

**Type:** `https://ziptwig.org/api/error/short-url-not-found`

**HTTP status:** `404` Not Found

No short link with the requested code and domain is visible to the API key. This applies to management operations on a link, its rules or its visits; it is not the public redirect’s HTML error page.

## What to do

Use the exact `shortCode` and URL-encode it in the path. For a custom domain, pass its hostname and any non-default port in `domain`. For a default-domain link, omit `domain`. Use [List short links](https://ziptwig.github.io/api/links#operation-listShortUrls) to confirm that the key can see the link.

[All API problem types](https://ziptwig.github.io/api/error/)

[Source](https://ziptwig.github.io/api/error/short-url-not-found)
