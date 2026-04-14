## 2024-04-14 - [Cache Promises, Not Just Values]
**Learning:** When fetching data for lists (like product images by barcode), components might mount and trigger requests simultaneously before the first one completes. Simple value caching (caching after resolution) fails here, resulting in N duplicate network requests for the same item.
**Action:** Always cache the `Promise` itself immediately upon request initiation. Subsequent concurrent requests will await the same Promise instead of firing duplicate network calls.
