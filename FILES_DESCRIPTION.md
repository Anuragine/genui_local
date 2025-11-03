FILES_DESCRIPTION for GenUI (brief purpose of each file)

This file lists the main files in the repository and a short description of what each one does. It focuses on files present at the project root, client, server, shared, public, and config folders.

Root
-----
- package.json — Project metadata and npm scripts (dev, build, start, test, typecheck). Primary commands for dev/build/start.
- pnpm-lock.yaml — Lockfile for pnpm, pins exact dependency versions used to install reproducibly.
- .npmrc — npm/pnpm configuration (registry, auth, or settings used by installs).
- .gitignore — Files and folders ignored by git (node_modules, dist, etc.).
- README.md — Human-readable setup/run instructions (created earlier).
- AGENTS.md — Project starter documentation included in repo (explains architecture, routing, dev commands).
- .prettierrc — Prettier configuration for code formatting.
- .dockerignore — Files ignored when building Docker images.
- netlify.toml — Netlify deployment configuration (if deploying to Netlify).
- components.json — Auxiliary metadata (likely used by tooling or component catalog).
- .env — Environment variables for local development (used by dotenv). Keep secrets out of version control.
- .builder/ — Build rules used by an internal builder (contains `.mdc` rule files such as deploy-app.mdc and organize-ui.mdc).

Config & Tooling
----------------
- tsconfig.json — TypeScript compiler configuration.
- vite.config.ts — Vite client configuration (dev server, aliases, plugins for the frontend).
- vite.config.server.ts — Vite configuration used to build the server bundle (server-side build config).
- vite.env.d.ts (client/vite-env.d.ts) — Type declarations for Vite’s injected types, used by the client.
- postcss.config.js — PostCSS configuration (used by TailwindCSS and CSS processing).
- tailwind.config.ts — TailwindCSS configuration and theme tokens.

Static & Public
----------------
- index.html — SPA HTML entry for Vite (client entrypoint that loads `client` code).
- public/robots.txt — robots policy for crawlers.
- public/favicon.ico — favicon used by the SPA.
- public/instructions.vtt — Sample VTT file (possibly used for demos or accessibility).
- public/placeholder.svg — Placeholder SVG asset used in UI.

Client (frontend)
------------------
- client/App.tsx — React app root, sets up routes and renders page components.
- client/global.css — Global CSS file (Tailwind imports and custom global styles).
- client/vite-env.d.ts — Vite environment type definitions for the client.

Pages
- client/pages/Index.tsx — Home/index page route component.
- client/pages/NotFound.tsx — 404 route component shown for unmatched routes.

Context & Hooks
- client/context/genui.tsx — Application-level React context and providers (shared state/config for the app).
- client/hooks/use-mobile.tsx — Hook to detect mobile viewport or device.
- client/hooks/use-toast.ts — Hook that wraps the toast/toaster utilities.

UI & Layout Components
- client/components/layout/SiteHeader.tsx — Site header component (top navigation, branding).
- client/components/layout/SiteFooter.tsx — Site footer component (copyright, links).
- client/components/chat/ChatDock.tsx — Chat UI dock component (chat/assistant UI used in demo).

UI primitives (client/components/ui/*)
- accordion.tsx — Reusable Accordion component wrapper.
- alert-dialog.tsx — Modal/alert-dialog wrapper using Radix UI.
- alert.tsx — Inline alert UI component.
- aspect-ratio.tsx — Aspect-ratio helper wrapper.
- avatar.tsx — Avatar UI component.
- badge.tsx — Badge UI component.
- breadcrumb.tsx — Breadcrumb navigation component.
- button.tsx — Styled button component used across the app.
- calendar.tsx — Calendar/date-picker wrapper.
- card.tsx — Card UI container.
- carousel.tsx — Carousel wrapper used for slides.
- chart.tsx — Chart wrapper (likely Recharts integration).
- checkbox.tsx — Checkbox input UI.
- collapsible.tsx — Collapsible content wrapper.
- command.tsx — Command palette / search UI helper.
- context-menu.tsx — Context menu wrapper.
- dialog.tsx — Dialog modal wrapper.
- drawer.tsx — Drawer (slide-over) UI component.
- dropdown-menu.tsx — Dropdown menu wrapper.
- form.tsx — Form helpers and components.
- hover-card.tsx — Hover card UI wrapper.
- input-otp.tsx — One-time-password input component.
- input.tsx — Generic text input component.
- label.tsx — Form label component.
- menubar.tsx — Menubar component wrapper.
- navigation-menu.tsx — Site navigation menu component.
- pagination.tsx — Pagination controls.
- popover.tsx — Popover wrapper component.
- progress.tsx — Progress bar component.
- radio-group.tsx — Radio group input wrapper.
- resizable.tsx — Resizable panels utility.
- scroll-area.tsx — Scroll area wrapper for custom scrollbars.
- select.tsx — Select dropdown input.
- separator.tsx — Visual separator component.
- sheet.tsx — Bottom sheet component wrapper.
- skeleton.tsx — Loading skeleton UI elements.
- slider.tsx — Range slider component.
- sonner.tsx — Integration wrapper for Sonner toast library.
- tabs.tsx — Tabs UI wrapper.
- table.tsx — Table UI wrapper.
- textarea.tsx — Multiline textarea input.
- toast.tsx — Toast component (single toast UI)
- toaster.tsx — Toaster provider to show toast notifications.
- toggle.tsx — Toggle switch input.
- toggle-group.tsx — Group of toggle switches.
- tooltip.tsx — Tooltip wrapper.
- use-toast.ts — Hook used by toast components.
- input-otp.tsx — OTP input (listed earlier) — used for OTP-style inputs.
- carousel.tsx — Carousel component (listed earlier).
- command.tsx — Command palette (listed earlier).

Lib & Tests
- client/lib/utils.ts — Shared frontend utility functions.
- client/lib/utils.spec.ts — Vitest unit tests for utilities.

Server (backend)
-----------------
- server/index.ts — Express server entry used in production and (likely) integrated with Vite dev server during development.
- server/node-build.ts — Helper to bootstrap the Node server build (used when packaging the server in `dist/server`).
- server/routes/demo.ts — Example API route handler (GET /api/demo). Register routes here for server-side endpoints.

Netlify functions
- netlify/functions/api.ts — Example serverless function for Netlify deployments (exposes an API endpoint when deployed on Netlify).

Shared
------
- shared/api.ts — Shared TypeScript types/interfaces used by both client and server (type-safe API contracts).

Build & Misc
------------
- .builder/rules/deploy-app.mdc — Builder rule used by internal tooling to deploy the app.
- .builder/rules/organize-ui.mdc — Builder rule for UI organization tasks.

Other files
-----------
- index.html — Root HTML for the SPA (client entrypoint served by Vite).
- .env — Example environment file (values used by dotenv). Keep secrets out of version control.

Notes and how to use this file
------------------------------
- This listing focuses on repository files that are part of the project source. It intentionally omits autogenerated files such as `node_modules/`, `dist/` (build artifacts), and other environment-specific files.
- For any file marked as a wrapper or integration (for example, files in `client/components/ui/`), open the file to see props and component implementation details.
- If you want, I can expand any of these one-line descriptions into a short paragraph that includes the file's public API, default props, important exported symbols, and example usage.

If you'd like the output as JSON, or want me to generate a separate `FILES_DESCRIPTION.json` or a file-per-folder README, tell me which format you prefer and I will add it.