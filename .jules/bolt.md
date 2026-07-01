
## 2024-05-24 - [Promise Caching for Concurrent Requests]
**Learning:** When implementing in-memory caching for asynchronous operations (like external API calls) invoked concurrently by multiple components, caching the `Promise` itself rather than the resolved value prevents duplicate network requests while the initial request is still pending. Additionally, caching expected negative results (e.g., 404s for missing products) prevents repeated failed lookups, but the promise should be evicted on transient network errors.
**Action:** When caching API lookups used heavily in rendering (like `resolveImage`), store the promise immediately upon creation and return it. Ensure 404s resolve to a cacheable value (like `null`), but catch and evict on network failures to allow future retries.
