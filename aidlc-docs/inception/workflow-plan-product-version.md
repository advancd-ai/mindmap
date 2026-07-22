# Workflow Plan: Product Version & About

**Date**: 2026-07-22  
**User control**: Proceeding under “잘 기획하여 계속 개발”. Override by saying stop / change scope.

## Stage decisions

| Stage | Decision | Rationale |
|-------|----------|-----------|
| Reverse Engineering | Skip | Existing RE + known About/API surfaces |
| User Stories | Skip | Single clear enhancement; no multi-persona workflows |
| Application Design | Skip | No new services; extend existing About + health |
| Units Generation | Skip | Single unit of work |
| Functional / NFR / Infra design | Skip | Trivial data plumbing |
| Code Generation | Execute | Frontend version module + About footer + API health + docs |
| Build and Test | Light | Typecheck / document manual verify |

## Construction unit

**Unit: product-version-about**

1. Vite inject `__APP_VERSION__` / `__GIT_SHA__` / `__BUILD_TIME__` from root `package.json` (+ git/env)
2. Extend `runtime-config` + entrypoint for optional overrides
3. `getProductVersionInfo()` + About footer + i18n
4. API `/health` dynamic version + optional metadata
5. Docs: bump procedure in `docs/ENVIRONMENT.md` or short `docs/VERSIONING.md`

```mermaid
flowchart LR
  rootPkg["root package.json version"] --> viteBuild["Vite define"]
  rootPkg --> apiHealth["API /health"]
  envRuntime["Container env"] --> runtimeJs["runtime-config.js"]
  viteBuild --> aboutFooter["About footer"]
  runtimeJs --> aboutFooter
```

## Extension compliance

- Security / Resiliency / PBT: N/A (disabled)
