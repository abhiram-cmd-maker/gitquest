import React from 'react';
import { Search, Sparkles, Code2, Clock, CheckCircle2, ShieldCheck } from 'lucide-react';

const POPULAR_SKILLS = [
  { id: 'react', name: 'React', icon: '⚛️' },
  { id: 'typescript', name: 'TypeScript', icon: '🟦' },
  { id: 'python', name: 'Python', icon: '🐍' },
  { id: 'rust', name: 'Rust', icon: '🦀' },
  { id: 'go', name: 'Go', icon: '🐹' },
  { id: 'vue', name: 'Vue.js', icon: '💚' },
  { id: 'node', name: 'Node.js', icon: '🟢' },
  { id: 'cpp', name: 'C++', icon: '⚡' }
];

export function HeroHeader({ 
  selectedLanguages, 
  onToggleLanguage, 
  searchTerm, 
  onSearchChange,
  totalResults = 0,
  isMock = false 
}) {
  return (
    <section style={{
      padding: '40px 24px 20px 24px',
      maxWidth: '1280px',
      margin: '0 auto',
      textAlign: 'center'
    }}>
      {/* Pill Badge */}
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        background: 'rgba(56, 189, 248, 0.1)',
        border: '1px solid rgba(56, 189, 248, 0.25)',
        padding: '6px 14px',
        borderRadius: '9999px',
        fontSize: '0.825rem',
        color: 'var(--primary-cyan)',
        fontWeight: 600,
        marginBottom: '20px'
      }}>
        <Sparkles size={14} />
        <span>Powered by GitHub REST API & AI Complexity Engine</span>
      </div>

      {/* Main Headline */}
      <h1 style={{
        fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)',
        fontWeight: 800,
        lineHeight: 1.15,
        marginBottom: '16px',
        letterSpacing: '-0.03em'
      }}>
        Stop searching. Start <span className="gradient-text">contributing</span>.
      </h1>

      <p style={{
        fontSize: '1.1rem',
        color: 'var(--text-muted)',
        maxWidth: '680px',
        margin: '0 auto 32px auto',
        lineHeight: 1.6
      }}>
        Discover curated beginner-friendly GitHub issues tailored to your skills.
        Get predicted resolution times, <span style={{ color: '#38bdf8' }}>difficulty scores</span>, and 1-click PR helpers.
      </p>

      {/* Main Search Input */}
      <div style={{
        maxWidth: '640px',
        margin: '0 auto 28px auto',
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute',
          left: '16px',
          top: '50%',
          transform: 'translateY(-50%)',
          color: 'var(--text-dim)',
          display: 'flex',
          alignItems: 'center'
        }}>
          <Search size={20} />
        </div>
        <input 
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search issue title, bug keywords, or repo name (e.g. 'navbar', 'docs', 'type definitions')..."
          className="input-field"
          style={{
            paddingLeft: '48px',
            paddingRight: '16px',
            paddingTop: '16px',
            paddingBottom: '16px',
            fontSize: '1rem',
            borderRadius: 'var(--radius-md)',
            background: 'rgba(18, 24, 38, 0.85)',
            boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
            border: '1px solid rgba(255, 255, 255, 0.12)'
          }}
        />
      </div>

      {/* Fast Skill Filter Pills */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '8px',
        maxWidth: '820px',
        margin: '0 auto 24px auto'
      }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)', alignSelf: 'center', marginRight: '6px' }}>
          Filter Stack:
        </span>
        {POPULAR_SKILLS.map((skill) => {
          const isSelected = selectedLanguages.includes(skill.name);
          return (
            <button
              key={skill.id}
              onClick={() => onToggleLanguage(skill.name)}
              className="btn btn-sm"
              style={{
                borderRadius: '9999px',
                background: isSelected 
                  ? 'linear-gradient(135deg, rgba(56, 189, 248, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%)' 
                  : 'rgba(255, 255, 255, 0.04)',
                border: isSelected 
                  ? '1px solid var(--primary-cyan)' 
                  : '1px solid var(--border-color)',
                color: isSelected ? '#38bdf8' : 'var(--text-muted)',
                padding: '6px 14px',
                fontSize: '0.85rem',
                transition: 'var(--transition-fast)'
              }}
            >
              <span>{skill.icon}</span>
              <span>{skill.name}</span>
            </button>
          );
        })}
      </div>

      {/* Info Status Banner */}
      {isMock && (
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(245, 158, 11, 0.12)',
          border: '1px solid rgba(245, 158, 11, 0.3)',
          padding: '8px 16px',
          borderRadius: 'var(--radius-md)',
          fontSize: '0.85rem',
          color: '#fbbf24',
          marginTop: '12px'
        }}>
          <ShieldCheck size={16} />
          <span>Showing cached verified issues demo data (GitHub unauthenticated rate limit reached or offline mode). Add a PAT token above for live search.</span>
        </div>
      )}
    </section>
  );
}
