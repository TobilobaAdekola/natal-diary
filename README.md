# Natal Diary

A pregnancy-tracking web app UI, recreated from the Figma frames — React 18 + Vite + Tailwind CSS.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:5173 (the app redirects `/` to `/app`; the auth flow lives under `/auth`).

## Structure

- `src/pages/auth/` — the onboarding flow: Sign in, Sign up, About you, About baby, Recap
- `src/pages/app/` — the app shell (sidebar + topbar) and the six screens: Dashboard, My Journey, Symptoms, Appointments, Resources (Articles), Settings
- `src/components/ui.tsx` — shared Card, Chip, Toggle
- `src/components/icons.tsx` — the inline SVG icon set
- `src/components/Illustration.tsx` — placeholder illustrations (swap for the real Figma exports in `src/assets`)

## Notes

- Brand tokens live in `tailwind.config.js` (brand `#D6226C`, blush, ink, muted, cream).
- Forms are presentational only — wire them to your backend/auth as needed.
- Screens are internally consistent at week 16 of 40.
