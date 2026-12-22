# Synapse '26

The official codebase for the Synapse 2026 Website.

## DA Ka Tyohaar 

### Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

### Overview

A Next.js web application powering the Synapse 2026 website. The public-facing pages preserve the frontend experience and use local display content.

**Key goals:** present event information and retain the website's visual experience without requiring a configured database.

**Tech stack (high level):** Next.js, React, Tailwind CSS, GSAP, React Three Fiber, and TypeScript.

### Contents of this README
- **Overview:** project purpose and features
- **Repository structure:** high-level folder map
- **Local setup:** prerequisites, install, run
- **Environment:** required env variables (non-secret guidance)
- **Development & build:** scripts and commands
- **Deployment & notes:** tips for production
- **Contributing & license**

**Project status:** actively used for Synapse 2026 event site and admin workflows.

### Quick Start

1. Install dependencies:

```bash
npm install
```

2. Start local development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts
- **dev**: runs the app in development mode (`next dev`)
- **build**: builds the production app (`next build`)
- **start**: runs the built app (`next start`)
- **lint**: runs ESLint across the project

See `package.json` for the exact script definitions.

### Repository Structure (high level)

- `app/` — Next.js App Router pages and layouts for the public site and admin sections
- `components/` — shared React components (UI, admin, pages, and utilities)
- `components/admin/` — admin-specific components and guards
- `hooks/` — custom React hooks (e.g. `useAuth`)
- `lib/` — helper libraries (e.g. `checkAdmin`, `cors`, `utils`)
- `lib/localEvents.ts` and `lib/localArtists.ts` — local display content used by public pages
- `public/` — static assets (fonts, images)
- `styles/` — global design tokens and Tailwind configuration
- `types/` — shared TypeScript types
- `app/api/` — legacy backend routes; backend-dependent operations are not part of the frontend-only setup

This repository follows a conventional Next.js layout with App Router routing and server/client components. The `admin` subtree contains routes and components used for administrative workflows (managing events, artists, sponsors, users, etc.).

### Development Notes

- Recommended Node.js: 18 or newer.
- Package manager: `npm` is used in examples; `pnpm` or `yarn` can also be used.
- TypeScript is enabled; ensure your editor picks up the workspace `tsconfig.json`.

### Environment Variables

The public-facing website runs without a `.env.local` file or Supabase credentials. Event, artist, timeline, merchandise, and accommodation display content is provided locally by the frontend.

### Authentication and Admin

- Auth flows are implemented under `app/auth` and `app/admin`. The `components/admin/AdminAuthGuard.tsx` component controls protected admin routes.
- `lib/checkAdmin.ts` contains helper logic for server-side admin checks.

### Styling and Assets

- Tailwind CSS is used for styling. Custom tokens live in `styles/design-tokens.css` and `tailwind.config.js`.
- Static images and fonts are in `public/` organized by domain (home, events, merch, sponsors, etc.).

Authentication, registration, booking, analytics, and admin data operations require backend services and are not available in the frontend-only setup.

### Third-party Libraries

- GSAP and `react-three` libraries for animations and 3D visuals

### Building for Production

1. Create a production build:

```bash
npm run build
```

2. Start the production server (after build):

```bash
npm start
```

### Deployment

- The project is compatible with Vercel (Next.js recommended), Netlify, or other Node.js hosts.
- No backend secrets are required for the frontend-only site.

### Contributing

- Fork the repo and open pull requests for changes.
- Keep UI and behavior consistent with existing components in `components/`.
- Run `npm run lint` and fix lint errors before submitting PRs.

### Maintainers & Contact

- Project maintainers and event leads typically manage this repo. For questions about deployment or admin access, contact the Synapse Commitee (contact details not stored in repo).

### License

- See the `LICENSE` file at the repository root for license details.

### Files to Review First

- `app/layout.tsx` — application-level layout and providers
- `app/page.tsx` — public home page entry
- `app/admin/layout.tsx` — admin-specific layout and middleware
- `utils/supabase/` — Supabase client and server helpers
---
