
## 2026-06-06 - Caching OpenFoodFacts API 404 Responses
**Learning:** The OpenFoodFacts API returns a 404 status code when a product barcode is not found. Initially, one might treat any non-200 response as a transient error and avoid caching it. However, in this application, repeatedly hitting the API for an invalid/missing barcode causes unnecessary network overhead.
**Action:** When implementing in-memory caching for `Promise`-based asynchronous network requests to external APIs like OpenFoodFacts, treat 404 responses as valid negative results and explicitly cache the `null` result, but continue to evict the cache for other error types to allow future retries.
