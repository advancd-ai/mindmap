# Business Overview

## Business Description
Open Mindmap is a visual thinking tool for organizing ideas on an SVG mindmap canvas. Users create nodes (text, markdown, rich HTML, embeds: image/PDF/YouTube/webpage), connect them with edges, and store maps per user via GitHub branches or local Git.

## Business Transactions (relevant to this initiative)
- Create / edit / delete nodes and edges
- Embed media assets into nodes
- Collapse/expand embed-heavy nodes (label-only view)
- Zoom / pan / fit-to-screen / center view
- Persist viewState (`zoom`, `viewBox`) with the map
- Share read-only maps

## Business Dictionary
| Term | Meaning |
|------|---------|
| Node | Canvas item with label, optional rich content, optional embed |
| Edge | Connection between nodes |
| Embed | Image, PDF, YouTube, or webpage attached to a node |
| Collapse | Per-node compact mode (hides embed, shrinks box) — not subtree hide |
| Zoom | Geometric viewBox scale (10%–500%), not semantic LOD |
| Focus Mode | Proposed: highlight working branch, dim rest (not implemented) |
| Semantic Zoom | Proposed: change node representation by zoom band (not implemented) |
