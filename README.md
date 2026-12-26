# Saffron & Hearth

Neighborhood wood-fired & Himalayan kitchen storefront with live ordering, table reservations, catering proposals, an Admin Portal, Firebase Authentication, and Cloud Firestore database support.

## Documentation

- **Database schema, collections, rules & setup guide:** [`docs/DATABASE.md`](docs/DATABASE.md)
- **Machine-readable Firestore blueprint:** [`firebase-blueprint.json`](firebase-blueprint.json)
- **Firestore security rules:** [`firestore.rules`](firestore.rules)
- **Security invariants & attack matrix:** [`security_spec.md`](security_spec.md)

## Quick Start

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:3000`. Use `#admin` to open the Admin Portal.

## Scripts

- `npm run dev` — Run full-stack Express + Vite dev server (`server.ts`)
- `npm run build` — Build static production bundle into `dist/` (uses relative base `./` for GitHub Pages)
- `npm run start` — Start production Express server (`node server.ts`)
- `npm run lint` — Type-check with `tsc --noEmit`
- `npx tsx --test src/utils/*.test.ts` — Run unit tests (pricing, reservations, auth, email, and Firestore schema validators)

## Environment Variables

See [`.env.example`](.env.example) for optional server-side variables:
- `ADMIN_USERNAME` / `ADMIN_PASSWORD` — Admin Portal server credentials (optional; claim in UI if unset)
- `GMAIL_USER` / `GMAIL_APP_PASSWORD` — Optional Gmail SMTP alerts sent when users sign in
- `VITE_GOOGLE_MAPS_API_KEY` — Optional Google Maps key for live delivery location verification

## Deployment

- **GitHub Pages:** Managed by [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) (ensure *Settings → Pages → Build and deployment → Source* is set to **GitHub Actions**). Static builds automatically fall back to `localStorage` and Firebase Firestore when the Express server isn't running.
- **Full-Stack Node.js:** Run `npm run build` and `npm run start`. Local state snapshots are stored atomically in `/data/store.json` (gitignored).
