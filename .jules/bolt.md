## 2026-04-13 - [Promise Caching for Concurrent Requests]
 **Learning:** [When multiple components request the same external resource simultaneously during list rendering, waiting to cache the resolved value leads to duplicate network requests.]
 **Action:** [Cache the Promise immediately upon creation to ensure all concurrent callers await the same network request.]
