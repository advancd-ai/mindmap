/**
 * Infer tree depth from branch edges (no schema change).
 * Roots = nodes with no incoming structural edges.
 */

import type { Edge, Node } from '../store/mindmap';

/** Depths 0..maxVisibleDepth stay visible; deeper nodes auto-bundle */
export const MAX_VISIBLE_DEPTH = 2;

function isStructuralEdge(edge: Pick<Edge, 'category'>): boolean {
  const category = edge.category ?? 'branch';
  return category === 'branch' || category === 'relationship';
}

export function computeNodeDepths(
  nodes: Node[],
  edges: Pick<Edge, 'source' | 'target' | 'category'>[]
): Map<string, number> {
  const ids = new Set(nodes.map((n) => n.id));
  const incoming = new Map<string, string[]>();
  const outgoing = new Map<string, string[]>();

  for (const id of ids) {
    incoming.set(id, []);
    outgoing.set(id, []);
  }

  for (const edge of edges) {
    if (!isStructuralEdge(edge)) continue;
    if (!ids.has(edge.source) || !ids.has(edge.target)) continue;
    incoming.get(edge.target)!.push(edge.source);
    outgoing.get(edge.source)!.push(edge.target);
  }

  const roots = [...ids].filter((id) => (incoming.get(id) || []).length === 0);
  const depths = new Map<string, number>();

  // Isolated / cyclic leftovers start at 0
  if (roots.length === 0) {
    for (const id of ids) depths.set(id, 0);
    return depths;
  }

  const queue: string[] = [];
  for (const root of roots) {
    depths.set(root, 0);
    queue.push(root);
  }

  while (queue.length > 0) {
    const id = queue.shift()!;
    const depth = depths.get(id) ?? 0;
    for (const child of outgoing.get(id) || []) {
      const next = depth + 1;
      const prev = depths.get(child);
      if (prev === undefined || next < prev) {
        depths.set(child, next);
        queue.push(child);
      }
    }
  }

  for (const id of ids) {
    if (!depths.has(id)) depths.set(id, 0);
  }

  return depths;
}

/** Children adjacency for structural edges */
export function buildChildrenMap(
  edges: Pick<Edge, 'source' | 'target' | 'category'>[]
): Map<string, string[]> {
  const children = new Map<string, string[]>();
  for (const edge of edges) {
    if (!isStructuralEdge(edge)) continue;
    const list = children.get(edge.source) || [];
    list.push(edge.target);
    children.set(edge.source, list);
  }
  return children;
}

export function collectDescendants(
  rootId: string,
  children: Map<string, string[]>
): string[] {
  const result: string[] = [];
  const stack = [...(children.get(rootId) || [])];
  const seen = new Set<string>();
  while (stack.length) {
    const id = stack.pop()!;
    if (seen.has(id)) continue;
    seen.add(id);
    result.push(id);
    for (const child of children.get(id) || []) stack.push(child);
  }
  return result;
}

/**
 * Nodes deeper than maxVisibleDepth are hidden unless an ancestor at/under
 * the visible frontier is in `expandedBranchIds`.
 */
export function getAutoHiddenNodeIds(
  depths: Map<string, number>,
  children: Map<string, string[]>,
  expandedBranchIds: Set<string>,
  maxVisibleDepth: number = MAX_VISIBLE_DEPTH
): Set<string> {
  const hidden = new Set<string>();

  for (const [id, depth] of depths) {
    if (depth <= maxVisibleDepth) continue;

    // Walk up via reverse search: expand if any ancestor at maxVisibleDepth is expanded
    // We approximate: if any node on the path that is at maxVisibleDepth is expanded,
    // show this deep node. Use BFS parents from children map inverted.
    hidden.add(id);
  }

  if (expandedBranchIds.size === 0) return hidden;

  // Reveal descendants of expanded frontier nodes
  for (const frontierId of expandedBranchIds) {
    const frontierDepth = depths.get(frontierId) ?? 0;
    if (frontierDepth > maxVisibleDepth) continue;
    for (const desc of collectDescendants(frontierId, children)) {
      const d = depths.get(desc) ?? 0;
      if (d > maxVisibleDepth) hidden.delete(desc);
    }
  }

  return hidden;
}

/** Count of auto-hidden descendants for a frontier node (for +N badge) */
export function countBundledDescendants(
  nodeId: string,
  depths: Map<string, number>,
  children: Map<string, string[]>,
  hiddenIds: Set<string>,
  maxVisibleDepth: number = MAX_VISIBLE_DEPTH
): number {
  const depth = depths.get(nodeId) ?? 0;
  if (depth !== maxVisibleDepth) return 0;
  return collectDescendants(nodeId, children).filter((id) => hiddenIds.has(id)).length;
}

/** Stroke hints by source depth (shallower = stronger) */
export function hierarchyEdgeStyle(depth: number): {
  strokeWidth: number;
  strokeColor: string;
} {
  if (depth <= 0) return { strokeWidth: 2.25, strokeColor: '#475569' };
  if (depth === 1) return { strokeWidth: 1.75, strokeColor: '#64748b' };
  if (depth === 2) return { strokeWidth: 1.4, strokeColor: '#94a3b8' };
  return { strokeWidth: 1.1, strokeColor: '#cbd5e1' };
}
