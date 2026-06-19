## 2024-05-15 - Promise Caching for Concurrent API Calls
**Learning:** In-memory caching for asynchronous operations invoked concurrently must cache the `Promise` rather than the resolved value to prevent duplicate network requests while waiting for the first request to resolve. Negative results (e.g. 404s) should be cached, but the promise should be evicted on transient network errors.
**Action:** When implementing an in-memory cache for external APIs (like OpenFoodFacts), cache the pending Promise and remove it from the cache inside the catch block on network errors.
