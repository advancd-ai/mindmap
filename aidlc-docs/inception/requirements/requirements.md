# Requirements — Canvas Information Density UX

## Intent Analysis
- **Clarity**: Clear (detailed UX proposal + answered scope questions)
- **Type**: Enhancement (editor/viewer canvas UX)
- **Scope**: Multiple frontend components (canvas, node, edges, share page); no API/schema change in Phase 1
- **Complexity**: Moderate → Complex across phases; Phase 1 is Moderate
- **Depth**: Standard

## Guiding principle
Default = Notion-like minimal text hierarchy; Hover/Click expands to Miro-like rich media.  
*User mentally wants a Tree Structure; UI must stop forcing a Data Dump Sheet.*

## Functional Requirements

### FR-1 Semantic Zoom (LOD) — Phase 1
- System SHALL derive a zoom band from current `zoom` (e.g. Far ≤ 0.35, Mid 0.35–0.75, Near > 0.75 — tunables).
- Far band: hide embed bodies; show compact label + media type icon (+ optional count badge).
- Near band: render full text/markdown/rich/embed as today.
- Mid band: label + optional tiny thumbnail policy (optional in P1; default Far-like for embeds).
- LOD SHALL be computed live from zoom; MUST NOT require map JSON migration.

### FR-2 Focus Mode — Phase 1
- On node selection, selected node (+ optional 1-hop neighbors via edges) remain full opacity.
- Non-focus nodes/edges SHALL dim (e.g. opacity ~0.25–0.4).
- Clearing selection restores full opacity.
- Applies on Editor and Share (read-only selection still allowed for navigation focus).

### FR-3 Existing collapse — Phase 1 compatibility
- Manual collapse remains; Far LOD may auto-hide embeds similarly without permanently setting `collapsed` unless user collapsed manually.
- Depth-based auto-collapse is OUT OF SCOPE for Phase 1.

### FR-4 Asset Card-to-Overlay — Phase 2
- Far/compact media node click opens preview drawer/overlay (reuse `EmbedPreview` / PDF overlay patterns).
- Canvas keeps minimal footprint for assets.

### FR-5 Asset Drawer / Board — Phase 2
- Sidebar list of nodes with `embedType`; click centers/selects node.

### FR-6 Minimap + Quick Search — Phase 3
- Visual minimap + text search with mini preview and navigate-to-node.

### FR-7 Visual hierarchy edges — Phase 2+
- Edge thickness/color by relative importance or hop distance from focus (stretch).

## Non-Functional Requirements
- **NFR-Perf**: Far zoom MUST avoid mounting heavy iframes/images when possible (skip `ImageDisplay`/iframe mount).
- **NFR-Compat**: No breaking map schema changes in Phase 1.
- **NFR-A11y**: Focus dimming MUST keep selected labels readable; do not rely on color alone for focus.
- **NFR-Share**: SharePage gets same LOD; Focus Mode works with existing selection model.

## Out of Scope (Phase 1)
- `parentId` / depth schema
- Auto-collapse by depth
- Minimap, search, asset board
- Changing layout algorithm / automatic reflow

## Success Criteria (Phase 1)
- At ≤30% zoom, primary labels remain readable; embeds do not dominate.
- Selecting a node dims the rest so the working context is visually primary.
