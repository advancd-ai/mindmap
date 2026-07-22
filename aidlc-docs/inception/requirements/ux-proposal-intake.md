# Requirements Intake — Senior UX Proposal (Canvas Density)

**Source**: User-provided UX strategy (2026-07-22)  
**Core diagnosis**: User mentally wants a *Tree Structure*; UI forces a *Data Dump Sheet*.

## Pain points
1. No Semantic Zooming → zoom-out creates unreadable thumbnails
2. Lost visual hierarchy between main/sub topics and media assets
3. Poor spatial efficiency: huge media nodes share the same plane as text

## Proposed strategies
1. **Responsive Node Leveling (Semantic Zoom)** — Far: icons + keyword badges + category headers; Near: full rich cards
2. **Smart Focus & Context** — Focus Mode dimming; Auto-Collapse by Depth (≥3 → `+N` bundle)
3. **Hybrid Canvas View** — Card-to-Overlay for assets; Asset Drawer / Board View sidebar
4. **Advanced Navigation** — Visual Minimap + Quick Search with mini preview

## Design tip (guiding principle)
Default = Notion-like minimal text hierarchy; on Hover/Click expand to Miro-like rich media (two-layer UX).
