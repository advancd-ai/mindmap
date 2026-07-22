# Product versioning

## Source of truth

The **root** [`package.json`](../package.json) `version` field is the product SemVer shown to users (About page) and used as the default for API `/health`.

Keep workspace package versions aligned when you release:

- `package.json` (root)
- `api/package.json`
- `frontend/package.json`

Map document history (`v1`, `v2`, … on a mind map) is **not** the product version.

## What users see

About (`/about`) footer shows:

- Product version (e.g. `0.1.0`)
- Short git commit SHA (when available)
- Build timestamp (when available)

## How values are injected

| Surface | Mechanism |
|---------|-----------|
| Local Vite | `frontend/vite.config.ts` reads **root** `package.json` when present, else `frontend/package.json`; runs `git rev-parse --short HEAD` when `.git` exists |
| Docker image build | Build context is usually `frontend/` only — uses `frontend/package.json` version (keep aligned with root). Git SHA is often empty at image build; set at container start via env |
| Frontend container | Optional env → `runtime-config.js`: `VITE_APP_VERSION`, `VITE_GIT_SHA`, `VITE_BUILD_TIME` |
| API `/health` | `APP_VERSION` (else `api/package.json`); optional `GIT_SHA` / `BUILD_TIME` (or `VITE_*` aliases) |

## Bumping a release (manual for now)

1. Update `version` in root, `api`, and `frontend` `package.json` to the same SemVer.
2. Commit and tag if desired (e.g. `v0.2.0`).
3. Rebuild / redeploy images. For containers, optionally set `VITE_APP_VERSION` / `APP_VERSION` and `VITE_GIT_SHA` / `GIT_SHA` in Compose or Kubernetes.

Automated tag-driven bumping is deferred.
