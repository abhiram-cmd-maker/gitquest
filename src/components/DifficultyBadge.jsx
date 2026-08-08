import React, { useState } from 'react';
import { Clock, Star, HelpCircle, Info } from 'lucide-react';

export function DifficultyBadge({ difficulty }) {
  const [showTooltip, setShowTooltip] = useState(false);

  if (!difficulty) return null;

  const { score, label, badgeClass, estimatedTime, reasons = [] } = difficulty;

  return (
    <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
      {/* Badge Pill */}
      <span className={`badge ${badgeClass}`}>
        <Star size={11} fill="currentColor" />
        <span>{label}</span>
      </span>

      {/* Time Resolution Estimate */}
      <span className="badge badge-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
        <Clock size={11} color="var(--primary-cyan)" />
        <span>{estimatedTime}</span>
      </span>

      {/* Hover Info Trigger for Reasoning */}
      {reasons.length > 0 && (
        <button
          type="button"
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          onClick={(e) => {
            e.stopPropagation();
            setShowTooltip(!showTooltip);
          }}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-dim)',
            cursor: 'pointer',
            padding: '2px',
            display: 'flex',
            alignItems: 'center'
          }}
          title="Why this difficulty score?"
        >
          <Info size={13} />
        </button>
      )}

      {/* Tooltip Popup */}
      {showTooltip && reasons.length > 0 && (
        <div style={{
          position: 'absolute',
          bottom: '125%',
          left: '0',
          zIndex: 40,
          width: '230px',
          padding: '10px 12px',
          background: '#0f172a',
          border: '1px solid var(--border-glow)',
          borderRadius: 'var(--radius-sm)',
          boxShadow: '0 10px 25px rgba(0,0,0,0.6)',
          fontSize: '0.75rem',
          color: 'var(--text-main)',
          pointerEvents: 'none'
        }}>
          <div style={{ fontWeight: 700, color: 'var(--primary-cyan)', marginBottom: '4px' }}>
            Score: {score}/5 Complexity Factors:
          </div>
          <ul style={{ paddingLeft: '14px', margin: 0, color: 'var(--text-muted)' }}>
            {reasons.map((reason, idx) => (
              <li key={idx} style={{ marginBottom: '2px' }}>{reason}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
