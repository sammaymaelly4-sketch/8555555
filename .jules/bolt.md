## 2024-06-25 - Caching Promise instead of resolved value
**Learning:** For resolving external images with concurrent fetch calls, caching the Promise prevents duplicate network calls during the pending state. Also, caching 404s/negatives avoids retrying missing barcodes unnecessarily.
**Action:** Always implement Promise-based caches for async resolution functions called concurrently.
