## 2024-04-12 - Prevent redundant API requests in list renders
**Learning:** When fetching resources (like images) asynchronously during React component rendering in a list, concurrent renders can trigger duplicate network requests for the same item before the first request finishes. Caching only the resolved value still allows the duplicate requests to fire.
**Action:** Always cache the `Promise` itself rather than the resolved result. This ensures subsequent concurrent requests wait for the original network call instead of triggering their own.
