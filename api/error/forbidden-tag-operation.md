# Forbidden tag operation

**Type:** `https://ziptwig.org/api/error/forbidden-tag-operation`

**HTTP status:** `403` Forbidden

An author-only or domain-scoped key tried to rename or delete tags globally.

## What to do

Use a key without an author or domain restriction to [rename or delete tags](https://ziptwig.github.io/api/tags). To change tags on a link you can edit, [replace the link’s tag list](https://ziptwig.github.io/api/links#operation-editShortUrl) instead.

[All API problem types](https://ziptwig.github.io/api/error/)

[Source](https://ziptwig.github.io/api/error/forbidden-tag-operation)
