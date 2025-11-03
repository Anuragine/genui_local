# GenUI — Fusion Starter

A full-stack React + Express starter (Vite) used in this repo. This README documents how to set up, run, build, and troubleshoot the project on a local Linux machine.

## Quick overview
- Frontend: React + TypeScript + Vite
- Backend: Express integrated with Vite dev server
- Build: `pnpm build` (client + server)
- Dev: single dev server (client + server) with hot reload
- Tests: Vitest

Project root: `/home/ragul/GenUI`

---

## Prerequisites
- Linux (you are on Linux), same for windows with wsl aswell
- Bash shell
- Node.js (recommended: Node 20.x). This project requires Node 20+ in the dev environment to avoid a runtime error in Vite ("crypto.hash is not a function").
- pnpm (recommended) — corepack or global install, or use `npx pnpm@latest` if you can't install globally.
- (Optional) nvm to manage Node versions easily

## Recommended versions
- Node: 20.x (tested here: v20.19.5)
- pnpm: 10.x

---

## Step-by-step setup
Run these commands from the project root `/home/ragul/GenUI`.

1) Check Node

```bash
node -v
```

If Node < 20 or you want to install Node via nvm, follow the next step.

2) (Recommended) Install nvm and use Node 20

```bash
# Install nvm (if you don't have it)
curl -fsSL https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.4/install.sh | bash
# Then start using nvm in the current shell
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
# Install and use Node 20
nvm install 20
nvm use 20
node -v  # should show v20.x
```

3) Install or enable pnpm
- Preferred (Corepack):

```bash
corepack enable
corepack prepare pnpm@latest --activate
pnpm -v
```

- If `corepack` isn't available or you don't want a global install, you can use pnpm via npx (safe fallback):

```bash
npx pnpm@latest -v
```

- If you want to install pnpm globally and you have permission:

```bash
# may require sudo depending on your system
sudo npm install -g pnpm
pnpm -v
```

Note: if a global npm install fails due to permissions, either use the `npx pnpm@latest` fallback or configure npm permissions (recommended: avoid global sudo installs when possible).

4) Install dependencies

From project root:

```bash
# preferred
pnpm install
# fallback (no global pnpm):
npx pnpm@latest install
```

If `pnpm` warns about ignored build scripts, run `pnpm approve-builds` and follow instructions.

5) Run the dev server (client + server)

```bash
pnpm dev
# or fallback
npx pnpm@latest dev
```

- Vite should print something like:

  VITE v7.x.x ready

  ➜ Local:   http://localhost:8080/

- If you previously started dev on Node 18, you might see this error:

  TypeError: crypto.hash is not a function

  Upgrade to Node 20 and restart the dev server (the `nvm install` + `nvm use` steps above fix this).

6) Build production bundles

```bash
pnpm build
# or fallback
npx pnpm@latest build
```

- What happens:
  - Builds client: `vite build` (SPA assets go into `dist/spa` per package.json packaging config)
  - Builds server: `vite build --config vite.config.server.ts` (server JS emitted under `dist/server`)

7) Start the production server

```bash
pnpm start
# or if no global pnpm, use node directly if the build output exists:
node dist/server/node-build.mjs
```

8) Typecheck and tests

```bash
pnpm typecheck   # runs `tsc`
pnpm test        # runs Vitest
```

If you don't have `pnpm`, replace `pnpm` with `npx pnpm@latest` in these commands.

---

## Environment variables
- The server uses `dotenv`. Place environment variables in a `.env` file at the project root if needed.
- Common variables used by web servers:

```
PORT=8080
NODE_ENV=development
# Add other values your app expects (search for `process.env.` in the repo)
```

To discover required env vars, search the codebase for `process.env.` or `dotenv` usage.

---

## Troubleshooting
- crypto.hash is not a function
  - Symptom: Vite fails at startup with `TypeError: crypto.hash is not a function`.
  - Fix: Use Node 20+ (install via nvm and `nvm use 20`) and restart dev server.

- Permission errors when installing global pnpm
  - Symptom: `EACCES` errors installing packages globally.
  - Fix: Use `npx pnpm@latest`, configure npm global permissions, or use corepack to activate pnpm.

- pnpm warns about ignored build scripts
  - Run `pnpm approve-builds` and approve required packages, or follow pnpm prompts.

- Port already in use
  - Either stop the process that holds the port (`lsof -i :8080` / `kill`) or set a different port:

```bash
PORT=3000 pnpm dev
```

- If the dev server won't hot reload or shows odd compile errors
  - Make sure `node` version matches what you used to install dependencies (use the nvm setup above).
  - Delete `node_modules` and lockfile then reinstall only if you suspect a corrupt install:

```bash
rm -rf node_modules pnpm-lock.yaml
npx pnpm@latest install
```

- To clean pnpm store/cache:

```bash
npx pnpm@latest store prune
```

---

## Reproduced sequence used during debugging here
1. `npx pnpm@latest install` (installed deps with npx pnpm fallback)
2. `npx pnpm@latest dev` → Vite raised `TypeError: crypto.hash is not a function`
3. Installed `nvm`, installed Node 20, `nvm use 20`
4. Restarted dev: `npx pnpm@latest dev` → Vite served at `http://localhost:8080/`

If you prefer to make pnpm available globally after installing Node 20, run:

```bash
corepack enable
corepack prepare pnpm@latest --activate
```

---

## Where to look in the repo
- `package.json` — scripts: `dev`, `build`, `start`, `test`, `typecheck`.
- `client/` — React SPA (entry `App.tsx`, styles `global.css`).
- `server/` — Express server entry `server/index.ts` and routes under `server/routes/`.
- `shared/` — shared types used by client and server.

---

## Contributing / Notes
- This README is intentionally minimal and targeted at local setup. If you need a deploy guide (Docker, hosting), I can add it.
- If you want I can also add a small `scripts/dev-local.sh` wrapper that ensures `nvm` is loaded and runs dev with the correct node.

---

If anything fails when you run the above steps, paste the terminal output here and I'll help diagnose the error.