# Component Inventory — Canvas UX Hotspots

## High-touch files for this initiative
- `frontend/src/components/MindMapCanvas.tsx` (+ CSS)
- `frontend/src/components/Node.tsx`, `NodeShape.tsx`, `CollapseButton.tsx`
- `frontend/src/components/ImageDisplay.tsx`, `PdfDisplay.tsx`, `EmbedPreview.tsx`
- `frontend/src/components/Edge.tsx`, `BoundaryEdge.tsx`
- `frontend/src/components/Toolbox.tsx`
- `frontend/src/pages/EditorPage.tsx`, `SharePage.tsx`
- `frontend/src/store/mindmap.ts`
- `frontend/src/utils/nodeHelpers.ts`, `edgeHelpers.ts`

## Existing leverage points
1. **Collapse** — first LOD building block (extend to zoom-driven + subtree)
2. **Selection** — foundation for Focus Mode opacity
3. **EmbedPreview / PDF overlay** — foundation for Card-to-Overlay
4. **Fit / center view events** — foundation for search → navigate
5. **Boundary / summary edges** — weak hierarchy signal (not depth tree)

## Missing primitives
- Depth / parent derivation from edges (or explicit parentId)
- Zoom-band LOD policy
- Minimap layer
- Asset index (filter nodes by `embedType`)
