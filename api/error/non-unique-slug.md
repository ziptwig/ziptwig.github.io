# Invalid custom slug

**Type:** `https://ziptwig.org/api/error/non-unique-slug`

**HTTP status:** `400` Bad Request

A short link on the same domain already uses the requested custom slug. The response includes `customSlug` and, for a custom domain, `domain`.

## What to do

In the [create request](https://ziptwig.github.io/api/links#operation-createShortUrl), change `customSlug` or omit it to let ZipTwig generate the code. If you meant to change the existing link, use the [edit endpoint](https://ziptwig.github.io/api/links#operation-editShortUrl).

[All API problem types](https://ziptwig.github.io/api/error/)

[Source](https://ziptwig.github.io/api/error/non-unique-slug)
