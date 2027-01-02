# Class XII CS Interactive PYQ Studio — Drop-In Integration

1. Extract this ZIP directly into your `class12cbse` project root. It creates:
   - `src/types/pyq-cs12.ts`
   - `src/pages/Class12CsPyqStudio.tsx`
   - `src/components/pyq-cs12/` (`McqCard.tsx`, `PythonDryRunLab.tsx`, `SpotErrorDiffLab.tsx`, `LiveSqlLab.tsx`, `NetworkCaseStudyLab.tsx`, `MarkingSchemeDrawer.tsx`)

2. Wire the route in your React Router (`src/App.tsx`):

```tsx
import Class12CsPyqStudio from './pages/Class12CsPyqStudio';

// Inside <Routes>:
<Route
  path="/pyq-bank/class-12-computer-science"
  element={<Class12CsPyqStudio />}
/>
```

3. Zero extra `npm install` required:
   - Uses standard React, TypeScript, and Tailwind CSS classes.
   - `LiveSqlLab.tsx` lazy-loads `sql.js` (SQLite WASM) from jsDelivr CDN on first click of **Run SQL**.
   - Reads your verified dataset directly from `/pyq-cs12/manifest.json` and `/pyq-cs12/ch01..ch08.json`.
