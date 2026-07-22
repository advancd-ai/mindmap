# Construction Notes — Unit 2 Hybrid Assets

## Implemented
- Enhanced `EmbedPreview` as modal overlay (image / PDF / youtube / webpage), Escape + backdrop close, optional remove
- New `AssetDrawer` — floating list of embed nodes; click centers canvas + opens preview
- `MindMapCanvas` wires both for Editor and Share (`isReadOnly` hides remove)

## Behaviors
| Trigger | Result |
|---------|--------|
| Click LOD-compact media node (Far/Mid) | Select + open overlay |
| Asset drawer item | Select, pan to node, open overlay |
| Escape / backdrop / canvas clear | Close overlay |
| Remove (editor only) | Clears `embedUrl` / `embedType` |

## Manual test
1. Map with image/PDF/YouTube nodes
2. Zoom ≤75% → click compact media → overlay
3. Open Assets (📎) → pick item → camera centers + overlay
4. Share page: preview works, no remove
