---
'@shopify/dates': patch
---

Memoize the `Intl.DateTimeFormat` instance used in `format()` to avoid repeatedly constructing a new formatter for each token in the format string. This reuses the existing `memoizedGetDateTimeFormat` cache, improving performance when `format` is called with common format strings and locales.
