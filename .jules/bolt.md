## 2024-05-24 - Promise Caching for OpenFoodFacts API
**Learning:** The OpenFoodFacts API can be called concurrently for the same barcode during renders. Also, it returns a 404 when a product barcode is not found.
**Action:** Cache the `Promise` rather than the resolved value to prevent duplicate network requests. Additionally, cache negative results (like the 404s mapped to `null`) to prevent repeated requests for missing resources, but evict the promise from the cache on transient network errors to allow future retries.
