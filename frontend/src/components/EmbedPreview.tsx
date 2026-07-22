/**
 * EmbedPreview - Overlay panel for embedded media (Card-to-Overlay)
 */

import { type Node } from '../store/mindmap';
import ImageDisplay from './ImageDisplay';
import PdfDisplay from './PdfDisplay';
import './EmbedPreview.css';

interface EmbedPreviewProps {
  node: Node;
  onClose: () => void;
  onRemove?: () => void;
  readOnly?: boolean;
}

function getYoutubeEmbedUrl(url: string): string {
  const videoIdMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/);
  if (videoIdMatch) {
    return `https://www.youtube.com/embed/${videoIdMatch[1]}`;
  }
  return url;
}

function typeIcon(embedType?: string): string {
  if (embedType === 'youtube') return '🎥';
  if (embedType === 'image') return '🖼️';
  if (embedType === 'pdf') return '📄';
  return '🌐';
}

export default function EmbedPreview({
  node,
  onClose,
  onRemove,
  readOnly = false,
}: EmbedPreviewProps) {
  if (!node.embedUrl) return null;

  const embedUrl =
    node.embedType === 'youtube' ? getYoutubeEmbedUrl(node.embedUrl) : node.embedUrl;

  return (
    <div className="embed-preview-backdrop" onClick={onClose} role="presentation">
      <div
        className="embed-preview-panel"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label={`Preview ${node.label}`}
      >
        <div className="embed-preview-header">
          <div className="embed-preview-title">
            <span className="embed-preview-icon">{typeIcon(node.embedType)}</span>
            <span>{node.label}</span>
          </div>
          <div className="embed-preview-actions">
            {!readOnly && onRemove ? (
              <button
                className="embed-preview-button"
                onClick={onRemove}
                title="Remove embed"
                type="button"
              >
                🗑️
              </button>
            ) : null}
            <button
              className="embed-preview-button"
              onClick={onClose}
              title="Close"
              type="button"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="embed-preview-content">
          {node.embedType === 'image' ? (
            <div className="embed-preview-media">
              <ImageDisplay
                imageUrl={node.embedUrl}
                alt={node.label}
                onError={() => undefined}
              />
            </div>
          ) : node.embedType === 'pdf' ? (
            <div className="embed-preview-media embed-preview-media--pdf">
              <PdfDisplay
                pdfUrl={node.embedUrl}
                title={node.label}
                onError={() => undefined}
              />
            </div>
          ) : (
            <iframe
              src={embedUrl}
              title={node.label}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="embed-preview-iframe"
            />
          )}
        </div>

        <div className="embed-preview-footer">
          <a
            href={node.embedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="embed-preview-link"
          >
            Open in new tab
          </a>
        </div>
      </div>
    </div>
  );
}
