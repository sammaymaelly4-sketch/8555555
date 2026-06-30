
## 2024-05-24 - Promise Caching for External API Calls
**Learning:** When implementing in-memory caching for asynchronous operations (like external API calls) invoked concurrently, cache the `Promise` rather than the resolved value to prevent duplicate network requests. Additionally, cache negative results (e.g., `null`) to prevent repeated requests for missing resources, but evict the promise from the cache on transient network errors to allow future retries.
**Action:** Always cache the Promise immediately before awaiting it when fetching data to avoid concurrent identical requests, and handle both 404s (cache null) and network errors (delete from cache).
