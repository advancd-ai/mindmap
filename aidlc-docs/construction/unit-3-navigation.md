# Construction Notes — Unit 3 Navigation

## Implemented
- `CanvasMinimap` — bottom-left overview; nodes + viewport; click to pan
- `QuickSearch` — top center; ⌘/Ctrl+K or `/`; results with mini text preview; Enter/click jumps
- Shared `focusNodeInView` / `navigateToWorldPoint` in `MindMapCanvas`
- Media search hits also open embed overlay when jumping

## Manual test
1. Open a dense map
2. Use minimap click to jump across the canvas
3. ⌘K → type a node label → Enter → camera centers on node
4. Search a media node → overlay opens when embed exists
5. Works on Share page as well
