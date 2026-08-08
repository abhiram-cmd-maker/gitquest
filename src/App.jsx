import React, { useState, useEffect, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { HeroHeader } from './components/HeroHeader';
import { FilterSidebar } from './components/FilterSidebar';
import { IssueGrid } from './components/IssueGrid';
import { IssueDetailModal } from './components/IssueDetailModal';
import { SavedIssuesModal } from './components/SavedIssuesModal';
import { TokenSettingsModal } from './components/TokenSettingsModal';
import { PRTemplateModal } from './components/PRTemplateModal';

import { fetchGitHubIssues } from './services/githubApi';
import { 
  getSavedIssues, 
  saveIssueToStorage, 
  removeSavedIssueFromStorage, 
  updateSavedIssueStatus,
  getPATToken,
  savePATToken
} from './utils/localStorage';

export default function App() {
  // Filter States
  const [selectedLanguages, setSelectedLanguages] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [maxTimeFilter, setMaxTimeFilter] = useState('all');
  const [selectedLabels, setSelectedLabels] = useState(['good first issue']);
  const [minStars, setMinStars] = useState(0);
  const [sortBy, setSortBy] = useState('newest');

  // Data & API States
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isMockData, setIsMockData] = useState(false);
  const [apiError, setApiError] = useState(null);
  const [patToken, setPatToken] = useState(() => getPATToken());

  // Saved Issues & Modals State
  const [savedIssues, setSavedIssues] = useState(() => getSavedIssues());
  const [inspectingIssue, setInspectingIssue] = useState(null);
  const [prTemplateIssue, setPrTemplateIssue] = useState(null);
  const [isSavedModalOpen, setIsSavedModalOpen] = useState(false);
  const [isTokenModalOpen, setIsTokenModalOpen] = useState(false);

  // Fetch Issues on filter/token change
  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    const loadData = async () => {
      const res = await fetchGitHubIssues({
        languages: selectedLanguages,
        labels: selectedLabels,
        searchTerm,
        token: patToken
      });

      if (isMounted) {
        setIssues(res.issues || []);
        setIsMockData(res.isMock);
        setApiError(res.error);
        setLoading(false);
      }
    };

    const timer = setTimeout(() => {
      loadData();
    }, 400); // 400ms debounce for search input

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [selectedLanguages, selectedLabels, searchTerm, patToken]);

  // Handle skill tag toggling
  const handleToggleLanguage = (lang) => {
    setSelectedLanguages(prev => 
      prev.includes(lang) ? prev.filter(l => l !== lang) : [...prev, lang]
    );
  };

  // Handle issue label toggling
  const handleToggleLabel = (labelId) => {
    setSelectedLabels(prev =>
      prev.includes(labelId) ? prev.filter(l => l !== labelId) : [...prev, labelId]
    );
  };

  // Handle Bookmarks
  const handleToggleSaveIssue = (issue) => {
    const exists = savedIssues.some(item => item.id === issue.id);
    let updated;
    if (exists) {
      updated = removeSavedIssueFromStorage(issue.id);
    } else {
      updated = saveIssueToStorage(issue);
    }
    setSavedIssues(updated);
  };

  const handleUpdateSavedStatus = (issueId, newStatus) => {
    const updated = updateSavedIssueStatus(issueId, newStatus);
    setSavedIssues(updated);
  };

  const handleSavePATToken = (newToken) => {
    savePATToken(newToken);
    setPatToken(newToken);
  };

  const handleResetFilters = () => {
    setSelectedLanguages([]);
    setSearchTerm('');
    setDifficultyFilter('all');
    setMaxTimeFilter('all');
    setSelectedLabels(['good first issue']);
    setMinStars(0);
    setSortBy('newest');
  };

  // Filter & Sort Issues locally
  const filteredAndSortedIssues = useMemo(() => {
    let result = [...issues];

    // 1. Difficulty Level Filter
    if (difficultyFilter !== 'all') {
      result = result.filter(item => item.difficulty?.label === difficultyFilter);
    }

    // 2. Max Time Filter
    if (maxTimeFilter === '30m') {
      result = result.filter(item => item.difficulty?.score <= 1.5);
    } else if (maxTimeFilter === '1h') {
      result = result.filter(item => item.difficulty?.score <= 2.5);
    } else if (maxTimeFilter === '2h') {
      result = result.filter(item => item.difficulty?.score <= 3.8);
    }

    // 3. Min Repo Stars Filter
    if (minStars > 0) {
      result = result.filter(item => (item.repo_stars || 0) >= minStars);
    }

    // 4. Sorting
    result.sort((a, b) => {
      if (sortBy === 'easiest') {
        return (a.difficulty?.score || 3) - (b.difficulty?.score || 3);
      }
      if (sortBy === 'stars') {
        return (b.repo_stars || 0) - (a.repo_stars || 0);
      }
      if (sortBy === 'least_comments') {
        return (a.comments || 0) - (b.comments || 0);
      }
      // default: newest
      return new Date(b.created_at || 0) - new Date(a.created_at || 0);
    });

    return result;
  }, [issues, difficultyFilter, maxTimeFilter, minStars, sortBy]);

  const savedIssueIds = useMemo(() => savedIssues.map(i => i.id), [savedIssues]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Navigation Header */}
      <Navbar
        savedCount={savedIssues.length}
        onOpenSaved={() => setIsSavedModalOpen(true)}
        onOpenTokenModal={() => setIsTokenModalOpen(true)}
      />

      {/* Hero Search Banner */}
      <HeroHeader
        selectedLanguages={selectedLanguages}
        onToggleLanguage={handleToggleLanguage}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        totalResults={filteredAndSortedIssues.length}
        isMock={isMockData}
      />

      {/* Main Content Explorer Grid & Sidebar */}
      <main style={{
        flex: 1,
        maxWidth: '1280px',
        width: '100%',
        margin: '0 auto',
        padding: '0 24px 60px 24px'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(250px, 280px) 1fr',
          gap: '24px',
          alignItems: 'start'
        }}>
          {/* Filter Sidebar */}
          <FilterSidebar
            difficultyFilter={difficultyFilter}
            onDifficultyChange={setDifficultyFilter}
            maxTimeFilter={maxTimeFilter}
            onMaxTimeChange={setMaxTimeFilter}
            selectedLabels={selectedLabels}
            onToggleLabel={handleToggleLabel}
            minStars={minStars}
            onMinStarsChange={setMinStars}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onResetFilters={handleResetFilters}
          />

          {/* Issue Cards Grid Section */}
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '16px'
            }}>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
                Open Contributions ({filteredAndSortedIssues.length})
              </h2>

              <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                {loading ? 'Searching GitHub...' : 'Updated live'}
              </span>
            </div>

            <IssueGrid
              issues={filteredAndSortedIssues}
              loading={loading}
              savedIssueIds={savedIssueIds}
              onToggleSave={handleToggleSaveIssue}
              onInspect={(issue) => setInspectingIssue(issue)}
              onResetFilters={handleResetFilters}
            />
          </div>
        </div>
      </main>

      {/* Modals */}
      <IssueDetailModal
        issue={inspectingIssue}
        onClose={() => setInspectingIssue(null)}
        isSaved={inspectingIssue ? savedIssueIds.includes(inspectingIssue.id) : false}
        onToggleSave={handleToggleSaveIssue}
        onOpenPRTemplate={(issue) => setPrTemplateIssue(issue)}
      />

      <SavedIssuesModal
        isOpen={isSavedModalOpen}
        onClose={() => setIsSavedModalOpen(false)}
        savedIssues={savedIssues}
        onRemoveSave={(id) => setSavedIssues(removeSavedIssueFromStorage(id))}
        onUpdateStatus={handleUpdateSavedStatus}
      />

      <TokenSettingsModal
        isOpen={isTokenModalOpen}
        onClose={() => setIsTokenModalOpen(false)}
        currentToken={patToken}
        onSaveToken={handleSavePATToken}
      />

      <PRTemplateModal
        issue={prTemplateIssue}
        onClose={() => setPrTemplateIssue(null)}
      />

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid var(--border-color)',
        padding: '24px',
        textAlign: 'center',
        color: 'var(--text-dim)',
        fontSize: '0.85rem'
      }}>
        <p>GitQuest — Empowering developers to make meaningful open source contributions.</p>
      </footer>
    </div>
  );
}
