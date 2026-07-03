## 2024-07-03 - OpenFoodFacts API Response Format
**Learning:** The OpenFoodFacts API resolves images via a nested structure `d?.product?.image_front_url`. Sometimes it responds with a 404 for invalid barcodes, but caching logic should retain these null results to prevent duplicate 404 calls.
**Action:** When implementing caching for `resolveImage`, ensure Promises are cached immediately (so concurrent calls don't make multiple fetches), and 404 responses are treated as valid "null" cache entries, but transient errors should evict the promise from the cache.
