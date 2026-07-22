/**
 * Semantic zoom (LOD) + focus-mode helpers for canvas readability.
 */

import type { Edge, Node } from '../store/mindmap';

export type ZoomBand = 'far' | 'mid' | 'near';

/** Far ≤ 35%, Mid ≤ 75%, else Near */
export function getZoomBand(zoom: number): ZoomBand {
  if (zoom <= 0.35) return 'far';
  if (zoom <= 0.75) return 'mid';
  return 'near';
}

/** Compact footprint + hide heavy embeds for Far/Mid media nodes */
export function shouldCompactForLod(node: Node, band: ZoomBand): boolean {
  if (node.collapsed) return false;
  if (band === 'near') return false;
  return Boolean(node.embedUrl);
}

/** Skip mounting iframe/image/pdf bodies */
export function shouldHideEmbedBody(band: ZoomBand): boolean {
  return band === 'far' || band === 'mid';
}

/** Prefer plain label over markdown/rich HTML at Far */
export function shouldSimplifyLabel(band: ZoomBand): boolean {
  return band === 'far';
}

/**
 * Focus set: selected node + 1-hop neighbors.
 * null => no focus active (nothing dimmed).
 */
export function buildFocusNodeIds(
  selectedNodeId: string | null,
  edges: Pick<Edge, 'source' | 'target' | 'category'>[]
): Set<string> | null {
  if (!selectedNodeId) return null;

  const ids = new Set<string>([selectedNodeId]);
  for (const edge of edges) {
    if (edge.category === 'summary' || edge.category === 'boundary') continue;
    if (edge.source === selectedNodeId) ids.add(edge.target);
    if (edge.target === selectedNodeId) ids.add(edge.source);
  }
  return ids;
}

export function isNodeFocusDimmed(
  nodeId: string,
  focusIds: Set<string> | null
): boolean {
  return focusIds !== null && !focusIds.has(nodeId);
}

/** Dim edges that do not touch the focus set */
export function isEdgeFocusDimmed(
  sourceId: string,
  targetId: string,
  focusIds: Set<string> | null
): boolean {
  if (!focusIds) return false;
  return !focusIds.has(sourceId) && !focusIds.has(targetId);
}

export const FOCUS_DIM_OPACITY = 0.28;
