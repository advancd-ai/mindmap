# Requirements: Product Version & About Display

**Initiative**: Product version management and About page version info  
**Depth**: Standard (narrow brownfield enhancement)  
**Date**: 2026-07-22  
**Status**: Approved by user direction (“잘 기획하여 계속 개발”) with Q1=A and Q2–8 recommended defaults

## Intent

Establish a single product SemVer from the **root `package.json`**, surface it (with short git SHA and build time) on the About page footer, and align API `/health` with the same version metadata. Defer automated release bumping to a later initiative.

## Functional requirements

| ID | Requirement |
|----|-------------|
| FR-1 | Root `package.json` `version` is the product source of truth. Keep `api` / `frontend` package versions aligned when bumping (documented). |
| FR-2 | About page (`/about`) shows a subtle footer: product version, short git SHA (when available), build/release timestamp (when available). |
| FR-3 | Frontend resolves version via build-time inject (Vite) with optional Docker/K8s runtime override through `runtime-config.js`. |
| FR-4 | API `GET /health` returns `version` from `APP_VERSION` env or `api/package.json`, plus optional `gitSha` / `buildTime` from env. |
| FR-5 | i18n (en/ko) labels for the About version footer. |
| FR-6 | Document how to bump the product version (manual) in docs; no CI auto-bump in this change. |

## Non-goals

- Map document version history (`vN`) remains unchanged.
- Git-tag-driven CI version injection (deferred).
- Separate FE/API marketing versions on About.
- Security / resiliency / PBT extension enforcement (opted out).

## Acceptance criteria

1. Local `npm run dev` About footer shows at least SemVer from root `package.json`.
2. Production frontend container can override/inject version metadata via env → `runtime-config.js`.
3. `/health` JSON includes non-hardcoded `version` and optional `gitSha` / `buildTime`.
4. en/ko strings render without missing-key fallbacks for the new footer.

## Extension Configuration

| Extension | Enabled |
|-----------|---------|
| Security baseline | No |
| Resiliency baseline | No |
| Property-based testing | No |
