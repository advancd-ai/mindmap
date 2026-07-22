/**
 * DepthBundleBadge - +N control to expand/collapse deep hierarchy
 */

import './DepthBundleBadge.css';

interface DepthBundleBadgeProps {
  x: number;
  y: number;
  count: number;
  expanded: boolean;
  onToggle: (e: React.MouseEvent) => void;
}

export default function DepthBundleBadge({
  x,
  y,
  count,
  expanded,
  onToggle,
}: DepthBundleBadgeProps) {
  if (count <= 0 && !expanded) return null;

  return (
    <g
      className={`depth-bundle-badge ${expanded ? 'depth-bundle-badge--expanded' : ''}`}
      transform={`translate(${x}, ${y})`}
      onClick={onToggle}
      onMouseDown={(e) => {
        e.stopPropagation();
        e.preventDefault();
      }}
      style={{ cursor: 'pointer' }}
    >
      <rect
        x={0}
        y={0}
        width={expanded ? 72 : 44}
        height={22}
        rx={11}
        className="depth-bundle-badge__bg"
      />
      <text
        x={expanded ? 36 : 22}
        y={15}
        textAnchor="middle"
        className="depth-bundle-badge__label"
      >
        {expanded ? 'Hide deep' : `+${count}`}
      </text>
    </g>
  );
}
