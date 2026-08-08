import React, { useState } from 'react';
import { X, ExternalLink, Trash2, CheckCircle2, Bookmark, Flame, ArrowRight } from 'lucide-react';
import { DifficultyBadge } from './DifficultyBadge';

export function SavedIssuesModal({
  isOpen,
  onClose,
  savedIssues = [],
  onRemoveSave,
  onUpdateStatus
}) {
  const [activeStatusTab, setActiveStatusTab] = useState('all');

  if (!isOpen) return null;

  const STATUSES = ['Saved', 'Working On It', 'PR Submitted', 'Merged'];

  const filtered = activeStatusTab === 'all' 
    ? savedIssues 
    : savedIssues.filter(item => item.status === activeStatusTab);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '720px' }}>
        
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Bookmark size={20} color="var(--accent-amber)" />
            <h2 style={{ fontSize: '1.2rem' }}>My Saved Contribution Roadmap</h2>
          </div>
          <button onClick={onClose} className="btn btn-ghost btn-sm" style={{ padding: '6px' }}>
            <X size={20} />
          </button>
        </div>

        {/* Status Filter Tabs */}
        <div style={{
          padding: '12px 24px',
          background: 'rgba(9, 13, 22, 0.6)',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          gap: '8px',
          overflowX: 'auto'
        }}>
          <button
            onClick={() => setActiveStatusTab('all')}
            className="btn btn-sm"
            style={{
              background: activeStatusTab === 'all' ? 'var(--primary-cyan)' : 'transparent',
              color: activeStatusTab === 'all' ? '#000' : 'var(--text-muted)',
              fontSize: '0.8rem'
            }}
          >
            All ({savedIssues.length})
          </button>
          {STATUSES.map((st) => {
            const count = savedIssues.filter(i => i.status === st).length;
            return (
              <button
                key={st}
                onClick={() => setActiveStatusTab(st)}
                className="btn btn-sm"
                style={{
                  background: activeStatusTab === st ? 'rgba(56, 189, 248, 0.2)' : 'transparent',
                  border: activeStatusTab === st ? '1px solid var(--primary-cyan)' : '1px solid transparent',
                  color: activeStatusTab === st ? 'var(--primary-cyan)' : 'var(--text-muted)',
                  fontSize: '0.8rem'
                }}
              >
                {st} ({count})
              </button>
            );
          })}
        </div>

        {/* List of Saved Items */}
        <div style={{ padding: '24px', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-dim)' }}>
              <p>No saved issues in this status category.</p>
            </div>
          ) : (
            filtered.map((item) => (
              <div key={item.id} className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
                  <div>
                    <span className="badge badge-tag" style={{ fontSize: '0.7rem', marginBottom: '4px' }}>
                      {item.repo_name}
                    </span>
                    <h4 style={{ fontSize: '0.95rem', color: 'var(--text-main)', margin: '4px 0' }}>
                      #{item.number} {item.title}
                    </h4>
                  </div>
                  
                  <button
                    onClick={() => onRemoveSave(item.id)}
                    className="btn btn-ghost btn-sm"
                    style={{ color: 'var(--accent-rose)', padding: '4px' }}
                    title="Remove from saved"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                  <DifficultyBadge difficulty={item.difficulty} />

                  {/* Status Dropdown */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Status:</span>
                    <select
                      value={item.status || 'Saved'}
                      onChange={(e) => onUpdateStatus(item.id, e.target.value)}
                      className="input-field"
                      style={{ padding: '4px 8px', fontSize: '0.75rem', width: 'auto' }}
                    >
                      {STATUSES.map(st => (
                        <option key={st} value={st} style={{ background: '#0f1624' }}>{st}</option>
                      ))}
                    </select>

                    <a
                      href={item.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-emerald btn-sm"
                      style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                    >
                      <span>Open</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
