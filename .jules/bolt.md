## 2025-01-20 - [Redundant API Calls in Image Resolution]
**Learning:** `resolveImage` performs identical API calls for the same barcodes without caching, leading to redundant network requests when items re-render or appear multiple times across components.
**Action:** Implement an in-memory cache (`Map`) for resolved barcodes to prevent duplicate API requests for the same product image.