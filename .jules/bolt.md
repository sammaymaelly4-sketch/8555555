## 2024-05-08 - Promise Caching with Negative Hit Handling
**Learning:** OpenFoodFacts API returns a 404 when a product barcode is missing, rather than a 200 with an empty object. When implementing Promise caching, treating a 404 as an exception that evicts the cache causes redundant requests to an endpoint that will continue to 404.
**Action:** Always handle known negative states (like 404s for missing items) as valid results (e.g. `null`) that are successfully cached. Only evict Promises from the cache for transient network failures.
