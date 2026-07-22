/**
 * QuickSearch - Node text search with mini preview + jump-to-node
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Node } from '../store/mindmap';
import './QuickSearch.css';

interface QuickSearchProps {
  nodes: Node[];
  selectedNodeId: string | null;
  onJump: (nodeId: string) => void;
  onPreviewEmbed?: (nodeId: string) => void;
}

function stripHtml(text: string): string {
  return text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function typeIcon(node: Node): string {
  if (node.embedType === 'youtube') return '🎥';
  if (node.embedType === 'image') return '🖼️';
  if (node.embedType === 'pdf') return '📄';
  if (node.embedUrl) return '🌐';
  if (node.contentType === 'markdown') return '📝';
  if (node.contentType === 'richeditor') return '✨';
  return '•';
}

export default function QuickSearch({
  nodes,
  selectedNodeId,
  onJump,
  onPreviewEmbed,
}: QuickSearchProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return nodes
      .map((node) => {
        const label = stripHtml(node.label || '');
        const hay = `${label} ${node.embedType || ''} ${node.embedUrl || ''}`.toLowerCase();
        const score = hay.includes(q) ? (label.toLowerCase().startsWith(q) ? 2 : 1) : 0;
        return { node, label, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score || a.label.localeCompare(b.label))
      .slice(0, 12);
  }, [nodes, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const isMod = event.metaKey || event.ctrlKey;
      if (isMod && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(true);
        requestAnimationFrame(() => inputRef.current?.focus());
        return;
      }
      if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey) {
        const tag = (event.target as HTMLElement)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || (event.target as HTMLElement)?.isContentEditable) {
          return;
        }
        event.preventDefault();
        setOpen(true);
        requestAnimationFrame(() => inputRef.current?.focus());
      }
      if (event.key === 'Escape' && open) {
        setOpen(false);
        setQuery('');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const jumpTo = (nodeId: string) => {
    onJump(nodeId);
    const node = nodes.find((n) => n.id === nodeId);
    if (node?.embedUrl && onPreviewEmbed) {
      onPreviewEmbed(nodeId);
    }
    setOpen(false);
    setQuery('');
  };

  return (
    <div className={`quick-search ${open ? 'quick-search--open' : ''}`}>
      {!open ? (
        <button
          type="button"
          className="quick-search-toggle"
          onClick={() => {
            setOpen(true);
            requestAnimationFrame(() => inputRef.current?.focus());
          }}
          title="Search nodes (⌘/Ctrl+K)"
        >
          <span>⌕</span>
          <span className="quick-search-toggle__hint">Search</span>
        </button>
      ) : (
        <div className="quick-search-panel" role="search">
          <div className="quick-search-input-row">
            <input
              ref={inputRef}
              className="quick-search-input"
              value={query}
              placeholder="Search nodes…"
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  setActiveIndex((i) => Math.min(i + 1, Math.max(results.length - 1, 0)));
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  setActiveIndex((i) => Math.max(i - 1, 0));
                } else if (e.key === 'Enter' && results[activeIndex]) {
                  e.preventDefault();
                  jumpTo(results[activeIndex].node.id);
                } else if (e.key === 'Escape') {
                  setOpen(false);
                  setQuery('');
                }
              }}
            />
            <button
              type="button"
              className="quick-search-close"
              onClick={() => {
                setOpen(false);
                setQuery('');
              }}
            >
              ✕
            </button>
          </div>

          {query.trim() ? (
            <ul className="quick-search-results">
              {results.length === 0 ? (
                <li className="quick-search-empty">No matches</li>
              ) : (
                results.map((result, index) => {
                  const preview = result.label.slice(0, 120) || 'Untitled';
                  const active =
                    index === activeIndex || selectedNodeId === result.node.id;
                  return (
                    <li key={result.node.id}>
                      <button
                        type="button"
                        className={`quick-search-item ${active ? 'quick-search-item--active' : ''}`}
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={() => jumpTo(result.node.id)}
                      >
                        <span className="quick-search-item__icon">{typeIcon(result.node)}</span>
                        <span className="quick-search-item__body">
                          <span className="quick-search-item__title">{preview}</span>
                          <span className="quick-search-item__meta">
                            {result.node.embedType || result.node.contentType || 'text'}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          ) : (
            <div className="quick-search-hint">Type to find nodes. Enter to jump.</div>
          )}
        </div>
      )}
    </div>
  );
}
