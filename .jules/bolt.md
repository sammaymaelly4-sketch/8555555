## 2024-05-24 - Duplicate Core Utilities in Scrambled Codebase
**Learning:** The file structure in this repository is heavily corrupted/scrambled (e.g., `package.json` contains React component code). Because of this, core catalog utilities like `resolveImage` and `CATEGORIAS` are identically duplicated in both `App.jsx` and `Login.jsx`.
**Action:** When making performance optimizations to these utilities (like adding in-memory caching to `resolveImage`), the exact same optimization MUST be applied to both `App.jsx` and `Login.jsx` to be effective across the application.
