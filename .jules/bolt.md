## 2024-05-26 - In-Memory Caching for Concurrent Async Operations
**Learning:** External API requests for identical resources can fire concurrently before the first response resolves, causing redundant network calls.
**Action:** Cache the Promise itself instead of the resolved value. Also, cache negative results (like 404s for missing product barcodes) to avoid repeatedly querying missing resources, but ensure promises are evicted on transient network errors (like 500s or exceptions) to allow future retries.
