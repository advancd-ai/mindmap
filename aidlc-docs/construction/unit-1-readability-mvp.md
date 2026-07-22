# Construction Notes — Unit 1 Readability MVP

## Implemented
- `frontend/src/utils/zoomLod.ts` — zoom bands, focus set, dim helpers
- `nodeHelpers.getNodeDisplayDimensions` — `lodCompact` option
- `Node.tsx` — Far/Mid hide embeds + compact media footprint; Far simplifies labels; focus opacity
- `Edge.tsx` — LOD-aware endpoints + focus opacity
- `MindMapCanvas.tsx` — wires `lodBand` + focus dimming (Editor + Share via same canvas)

## LOD bands
| Band | Zoom | Behavior |
|------|------|----------|
| Far | ≤ 35% | Compact embed nodes; no iframe/image/pdf mount; plain labels |
| Mid | ≤ 75% | Same embed compact/hide as Far |
| Near | > 75% | Full content as before |

## Focus Mode
- Selection + 1-hop neighbors stay full opacity
- Other nodes/edges at ~28% opacity
- Clear selection → no dimming

## Manual test
1. Open a map with several image/PDF/YouTube nodes
2. Zoom out to ~25% — embeds should collapse to badge+title, structure readable
3. Zoom in past ~80% — embeds restore
4. Click a node — neighbors bright, rest dimmed
5. Click canvas to clear — dimming clears
6. Repeat on Share (read-only) page
