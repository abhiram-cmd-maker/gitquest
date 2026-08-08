import React, { useState } from 'react';
import { X, Copy, Check, MessageSquare, Sparkles } from 'lucide-react';

export function PRTemplateModal({ issue, onClose }) {
  const [copied, setCopied] = useState(false);
  const [experienceLevel, setExperienceLevel] = useState('beginner');

  if (!issue) return null;

  const repoName = issue.repo_name || 'repo';
  const issueNumber = issue.number || '123';

  let message = `Hi team! 👋\n\nI would love to work on resolving issue #${issueNumber}. Could you please assign this to me?\n\nI have reviewed the repository guidelines and am ready to submit a Pull Request. Thanks!`;

  if (experienceLevel === 'detailed') {
    message = `Hello maintainers! 👋\n\nI'm interested in contributing to ${repoName}. I've reviewed issue #${issueNumber} and have a solution ready in mind using ${issue.language || 'the stack'}.\n\nCould you please assign this issue to me so I can get started on the PR?\n\nThank you!`;
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '560px' }}>
        
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <MessageSquare size={20} color="var(--primary-emerald)" />
            <h2 style={{ fontSize: '1.2rem' }}>Maintainer Assignment Helper</h2>
          </div>
          <button onClick={onClose} className="btn btn-ghost btn-sm" style={{ padding: '6px' }}>
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Copy and paste this polite comment into the GitHub issue section to request assignment before creating a Pull Request!
          </p>

          {/* Style Selector */}
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={() => setExperienceLevel('beginner')}
              className="btn btn-sm"
              style={{
                background: experienceLevel === 'beginner' ? 'rgba(56, 189, 248, 0.15)' : 'transparent',
                border: experienceLevel === 'beginner' ? '1px solid var(--primary-cyan)' : '1px solid var(--border-color)',
                color: experienceLevel === 'beginner' ? 'var(--primary-cyan)' : 'var(--text-muted)'
              }}
            >
              Short & Friendly
            </button>
            <button
              onClick={() => setExperienceLevel('detailed')}
              className="btn btn-sm"
              style={{
                background: experienceLevel === 'detailed' ? 'rgba(16, 185, 129, 0.15)' : 'transparent',
                border: experienceLevel === 'detailed' ? '1px solid var(--primary-emerald)' : '1px solid var(--border-color)',
                color: experienceLevel === 'detailed' ? '#34d399' : 'var(--text-muted)'
              }}
            >
              Detailed / Stack Specific
            </button>
          </div>

          {/* Code message */}
          <pre className="code-block" style={{ minHeight: '120px', whiteSpace: 'pre-wrap' }}>
            {message}
          </pre>

          {/* Copy Button */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
            <button
              onClick={handleCopy}
              className="btn btn-emerald btn-sm"
              style={{ padding: '8px 16px' }}
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Comment Message'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
