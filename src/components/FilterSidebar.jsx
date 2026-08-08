import React from 'react';
import { SlidersHorizontal, RotateCcw, Flame, Star, Clock, Filter, ArrowUpDown } from 'lucide-react';
import { formatCompactNumber } from '../utils/formatters';

export function FilterSidebar({
  difficultyFilter,
  onDifficultyChange,
  maxTimeFilter,
  onMaxTimeChange,
  selectedLabels,
  onToggleLabel,
  minStars,
  onMinStarsChange,
  sortBy,
  onSortChange,
  onResetFilters
}) {
  const DIFFICULTY_OPTIONS = [
    { value: 'all', label: 'All Levels' },
    { value: 'Quick Win', label: '⚡ Quick Win (~15-30m)' },
    { value: 'Starter', label: '🌱 Starter (~45m)' },
    { value: 'Moderate', label: '🔥 Moderate (~1-2h)' },
    { value: 'Challenging', label: '🏆 Challenging (~3h+)' }
  ];

  const TIME_OPTIONS = [
    { value: 'all', label: 'Any Duration' },
    { value: '30m', label: 'Under 30 mins' },
    { value: '1h', label: 'Under 1 hour' },
    { value: '2h', label: 'Under 2 hours' }
  ];

  const LABEL_OPTIONS = [
    { id: 'good first issue', label: 'good first issue' },
    { id: 'help wanted', label: 'help wanted' },
    { id: 'documentation', label: 'documentation' },
    { id: 'bug', label: 'bug' }
  ];

  const SORT_OPTIONS = [
    { value: 'newest', label: 'Newest Created' },
    { value: 'easiest', label: 'Easiest Difficulty' },
    { value: 'stars', label: 'Most Repo Stars' },
    { value: 'least_comments', label: 'Least Comments (Unclaimed)' }
  ];

  return (
    <aside className="glass-panel" style={{
      borderRadius: 'var(--radius-md)',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    }}>
      {/* Sidebar Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <SlidersHorizontal size={18} color="var(--primary-cyan)" />
          <h3 style={{ fontSize: '1rem' }}>Filter & Refine</h3>
        </div>
        <button
          onClick={onResetFilters}
          className="btn btn-ghost btn-sm"
          style={{ padding: '4px 8px', fontSize: '0.75rem', color: 'var(--text-dim)' }}
        >
          <RotateCcw size={12} />
          <span>Reset</span>
        </button>
      </div>

      {/* Sort Selector */}
      <div>
        <label style={{
          display: 'block',
          fontSize: '0.8rem',
          fontWeight: 600,
          color: 'var(--text-muted)',
          marginBottom: '8px'
        }}>
          <ArrowUpDown size={12} style={{ display: 'inline', marginRight: '4px' }} />
          Sort Order
        </label>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="input-field"
          style={{ cursor: 'pointer', padding: '8px 12px', fontSize: '0.85rem' }}
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value} style={{ background: '#0f1624' }}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Difficulty Level */}
      <div>
        <label style={{
          display: 'block',
          fontSize: '0.8rem',
          fontWeight: 600,
          color: 'var(--text-muted)',
          marginBottom: '8px'
        }}>
          Difficulty Score
        </label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {DIFFICULTY_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => onDifficultyChange(opt.value)}
              className="btn btn-sm"
              style={{
                justifyContent: 'flex-start',
                background: difficultyFilter === opt.value 
                  ? 'rgba(56, 189, 248, 0.15)' 
                  : 'transparent',
                border: difficultyFilter === opt.value 
                  ? '1px solid rgba(56, 189, 248, 0.3)' 
                  : '1px solid transparent',
                color: difficultyFilter === opt.value ? 'var(--primary-cyan)' : 'var(--text-muted)',
                fontSize: '0.825rem',
                padding: '6px 10px'
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Max Resolution Time */}
      <div>
        <label style={{
          display: 'block',
          fontSize: '0.8rem',
          fontWeight: 600,
          color: 'var(--text-muted)',
          marginBottom: '8px'
        }}>
          <Clock size={12} style={{ display: 'inline', marginRight: '4px' }} />
          Max Resolution Time
        </label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {TIME_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => onMaxTimeChange(opt.value)}
              className="btn btn-sm"
              style={{
                background: maxTimeFilter === opt.value 
                  ? 'rgba(16, 185, 129, 0.15)' 
                  : 'rgba(255, 255, 255, 0.03)',
                border: maxTimeFilter === opt.value 
                  ? '1px solid rgba(16, 185, 129, 0.4)' 
                  : '1px solid var(--border-color)',
                color: maxTimeFilter === opt.value ? '#34d399' : 'var(--text-muted)',
                fontSize: '0.775rem',
                padding: '4px 10px'
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Issue Label Toggles */}
      <div>
        <label style={{
          display: 'block',
          fontSize: '0.8rem',
          fontWeight: 600,
          color: 'var(--text-muted)',
          marginBottom: '8px'
        }}>
          GitHub Issue Tags
        </label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {LABEL_OPTIONS.map((lbl) => {
            const isChecked = selectedLabels.includes(lbl.id);
            return (
              <label
                key={lbl.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '0.825rem',
                  color: isChecked ? 'var(--text-main)' : 'var(--text-dim)',
                  cursor: 'pointer'
                }}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => onToggleLabel(lbl.id)}
                  style={{ accentColor: 'var(--primary-cyan)', cursor: 'pointer' }}
                />
                <span>{lbl.label}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Minimum Repository Stars */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
          <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>
            Min Repo Stars
          </label>
          <span style={{ fontSize: '0.8rem', color: 'var(--accent-amber)', fontWeight: 700 }}>
            {minStars === 0 ? 'Any' : `${formatCompactNumber(minStars)}+ ⭐`}
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="20000"
          step="500"
          value={minStars}
          onChange={(e) => onMinStarsChange(Number(e.target.value))}
          style={{ width: '100%', accentColor: 'var(--primary-cyan)', cursor: 'pointer' }}
        />
      </div>
    </aside>
  );
}
