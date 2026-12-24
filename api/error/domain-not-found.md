# Domain not found

**Type:** `https://ziptwig.org/api/error/domain-not-found`

**HTTP status:** `404` Not Found

The domain in a visit report is unknown, invalid or not visible to the API key. Updating fallback redirects can also return this problem when a domain-scoped key targets a different domain. The `authority` field identifies the requested domain.

## What to do

Use [List domains](https://ziptwig.github.io/api/domains#operation-listDomains) to find a hostname visible to your key. For the default domain’s report, use `DEFAULT`; for a fallback update, send the domain’s actual hostname, with its port if needed. If the key cannot access that domain, use an authorized key.

[All API problem types](https://ziptwig.github.io/api/error/)

[Source](https://ziptwig.github.io/api/error/domain-not-found)
