# Construction Notes — Unit 4 Hierarchy

## Implemented
- `frontend/src/utils/hierarchy.ts` — depth from branch/relationship edges (BFS from roots)
- Auto-hide nodes with depth > 2 (`MAX_VISIBLE_DEPTH`)
- `DepthBundleBadge` (`+N` / `Hide deep`) on depth=2 frontier nodes
- Session-only `expandedBranchIds` (not persisted)
- Search/select of deep nodes auto-expands needed frontiers
- Edge hierarchy stroke width/color by source depth (branch edges without custom style)

## Manual test
1. Build a chain Root → A → B → C → D (depths 0–4)
2. Default view shows Root, A, B; C/D hidden; B shows `+N`
3. Click `+N` → deep nodes appear; click `Hide deep` → hide again
4. Quick Search for a deep node label → expands + jumps
5. Shallower edges look thicker/darker than deep edges
