# Workflow Plan — Canvas UX Density

## Units of Work

### Unit 1 — Readability MVP (Phase 1) — **NEXT**
**Goal**: Semantic zoom bands + Focus Mode dimming on Editor + Share.

| Task | Files (expected) |
|------|------------------|
| Zoom band helper | `frontend/src/utils/zoomLod.ts` (new) |
| Pass LOD into Node render | `MindMapCanvas.tsx`, `Node.tsx` |
| Skip heavy embeds in Far | `Node.tsx`, `ImageDisplay`/`PdfDisplay` mount gates |
| Focus dimming on nodes/edges | `MindMapCanvas.tsx`, `Node.tsx`, `Edge.tsx` |
| SharePage parity | `SharePage.tsx` |
| Light CSS | component CSS as needed |

**Done when**: Manual test — zoom to ~25%, labels readable, embeds compact; select node → others dim.

### Unit 2 — Hybrid assets (Phase 2) — **DONE**
Card-to-Overlay + Asset Drawer using `EmbedPreview` / `AssetDrawer`.

### Unit 3 — Navigation (Phase 3) — **DONE**
Minimap + Quick Search + mini preview.

### Unit 4 — Hierarchy (Phase 4) — **DONE**
Depth inferred from edges; auto-collapse depth≥3 with `+N` expand; edge hierarchy styling.

## Construction depth (Unit 1)
- Functional Design: Standard (LOD policy + focus rules)
- NFR: Minimal (perf note for embed skip)
- Infrastructure: Skip
- Code Generation: Yes
- Build/Test: Manual canvas checks + existing type-check

## Approval Gate
Proceed to Construction Unit 1 unless requirements answers are overridden.
