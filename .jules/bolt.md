## 2024-05-24 - Promise Caching for External APIs
**Learning:** When multiple components try to resolve the same external asset (like product images via a barcode API) simultaneously, caching only the resolved value still allows redundant in-flight network requests.
**Action:** Implement in-memory caching of the `Promise` itself rather than just the result. Ensure that negative results (like 404s) are cached to prevent repeated requests for missing assets, but evict the promise on transient network errors (using try/catch) to allow future retries.
