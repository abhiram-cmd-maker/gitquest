import React from 'react';
import { IssueCard } from './IssueCard';
import { Sparkles, AlertCircle } from 'lucide-react';

export function IssueGrid({
  issues = [],
  loading = false,
  savedIssueIds = [],
  onToggleSave,
  onInspect,
  onResetFilters
}) {
  if (loading) {
    return (
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '20px'
      }}>
        {[1, 2, 3, 4, 5, 6].map((idx) => (
          <div key={idx} className="glass-card" style={{ padding: '20px', height: '260px' }}>
            <div className="skeleton" style={{ height: '24px', width: '60%', marginBottom: '16px' }}></div>
            <div className="skeleton" style={{ height: '20px', width: '90%', marginBottom: '12px' }}></div>
            <div className="skeleton" style={{ height: '16px', width: '100%', marginBottom: '8px' }}></div>
            <div className="skeleton" style={{ height: '16px', width: '80%', marginBottom: '24px' }}></div>
            <div className="skeleton" style={{ height: '32px', width: '40%' }}></div>
          </div>
        ))}
      </div>
    );
  }

  if (issues.length === 0) {
    return (
      <div className="glass-panel" style={{
        padding: '60px 20px',
        textAlign: 'center',
        borderRadius: 'var(--radius-md)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '16px'
      }}>
        <div style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'rgba(56, 189, 248, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--primary-cyan)'
        }}>
          <AlertCircle size={32} />
        </div>
        <h3 style={{ fontSize: '1.25rem' }}>No issues found matching your filters</h3>
        <p style={{ color: 'var(--text-muted)', maxWidth: '450px', fontSize: '0.9rem' }}>
          Try clearing your language selection or adjusting the difficulty filter to explore more open-source repositories.
        </p>
        <button onClick={onResetFilters} className="btn btn-primary btn-sm">
          <span>Reset All Filters</span>
        </button>
      </div>
    );
  }

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
      gap: '20px'
    }}>
      {issues.map((issue) => (
        <IssueCard
          key={issue.id}
          issue={issue}
          isSaved={savedIssueIds.includes(issue.id)}
          onToggleSave={onToggleSave}
          onInspect={onInspect}
        />
      ))}
    </div>
  );
}
