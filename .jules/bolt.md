## 2026-04-19 - Promise Caching for Duplicate API Calls
**Learning:** In-memory caching for concurrent asynchronous operations must cache the Promise itself, not the resolved value, to prevent duplicate requests while the first request is still in flight. Negative results should be cached to avoid retrying unresolvable resources, but transient errors (Promise rejections/catches) should trigger eviction.
**Action:** Implement Promise caching with `.delete()` in the `catch` block for external API calls, especially when lists of items might trigger concurrent duplicate fetches.
