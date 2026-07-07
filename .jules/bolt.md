
## 2024-05-18 - [Promise Caching for Concurrent Requests]
**Learning:** In applications making identical external API requests concurrently (e.g., fetching product images during rendering), caching the resolved value isn't enough; duplicate requests will still fire.
**Action:** Always cache the `Promise` itself immediately upon creation so concurrent callers await the same network request. Ensure negative results (like 404s) are cached to avoid hammering the API for missing data, but evict the promise on transient errors to allow retry.
