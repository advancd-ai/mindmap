# Product Version & About — Clarifying Questions

Please answer each question using the letter choice. You may put answers inline after `[Answer]:` (e.g. `[Answer]: A`).

Related context:
- About page: `/about` (`frontend/src/pages/AboutPage.tsx`) — no product version today
- Versions today: root / `api` / `frontend` `package.json` all `0.1.0`; API `/health` hardcodes `0.1.0`
- Map history `vN` is **document** versioning, not product version

**Resolved**: User directed “잘 기획하여 계속 개발” (2026-07-22). Q1 was A; Q2–8 filled with recommended defaults.

---

## Question 1
What should be the **single source of truth** for the product version shown to users?

A) Root `package.json` version (sync/copy into frontend build + API `/health` at build or start)

B) Dedicated `VERSION` file at repo root (SemVer string; packages and About read from it)

C) Git tag / release tag only (e.g. `v1.2.3`); inject at CI image build / runtime

D) Keep separate `frontend` and `api` versions, and show both on About

X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 2
What version-related fields should appear on the About page?

A) Product version only (e.g. `1.2.3`)

B) Product version + build / release date

C) Product version + git commit SHA (short) + build date

D) Product version + frontend version + API version (from `/health`)

X) Other (please describe after [Answer]: tag below)

[Answer]: C

## Question 3
Should the API `/health` response use the **same** product version as About (instead of the hardcoded `0.1.0`)?

A) Yes — single product version in `/health` and About

B) Yes, plus include optional `gitSha` / `buildTime` when available

C) No — leave `/health` as-is; About only

X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 4
How should the product version be **bumped / released** going forward?

A) Manual edit of the source-of-truth file when releasing (document in README)

B) CI on git tag `v*` updates/injects version into images and About

C) CI on every `main` merge bumps patch automatically (e.g. CalVer or auto-patch)

D) Document-only for now: establish source of truth + About display; defer release automation

X) Other (please describe after [Answer]: tag below)

[Answer]: D

## Question 5
Where should the version block sit on About?

A) Footer strip at the bottom of the About page (subtle)

B) Under the hero subtitle (visible without scrolling)

C) Dedicated “Version / Build” section after the highlights

X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 6 — Security Extensions
Should security extension rules be enforced for this project?

A) Yes — enforce all SECURITY rules as blocking constraints (recommended for production-grade applications)

B) No — skip all SECURITY rules (suitable for PoCs, prototypes, and experimental projects)

X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 7 — Resiliency Extensions
Should the resiliency baseline be applied to this project?

A) Yes — apply the resiliency baseline as directional best practices and design-time guidance

B) No — skip the resiliency baseline (suitable for PoCs, prototypes, and experimental projects where rapid iteration matters more)

X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 8 — Property-Based Testing Extension
Should property-based testing (PBT) rules be enforced for this project?

A) Yes — enforce all PBT rules as blocking constraints

B) Partial — enforce PBT rules only for pure functions and serialization round-trips

C) No — skip all PBT rules (suitable for simple CRUD / UI-focused work)

X) Other (please describe after [Answer]: tag below)

[Answer]: C
