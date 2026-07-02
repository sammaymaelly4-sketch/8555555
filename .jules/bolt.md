
## 2026-07-02 - [Concurrent API Promise Caching]
 **Learning:** Caching the resolved value of an asynchronous operation like an external API call does not prevent duplicate concurrent requests. In this codebase, the external OpenFoodFacts API is called concurrently to resolve images. By caching the `Promise` directly rather than the resolved value, we can multiplex concurrent requests to the same endpoint. Also, 404 results must be cached to prevent repeatedly requesting missing resources, but transient network errors should evict the promise to allow future retries.
 **Action:** Always cache the `Promise` object for concurrent async operations, handle negative caching for expected errors (like 404s), and evict the cache on unexpected transient errors.
