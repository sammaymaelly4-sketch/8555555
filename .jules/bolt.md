## 2024-05-14 - Redundant OpenFoodFacts API Requests
**Learning:** `resolveImage` relies on OpenFoodFacts and is called repeatedly for the same product barcodes, leading to redundant network calls and slower image loading. Identical catalog functions are duplicated in `App.jsx` and `Login.jsx` due to scrambled file structure.
**Action:** Implemented a simple module-level `Map` cache in both files to immediately return previously resolved image URLs for a barcode, bypassing duplicate `fetch` calls. Ensure optimizations span all identical duplicated files to maintain consistency.
