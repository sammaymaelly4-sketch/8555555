
## 2024-05-18 - Caching Async Promises in Duplicated Codebase
**Learning:** Due to identical duplication of core catalog functions (`resolveImage`) across `App.jsx` and `Login.jsx`, caching implementations must be applied to both files simultaneously. When caching external API calls that return 404s for missing products (like OpenFoodFacts), cache the negative result to prevent repeated requests, but evict the promise on transient errors to allow retries. Caching the Promise itself prevents duplicate concurrent network requests.
**Action:** Always apply logic changes to both `App.jsx` and `Login.jsx` to ensure consistency. Cache Promises and handle both expected negative results (404s) and transient errors correctly.
