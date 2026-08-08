import React, { useState } from 'react';
import { X, ExternalLink, Copy, Check, Terminal, MessageSquare, Star, Bookmark, ShieldCheck, Sparkles } from 'lucide-react';
import { DifficultyBadge } from './DifficultyBadge';
import { formatCompactNumber, formatRelativeTime } from '../utils/formatters';

export function IssueDetailModal({ 
  issue, 
  onClose, 
  isSaved, 
  onToggleSave,
  onOpenPRTemplate
}) {
  const [copiedClone, setCopiedClone] = useState(false);

  if (!issue) return null;

  const {
    title,
    html_url,
    number,
    body,
    user,
    repo_name,
    repo_stars = 0,
    comments = 0,
    created_at,
    labels = [],
    difficulty
  } = issue;

  const cloneCommand = `git clone https://github.com/${repo_name}.git\ncd ${repo_name.split('/')[1] || 'repo'}`;

  const handleCopyClone = () => {
    navigator.clipboard.writeText(cloneCommand);
    setCopiedClone(true);
    setTimeout(() => setCopiedClone(false), 2000);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '780px' }}>
        
        {/* Modal Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '16px'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span className="badge badge-tag" style={{ background: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8' }}>
                {repo_name}
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--accent-amber)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Star size={12} fill="currentColor" />
                {formatCompactNumber(repo_stars)}
              </span>
            </div>
            <h2 style={{ fontSize: '1.25rem', lineHeight: 1.3 }}>
              #{number} {title}
            </h2>
          </div>

          <button onClick={onClose} className="btn btn-ghost btn-sm" style={{ padding: '6px' }}>
            <X size={20} />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div style={{ padding: '24px', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Difficulty & Time Breakdown Banner */}
          <div className="glass-panel" style={{ padding: '16px', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                Complexity Analysis
              </span>
              <DifficultyBadge difficulty={difficulty} />
            </div>

            {difficulty?.reasons && (
              <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                <strong>Factors considered:</strong> {difficulty.reasons.join(' • ')}
              </div>
            )}
          </div>

          {/* Quick Git Setup Snippet */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <label style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Terminal size={14} color="var(--primary-cyan)" />
                <span>Quick Setup (Clone Repo)</span>
              </label>
              <button
                onClick={handleCopyClone}
                className="btn btn-ghost btn-sm"
                style={{ padding: '2px 8px', fontSize: '0.75rem', color: copiedClone ? 'var(--primary-emerald)' : 'var(--primary-cyan)' }}
              >
                {copiedClone ? <Check size={13} /> : <Copy size={13} />}
                <span>{copiedClone ? 'Copied!' : 'Copy Code'}</span>
              </button>
            </div>
            <pre className="code-block" style={{ whiteSpace: 'pre-wrap' }}>
              {cloneCommand}
            </pre>
          </div>

          {/* Issue Description Body */}
          <div>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '10px' }}>
              Issue Details & Specification
            </h4>
            <div style={{
              background: 'rgba(9, 13, 22, 0.6)',
              border: '1px solid rgba(255, 255, 255, 0.06)',
              borderRadius: 'var(--radius-sm)',
              padding: '16px',
              fontSize: '0.9rem',
              lineHeight: 1.6,
              color: 'var(--text-main)',
              whiteSpace: 'pre-wrap',
              maxHeight: '280px',
              overflowY: 'auto'
            }}>
              {body}
            </div>
          </div>

          {/* Maintainer Info */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            <img 
              src={user?.avatar_url} 
              alt={user?.login}
              style={{ width: '28px', height: '28px', borderRadius: '50%' }}
            />
            <span>Opened by <strong>@{user?.login}</strong> • {formatRelativeTime(created_at)}</span>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div style={{
          padding: '16px 24px',
          borderTop: '1px solid var(--border-color)',
          background: 'rgba(9, 13, 22, 0.9)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <button
            onClick={() => onToggleSave(issue)}
            className="btn btn-secondary btn-sm"
          >
            <Bookmark size={15} color={isSaved ? 'var(--accent-amber)' : 'currentColor'} />
            <span>{isSaved ? 'Bookmarked' : 'Save for Later'}</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              onClick={() => onOpenPRTemplate(issue)}
              className="btn btn-secondary btn-sm"
              title="Generate polite message to comment on GitHub issue for assignment"
            >
              <MessageSquare size={14} color="var(--primary-cyan)" />
              <span>Generate PR Comment</span>
            </button>

            <a
              href={html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-emerald btn-sm"
            >
              <span>Open on GitHub</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
