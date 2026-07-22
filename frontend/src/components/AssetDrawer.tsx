/**
 * AssetDrawer - Sidebar list of embedded media nodes
 */

import type { Node } from '../store/mindmap';
import './AssetDrawer.css';

interface AssetDrawerProps {
  nodes: Node[];
  selectedNodeId: string | null;
  open: boolean;
  onToggle: () => void;
  onSelect: (nodeId: string) => void;
  onPreview: (nodeId: string) => void;
}

function typeLabel(embedType?: string): string {
  if (embedType === 'youtube') return 'Video';
  if (embedType === 'image') return 'Image';
  if (embedType === 'pdf') return 'PDF';
  if (embedType === 'webpage') return 'Web';
  return 'Media';
}

function typeIcon(embedType?: string): string {
  if (embedType === 'youtube') return '🎥';
  if (embedType === 'image') return '🖼️';
  if (embedType === 'pdf') return '📄';
  return '🌐';
}

export default function AssetDrawer({
  nodes,
  selectedNodeId,
  open,
  onToggle,
  onSelect,
  onPreview,
}: AssetDrawerProps) {
  const assets = nodes.filter((n) => Boolean(n.embedUrl));

  if (assets.length === 0) {
    return null;
  }

  return (
    <div className={`asset-drawer ${open ? 'asset-drawer--open' : ''}`}>
      <button
        type="button"
        className="asset-drawer-toggle"
        onClick={onToggle}
        title={open ? 'Hide assets' : 'Show assets'}
        aria-expanded={open}
      >
        <span>📎</span>
        <span className="asset-drawer-toggle__count">{assets.length}</span>
      </button>

      {open ? (
        <aside className="asset-drawer-panel" aria-label="Attached assets">
          <div className="asset-drawer-header">
            <strong>Assets</strong>
            <span className="asset-drawer-header__meta">{assets.length}</span>
          </div>
          <ul className="asset-drawer-list">
            {assets.map((node) => {
              const active = selectedNodeId === node.id;
              return (
                <li key={node.id}>
                  <button
                    type="button"
                    className={`asset-drawer-item ${active ? 'asset-drawer-item--active' : ''}`}
                    onClick={() => {
                      onSelect(node.id);
                      onPreview(node.id);
                    }}
                  >
                    <span className="asset-drawer-item__icon">{typeIcon(node.embedType)}</span>
                    <span className="asset-drawer-item__body">
                      <span className="asset-drawer-item__title">{node.label || 'Untitled'}</span>
                      <span className="asset-drawer-item__type">{typeLabel(node.embedType)}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>
      ) : null}
    </div>
  );
}
