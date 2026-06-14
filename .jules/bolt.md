
## 2024-06-14 - Promise Caching for Concurrent Image Resolution
**Learning:** When fetching image URLs for multiple products concurrently from OpenFoodFacts, duplicate requests are made for the same barcode if components render simultaneously. The API returns 404 for missing products.
**Action:** Cache the Promise itself (not just the resolved value) to prevent duplicate concurrent network requests. Cache 404 negative results (returning null) to avoid repeating requests for missing resources, but evict the promise on transient errors to allow future retries. Applied symmetrically to both App.jsx and Login.jsx due to scrambled codebase structure.
