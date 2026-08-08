import React from 'react';
import { Sparkles, Bookmark, Key, Github, Flame, Zap } from 'lucide-react';

export function Navbar({ savedCount = 0, onOpenSaved, onOpenTokenModal }) {
  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'rgba(9, 13, 22, 0.85)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
      padding: '14px 24px'
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #0284c7 0%, #8b5cf6 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 20px rgba(56, 189, 248, 0.4)'
          }}>
            <Zap size={22} color="#fff" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }} className="gradient-text">
                GitQuest
              </span>
              <span className="badge badge-tag" style={{ fontSize: '0.65rem', padding: '2px 6px' }}>
                PRO 1.0
              </span>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
              Open Source Contribution Pathfinder
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* PAT Token Button */}
          <button 
            onClick={onOpenTokenModal}
            className="btn btn-secondary btn-sm"
            title="Configure GitHub PAT Token for higher API rate limits"
          >
            <Key size={15} color="var(--primary-cyan)" />
            <span style={{ display: 'inline' }}>API Access</span>
          </button>

          {/* Bookmarks Counter Button */}
          <button 
            onClick={onOpenSaved}
            className="btn btn-secondary btn-sm"
            style={{ position: 'relative' }}
          >
            <Bookmark size={15} color="var(--accent-amber)" />
            <span>Saved</span>
            {savedCount > 0 && (
              <span style={{
                background: 'var(--accent-amber)',
                color: '#000',
                fontSize: '0.7rem',
                fontWeight: 700,
                borderRadius: '999px',
                padding: '1px 6px',
                marginLeft: '4px'
              }}>
                {savedCount}
              </span>
            )}
          </button>

          {/* GitHub Star Link */}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <Github size={15} />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
