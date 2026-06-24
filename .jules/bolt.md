## 2024-06-24 - Cache Promises instead of resolved values
**Learning:** When making concurrent external API calls for the same resource (e.g., OpenFoodFacts barcode lookups), caching only the resolved value still allows multiple redundant network requests to fire simultaneously.
**Action:** Cache the Promise itself as soon as the request is initiated. Return the cached Promise for subsequent concurrent calls. Evict the Promise on transient network errors, but keep it for negative responses (like 404s) to prevent repeated lookups of missing resources.
