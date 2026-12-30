# NEXORA — Design. Develop. Elevate.

A multi-page luxury web development agency website built with React, TypeScript, Vite, Tailwind CSS, React Router, and **Firebase** (Cloud Firestore, Firebase Authentication with Google Login, and Firebase Storage).

## Routes

- `/` — Home (Editorial hero, concept work showcase, capabilities, standards, process, templates, CTA)
- `/services` — Detailed view of all 8 agency services with feature lists, demo links, and quote buttons
- `/work` — Filterable portfolio gallery of published demo / concept projects
- `/work/:slug` — Individual project concept brief and showcase
- `/templates` — Searchable, filterable library of 16 website template concepts across 5 category groups
- `/templates/:slug/preview` — Standalone interactive multi-section website preview with Desktop/Tablet/Mobile switcher
- `/about` — Agency philosophy, engineering approach, quality standards, and workflow
- `/contact` — Direct contact details and validated enquiry form
- `/request-quote` — Quote request page supporting `?template=` and `?service=` URL pre-population
- `/admin` — Standalone private admin dashboard protected by Firebase Google Authentication and Firestore Security Rules (not linked in public navigation)

## Project Structure

```text
├── public/
│   ├── _headers                 # Cloudflare Pages security headers
│   └── _redirects               # Cloudflare Pages SPA fallback routing
├── firebase-applet-config.json  # Web Firebase client configuration (safe for client)
├── firebase-blueprint.json      # Schema blueprint synchronized with firestore.rules
├── firestore.rules              # Hardened Cloud Firestore Security Rules
├── security_spec.md             # Security invariants & test attack payloads
├── src/
│   ├── assets/images/           # Generated high-resolution editorial visuals
│   ├── components/
│   │   ├── EnquiryForm.tsx      # Validated enquiry & quote form saving to Firestore
│   │   ├── ErrorBoundary.tsx    # Graceful runtime & Firestore permission boundary
│   │   ├── Layout.tsx           # Shared header, compact mobile menu, editorial footer
│   │   ├── PageSEO.tsx          # Per-route document title, meta tags, canonical URL
│   │   ├── Reveal.tsx           # Reduced-motion-aware scroll reveal
│   │   └── TemplateVisualCard.tsx
│   ├── context/
│   │   └── StoreContext.tsx     # Firebase Auth, Firestore CRUD, Storage uploads
│   ├── data/
│   │   ├── seedData.ts          # Starter concept projects & 16 website templates
│   │   └── servicesData.ts      # All 8 agency services
│   ├── lib/
│   │   ├── config.ts            # Fallback contact details & URL safety helpers
│   │   └── firebase.ts          # Firebase SDK init, explicit databaseId, error logger
│   ├── pages/
│   │   ├── AboutPage.tsx
│   │   ├── AdminPage.tsx        # Standalone admin portal (Google Sign-In + CRUD)
│   │   ├── ContactPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── NotFoundPage.tsx
│   │   ├── ProjectDetailPage.tsx
│   │   ├── RequestQuotePage.tsx
│   │   ├── ServicesPage.tsx
│   │   ├── TemplatePreviewPage.tsx
│   │   ├── TemplatesPage.tsx
│   │   └── WorkPage.tsx
│   ├── types/index.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── index.html
├── package.json
└── vite.config.ts
```

## Installation

```bash
npm install
cp .env.example .env
npm run dev
```

## Firebase Collections & Security Rules Overview

All 5 collections are enforced by `firestore.rules` (default-deny catch-all, strict field allowlists, server timestamps, size limits, and email-verified admin RBAC):

- `projects/{projectId}` — Public read only when `isPublished == true`. Create/update/delete strictly restricted to verified admins.
- `templates/{templateId}` — Public read only when `isActive == true`. Create/update/delete strictly restricted to verified admins.
- `enquiries/{enquiryId}` — Private customer PII. Public `create` only (strictly validated with `status == 'New'`). Read/update/delete strictly restricted to verified admins.
- `adminUsers/{userId}` — Allowlist of authorized administrator UIDs. Self-read allowed for own UID; list/create/update/delete strictly restricted to verified admins.
- `siteSettings/{settingId}` — Public `get` allowed on `global`; updates strictly restricted to verified admins.

> Never place Firebase Admin SDK credentials or service account private keys in frontend code or `VITE_*` variables.

## First-Time Admin Setup

1. Navigate directly to `/admin` in your browser.
2. Click **Continue with Google** and sign in with the authorized owner Google account.
3. Click **Seed Starter Data to Firestore** in the top bar (one-time action) to populate `projects`, `templates`, and `siteSettings/global` in Firestore.
4. (Optional) To enable direct file uploads in the admin image picker, open **Firebase Console → Storage → Rules** and paste the Storage rules shown under **Admin → Firebase**. You can also paste any HTTPS image URL directly.
5. (Optional) To grant another team member admin access, sign them in once to obtain their Firebase Auth UID, then add their UID and verified Google email under **Admin → Admin Users**.

## Environment Variables (`.env.example`)

Optional public fallback settings (overridden by live values edited in **Admin → Site Settings**):

- `VITE_CONTACT_EMAIL` — Fallback public agency contact email
- `VITE_WHATSAPP_NUMBER` — Fallback WhatsApp number in international digits (e.g. `919876543210`)
- `VITE_CONTACT_LOCATION` — Fallback studio location text
- `VITE_SITE_URL` — Production site URL

## Cloudflare Pages Deployment

1. Push this repository to GitHub or GitLab.
2. In Cloudflare Dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**.
3. Configure build settings:
   - Framework preset: `Vite`
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Add your optional `VITE_*` fallback environment variables under **Settings → Environment variables**.
5. Ensure your deployed domain is added to **Firebase Console → Authentication → Settings → Authorized domains** so Google Sign-In works on `/admin`.
6. Deploy. `public/_redirects` automatically ensures direct URL refreshes resolve cleanly to `index.html`.
