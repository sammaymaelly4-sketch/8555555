## 2024-05-24 - [Promise Caching]
 **Learning:** When caching asynchronous external API calls that can be requested concurrently, caching the resolved value isn't enough, you must cache the Promise itself to prevent duplicate network requests. Treat 404 responses as valid negative results to be cached (e.g., `null`), but evict from cache on transient network errors.
 **Action:** Implement an in-memory `Map` that stores the Promise returned by `fetch`. If the `fetch` fails due to network error, delete the key from the `Map` so it can be retried.
