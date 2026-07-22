# Technology Stack (Canvas / Editor)

## Frontend
- React + TypeScript + Vite
- Zustand store (`frontend/src/store/mindmap.ts`)
- Custom SVG canvas (no React Flow / xyflow)
- i18next (en/ko)

## Canvas mechanics
- Zoom: `viewBox` width/height scale around cursor/center (`MindMapCanvas.tsx`)
- Range: `0.1`–`5.0` (10%–500%)
- Nodes rendered as SVG shapes + `foreignObject` for text/markdown/rich/embed
- Images via `ImageDisplay.tsx` (lazy fetch + blob URL)
- PDF via `PdfDisplay.tsx` (+ full-view overlay pattern)
- `EmbedPreview.tsx` exists as slide-in panel pattern (limited canvas wiring)

## Persistence
- Map JSON includes `nodes`, `edges`, `viewState`
- API: GitHub or Local Git provider
