# Mwima Edrine — Portfolio

Personal portfolio built with Vite, React, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Editing content

All site content lives in `src/content.json` — profile, bio, stats, skills, projects, experience, and contact copy. There are two ways to edit it:

### 1. In the browser (no code)

1. Open the admin editor: `/#/admin` (there is an "Admin" link in the footer).
2. Sign in with the password from `.env` (`VITE_ADMIN_PASSWORD`). The default is `edrine2026` — change it.
3. Edit any tab and click **Save changes**. Changes are stored in your browser immediately.
4. **To publish for everyone:** click **Export content.json**, replace `src/content.json` with the downloaded file, then rebuild/redeploy.

Notes:

- **Direct delivery (optional):** the contact form can send messages straight from the site — no app switching. Add two free keys in the admin editor (About & Contact → Message delivery):
  - **Email:** get a free access key at [web3forms.com](https://web3forms.com) → `Web3Forms access key`.
  - **WhatsApp:** from `0743 034 372`, message "I allow callmebot to send me messages" to +34 644 51 95 23 on WhatsApp; CallMeBot replies with an API key → `CallMeBot API key`.
  - Save, then **Export content.json** → replace `src/content.json` → redeploy.
  - Without keys, the buttons fall back to opening `wa.me` / the visitor's mail app.
  - These keys are public in the shipped site (anyone could trigger a message), so treat them as spam-susceptible but low-risk.
- Phone numbers and the WhatsApp number are editable in the admin Profile tab (WhatsApp must be digits only, with country code, e.g. `256743034372`).
- The login is a convenience gate, not real security — it is a static site and the password ships in the bundle. It only protects the editor UI from casual visitors.
- "Reset to file defaults" discards local edits and goes back to `src/content.json`.
- The first project in the list is the featured wide card; use ↑/↓ to reorder.

### 2. By editing files

- `src/content.json` — all text and data.
- `src/content.ts` — types, plus the project cover image map (`projectImages`).
- Project screenshots: `src/assets/projects/*.jpg`; add a new file and register a key in `src/content.ts` to use it.
- Project gradient accents: use one of the presets listed in `src/admin/Admin.tsx` (they are Tailwind classes and must exist in the build).

## Scripts

```bash
npm run dev      # start dev server
npm run build    # type-check and build for production
npm run preview  # preview the production build
npm run lint     # lint with oxlint
```
