# MedAssist SA (standalone rebuild)

A South African healthcare companion app: emergency info, PMB eligibility guidance,
symptom triage, ICD-10 lookup, medical history and medications — all running
independently, no Base44 account or backend required.

## Why this exists

The original (`care-bridge-sa.base44.app`) is hosted on Base44, a platform that
compiles its apps to a private bundle with no public source and no API for
extracting code. I couldn't read or copy its actual implementation — what
follows is a fresh build that reproduces its **feature set** (the eleven
pages listed in its sitemap) as ordinary React, so you own the code and can
run, host, or extend it anywhere.

## Stack

- React 18 + React Router (HashRouter, so it works on any static host)
- Vite build
- Tailwind CSS, custom design tokens (see `tailwind.config.js`)
- **No backend.** All data (profile, contacts, medications, history) is
  stored in `localStorage` via `src/lib/store.js`. Nothing leaves the device.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

## Deploying

`npm run build` produces a static `dist/` folder — drop it on Vercel,
Netlify, GitHub Pages, or any static host. No environment variables or
server needed.

## Structure

```
src/
  lib/
    store.js            localStorage data layer (profile, contacts, meds, history)
    pmbData.js           PMB / Chronic Disease List reference data
    icd10Data.js         sample ICD-10 codes (24 common entries)
    symptomData.js       symptom -> triage level rules
    emergencyNumbers.js  SA emergency line reference
  components/ui.jsx      shared Card / Field / Button / Badge primitives
  pages/                 one file per route
  App.jsx                shell, nav, the SOS emergency-mode button
```

## Notes on the modules

- **PMB Checker** — reference data based on the Medical Schemes Act 131 of
  1998, Annexure A (26 CDL conditions, DTPs, emergency conditions). It's a
  lookup aid, not a scheme's official adjudication.
- **Symptom Checker** — a transparent, rules-based triage (not a diagnostic
  algorithm). Swap `src/lib/symptomData.js` for a licensed triage system
  (e.g. SATS) if you need clinical-grade logic.
- **ICD-10 Lookup** — ships with ~24 common codes for offline demo purposes.
  For full coverage, import the WHO or NDOH ICD-10 CSV and load it the same
  way (`ICD10_SAMPLE` array shape).
- **Emergency Mode** — the app's signature screen: one tap from anywhere via
  the floating SOS button, shows critical profile info + emergency contacts
  + top three response numbers with no extra taps.

## Extending with a real backend

If you outgrow localStorage (e.g. want data synced across devices), replace
the functions in `src/lib/store.js` with calls to your own API — the rest of
the app only talks to that module, so no other files need to change. Node/
Express + SQLite (like your EMLearn stack) or a hosted Postgres via Supabase
would both drop in cleanly.

## Disclaimer

This app provides general information only and is not a substitute for
professional medical advice, diagnosis, or treatment. In a medical emergency,
call 10177 or 112 immediately.
