import React from 'react';
import { Star, MessageSquare, ExternalLink, Bookmark, Code, Clock, Eye, Sparkles } from 'lucide-react';
import { DifficultyBadge } from './DifficultyBadge';
import { formatCompactNumber, formatRelativeTime, cleanMarkdownSnippet } from '../utils/formatters';

export function IssueCard({ 
  issue, 
  isSaved = false, 
  onToggleSave, 
  onInspect 
}) {
  const {
    title,
    html_url,
    number,
    comments = 0,
    body,
    updated_at,
    created_at,
    user,
    repo_name = 'open-source/repo',
    repo_stars = 1200,
    language,
    labels = [],
    difficulty
  } = issue;

  return (
    <article className="glass-card" style={{
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      position: 'relative'
    }}>
      <div>
        {/* Top Header: Repo info + Stars + Bookmark */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '12px'
        }}>
          {/* Repo Avatar & Path */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden' }}>
            <img 
              src={user?.avatar_url || 'https://github.githubassets.com/favicons/favicon.png'} 
              alt={repo_name}
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '6px',
                border: '1px solid rgba(255,255,255,0.1)'
              }}
              onError={(e) => {
                e.target.src = 'https://github.githubassets.com/favicons/favicon.png';
              }}
            />
            <span style={{
              fontSize: '0.85rem',
              fontWeight: 600,
              color: 'var(--text-muted)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}>
              {repo_name}
            </span>
          </div>

          {/* Right badges: Stars & Bookmark */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.75rem',
              color: 'var(--accent-amber)',
              background: 'rgba(245, 158, 11, 0.1)',
              padding: '2px 8px',
              borderRadius: '999px',
              fontWeight: 600
            }}>
              <Star size={11} fill="currentColor" />
              <span>{formatCompactNumber(repo_stars)}</span>
            </span>

            {/* Bookmark button */}
            <button
              onClick={() => onToggleSave(issue)}
              className="btn btn-ghost btn-sm"
              style={{
                padding: '4px 6px',
                color: isSaved ? 'var(--accent-amber)' : 'var(--text-dim)'
              }}
              title={isSaved ? 'Remove from Saved' : 'Save Issue'}
            >
              <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        {/* Issue Title */}
        <h3 
          onClick={() => onInspect(issue)}
          style={{
            fontSize: '1.05rem',
            lineHeight: 1.4,
            fontWeight: 700,
            marginBottom: '10px',
            color: 'var(--text-main)',
            cursor: 'pointer',
            transition: 'var(--transition-fast)'
          }}
          onMouseEnter={(e) => e.target.style.color = 'var(--primary-cyan)'}
          onMouseLeave={(e) => e.target.style.color = 'var(--text-main)'}
        >
          #{number} {title}
        </h3>

        {/* Clean Snippet Body */}
        <p style={{
          fontSize: '0.85rem',
          color: 'var(--text-muted)',
          marginBottom: '16px',
          lineHeight: 1.5,
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {cleanMarkdownSnippet(body, 150)}
        </p>

        {/* Difficulty & Estimated Resolution Time */}
        <div style={{ marginBottom: '14px' }}>
          <DifficultyBadge difficulty={difficulty} />
        </div>

        {/* Issue Labels */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
          {language && (
            <span className="badge badge-tag" style={{ background: 'rgba(139, 92, 246, 0.15)', color: '#a78bfa', borderColor: 'rgba(139, 92, 246, 0.3)' }}>
              {language}
            </span>
          )}
          {labels.slice(0, 3).map((lbl, idx) => {
            const lName = typeof lbl === 'string' ? lbl : lbl.name;
            return (
              <span key={idx} className="badge badge-tag" style={{ fontSize: '0.7rem' }}>
                {lName}
              </span>
            );
          })}
        </div>
      </div>

      {/* Footer Info & Action Controls */}
      <div style={{
        paddingTop: '12px',
        borderTop: '1px solid rgba(255, 255, 255, 0.06)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: '0.775rem',
        color: 'var(--text-dim)'
      }}>
        {/* Comments & Date */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <MessageSquare size={13} />
            <span>{comments}</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={13} />
            <span>{formatRelativeTime(updated_at || created_at)}</span>
          </span>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={() => onInspect(issue)}
            className="btn btn-secondary btn-sm"
            style={{ padding: '4px 10px', fontSize: '0.775rem' }}
          >
            <Eye size={13} />
            <span>Inspect</span>
          </button>

          <a
            href={html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-emerald btn-sm"
            style={{ padding: '4px 10px', fontSize: '0.775rem' }}
          >
            <span>GitHub</span>
            <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </article>
  );
}
