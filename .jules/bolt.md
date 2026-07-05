## 2024-05-19 - [Cache Promises, Not Just Values]
**Learning:** When caching asynchronous operations like API calls that can be invoked concurrently, caching the resolved value isn't enough to prevent duplicate network requests.
**Action:** Always cache the `Promise` itself immediately upon creation so concurrent callers wait on the same network request, and properly handle transient errors by evicting the promise from the cache.
