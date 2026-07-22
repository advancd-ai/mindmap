/**
 * CanvasMinimap - Overview of node positions + current viewport
 */

import { useMemo } from 'react';
import type { Node } from '../store/mindmap';
import { getNodeDisplayDimensions } from '../utils/nodeHelpers';
import './CanvasMinimap.css';

interface ViewBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface CanvasMinimapProps {
  nodes: Node[];
  viewBox: ViewBox;
  selectedNodeId: string | null;
  onNavigate: (worldX: number, worldY: number) => void;
}

const MINIMAP_W = 200;
const MINIMAP_H = 140;
const PAD = 24;

export default function CanvasMinimap({
  nodes,
  viewBox,
  selectedNodeId,
  onNavigate,
}: CanvasMinimapProps) {
  const layout = useMemo(() => {
    if (nodes.length === 0) {
      return {
        minX: viewBox.x,
        minY: viewBox.y,
        worldW: Math.max(viewBox.width, 1),
        worldH: Math.max(viewBox.height, 1),
      };
    }

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    for (const node of nodes) {
      const { w, h } = getNodeDisplayDimensions(node);
      minX = Math.min(minX, node.x);
      minY = Math.min(minY, node.y);
      maxX = Math.max(maxX, node.x + w);
      maxY = Math.max(maxY, node.y + h);
    }

    minX = Math.min(minX, viewBox.x) - PAD;
    minY = Math.min(minY, viewBox.y) - PAD;
    maxX = Math.max(maxX, viewBox.x + viewBox.width) + PAD;
    maxY = Math.max(maxY, viewBox.y + viewBox.height) + PAD;

    return {
      minX,
      minY,
      worldW: Math.max(maxX - minX, 1),
      worldH: Math.max(maxY - minY, 1),
    };
  }, [nodes, viewBox]);

  const scale = Math.min(MINIMAP_W / layout.worldW, MINIMAP_H / layout.worldH);
  const offsetX = (MINIMAP_W - layout.worldW * scale) / 2;
  const offsetY = (MINIMAP_H - layout.worldH * scale) / 2;

  const toMini = (x: number, y: number) => ({
    x: offsetX + (x - layout.minX) * scale,
    y: offsetY + (y - layout.minY) * scale,
  });

  const viewport = toMini(viewBox.x, viewBox.y);
  const viewportW = viewBox.width * scale;
  const viewportH = viewBox.height * scale;

  const handleClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const worldX = layout.minX + (mx - offsetX) / scale;
    const worldY = layout.minY + (my - offsetY) / scale;
    onNavigate(worldX, worldY);
  };

  return (
    <div className="canvas-minimap" aria-label="Canvas minimap">
      <svg
        width={MINIMAP_W}
        height={MINIMAP_H}
        viewBox={`0 0 ${MINIMAP_W} ${MINIMAP_H}`}
        onClick={handleClick}
        role="img"
      >
        <rect
          x={0}
          y={0}
          width={MINIMAP_W}
          height={MINIMAP_H}
          className="canvas-minimap__bg"
        />
        {nodes.map((node) => {
          const { w, h } = getNodeDisplayDimensions(node);
          const p = toMini(node.x, node.y);
          const active = selectedNodeId === node.id;
          return (
            <rect
              key={node.id}
              x={p.x}
              y={p.y}
              width={Math.max(w * scale, 2)}
              height={Math.max(h * scale, 2)}
              rx={1}
              className={
                active
                  ? 'canvas-minimap__node canvas-minimap__node--active'
                  : node.embedUrl
                    ? 'canvas-minimap__node canvas-minimap__node--media'
                    : 'canvas-minimap__node'
              }
            />
          );
        })}
        <rect
          x={viewport.x}
          y={viewport.y}
          width={Math.max(viewportW, 8)}
          height={Math.max(viewportH, 8)}
          className="canvas-minimap__viewport"
        />
      </svg>
    </div>
  );
}
