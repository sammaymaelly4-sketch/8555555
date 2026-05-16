## 2024-05-16 - [Promise Caching Duplicate Logic]
**Learning:** Found heavily scrambled codebase where core functions like `resolveImage` exist identically in `App.jsx` and `Login.jsx`. Furthermore, the OpenFoodFacts API returns 404 for missing items.
**Action:** When implementing promise caching for external API requests, I must cache negative results (like 404s) as valid results instead of evicting them like transient errors. I must also duplicate my fixes across all scrambled core files for the app to function properly.
