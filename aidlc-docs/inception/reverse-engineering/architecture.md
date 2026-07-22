# Architecture — Canvas Information Density (As-Is)

## Context
```mermaid
flowchart LR
  EditorPage --> MindMapCanvas
  Toolbox -->|zoom events| MindMapCanvas
  MindMapCanvas --> Node
  MindMapCanvas --> Edge
  Node --> NodeShape
  Node --> MarkdownRenderer
  Node --> RichEditorRenderer
  Node --> ImageDisplay
  Node --> PdfDisplay
  Node --> CollapseButton
  MindMapCanvas --> ZustandStore
```

## Current UX model (problem root)
- **Tree mentally expected**, **flat data dump rendered**: all nodes/embeds at full fidelity, only geometrically scaled.
- Zoom-out forces unreadability (“thumbnail hell”) — no LOD / semantic zoom bands.
- Collapse exists only for embed nodes and does **not** hide descendants (no depth/parent model).
- No focus dimming, minimap, node search, or asset-only sidebar.

## Key components
| Component | Path | Role |
|-----------|------|------|
| Canvas / viewport | `frontend/src/components/MindMapCanvas.tsx` | Pan, zoom, selection, render graph |
| Node | `frontend/src/components/Node.tsx` | Shape + content + embed + collapse |
| Collapse | `frontend/src/components/CollapseButton.tsx` | Compact embed nodes |
| Edges | `frontend/src/components/Edge.tsx`, `BoundaryEdge.tsx` | Connections / grouping |
| Toolbox | `frontend/src/components/Toolbox.tsx` | Zoom controls |
| Embed preview pattern | `frontend/src/components/EmbedPreview.tsx` | Drawer-like overlay candidate |
| Store | `frontend/src/store/mindmap.ts` | Nodes, edges, selection, viewState |

## Gaps vs proposed UX
| Proposed | As-Is gap |
|----------|-----------|
| Semantic Zoom / Responsive Node Leveling | Zoom is pure scale; same content at every % |
| Smart Focus & Context | Selection stroke only; no dimming; no depth collapse |
| Hybrid Canvas / Asset Overlay | Embeds live on-canvas full size; preview panel underused |
| Minimap + Quick Search | Not present |
