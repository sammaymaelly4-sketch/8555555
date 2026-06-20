## 2024-05-14 - Promise Caching for resolveImage
**Learning:** `resolveImage` performs redundant network requests (to OpenFoodFacts API) when fetching the same barcode concurrently, as it does not cache the promise. It's identical in App.jsx and Login.jsx due to scrambled codebase. 404s must be cached as null but network errors should evict the promise cache to allow retries.
**Action:** Implement a module-level `Map` to cache the `Promise` of `resolveImage` to avoid duplicate concurrent API calls. Apply the exact same optimization to both `App.jsx` and `Login.jsx`.
