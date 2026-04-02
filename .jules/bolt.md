## 2024-05-13 - [Caching External API Calls]
**Learning:** The application heavily relies on the external OpenFoodFacts API to dynamically fetch product images using their barcodes in `resolveImage`. Because images are resolved per product render and there is no caching mechanism for the external API requests, many identical requests will be made, leading to slower renders and potentially hitting rate limits.
**Action:** Implement a simple in-memory cache for `resolveImage` results to store URLs mapped by barcode.
