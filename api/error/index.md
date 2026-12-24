# API problem types

When a response contains a problem document, use its `type` URI and HTTP status to handle the error. The `title` and `detail` are for people, not for matching in client code. These links document the types; they are not endpoints on your ZipTwig instance.

Send `Accept: application/json` to receive `application/problem+json`. Negotiated problems can also return `application/problem+xml`. The table shows the statuses for responses that contain the listed `type`.

If negotiation falls back to plain text, the response has no `type`. That fallback preserves `401`, `403`, `413` and `400` for `invalid-data`; other negotiated problems fall back to `500`.

| Type                                                                                         | HTTP status | Title                              |
| -------------------------------------------------------------------------------------------- | ----------- | ---------------------------------- |
| [domain-not-found](https://ziptwig.github.io/api/error/domain-not-found)                     | 404         | Domain not found                   |
| [forbidden](https://ziptwig.github.io/api/error/forbidden)                                   | 403         | Forbidden                          |
| [forbidden-tag-operation](https://ziptwig.github.io/api/error/forbidden-tag-operation)       | 403         | Forbidden tag operation            |
| [internal-server-error](https://ziptwig.github.io/api/error/internal-server-error)           | 500         | Internal Server Error              |
| [invalid-api-key](https://ziptwig.github.io/api/error/invalid-api-key)                       | 401         | Invalid API key                    |
| [invalid-data](https://ziptwig.github.io/api/error/invalid-data)                             | 400         | Invalid data                       |
| [invalid-short-url-deletion](https://ziptwig.github.io/api/error/invalid-short-url-deletion) | 422         | Cannot delete short URL            |
| [malformed-request-body](https://ziptwig.github.io/api/error/malformed-request-body)         | 400         | Malformed request body             |
| [mercure-not-configured](https://ziptwig.github.io/api/error/mercure-not-configured)         | 501         | Mercure integration not configured |
| [missing-authentication](https://ziptwig.github.io/api/error/missing-authentication)         | 401         | Invalid authorization              |
| [non-unique-slug](https://ziptwig.github.io/api/error/non-unique-slug)                       | 400         | Invalid custom slug                |
| [not-found](https://ziptwig.github.io/api/error/not-found)                                   | 404         | Not Found                          |
| [payload-too-large](https://ziptwig.github.io/api/error/payload-too-large)                   | 413         | Payload Too Large                  |
| [short-url-not-found](https://ziptwig.github.io/api/error/short-url-not-found)               | 404         | Short URL not found                |
| [tag-conflict](https://ziptwig.github.io/api/error/tag-conflict)                             | 409         | Tag conflict                       |
| [tag-not-found](https://ziptwig.github.io/api/error/tag-not-found)                           | 404         | Tag not found                      |

A public redirect can return HTML, readiness uses `application/health+json`, and an ingress or proxy can generate its own errors. Do not assume every `4xx` or `5xx` contains a problem document. See the [HTTP API reference](https://ziptwig.github.io/api/) for response formats and operation details.

[Source](https://ziptwig.github.io/api/error/)
