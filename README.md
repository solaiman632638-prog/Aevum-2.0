# Vitae

DTC landing + waitlist for **Vitae** — Performance Biochemistry drink for peptide-protocol users.

Brand name is locked in `src/brand.ts`.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build   # production build → dist/
npm run preview # serve the production build
```

## Stack

Vite + React + TypeScript. Waitlist emails persist in `localStorage` for the demo; wire `Waitlist.tsx` to your ESP/API when ready.
