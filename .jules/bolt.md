## 2026-06-11 - [Cache Promise instead of Value for API]
**Learning:** [When implementing in-memory caching for asynchronous operations invoked concurrently, cache the Promise rather than the resolved value to prevent duplicate network requests. Treat a 404 status as a valid negative result (e.g., returning null) to be cached, rather than a transient network error.]
**Action:** [Implement Promise caching, resolve missing resources as cached null values, and only evict the cache on true transient errors so retries can occur.]
