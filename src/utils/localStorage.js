const SAVED_ISSUES_KEY = 'gitquest_saved_issues';
const PAT_TOKEN_KEY = 'gitquest_pat_token';

export function getSavedIssues() {
  try {
    const data = localStorage.getItem(SAVED_ISSUES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

export function saveIssueToStorage(issue) {
  const current = getSavedIssues();
  if (current.some(item => item.id === issue.id)) return current;
  const updated = [{ ...issue, savedAt: new Date().toISOString(), status: 'Saved' }, ...current];
  localStorage.setItem(SAVED_ISSUES_KEY, JSON.stringify(updated));
  return updated;
}

export function removeSavedIssueFromStorage(issueId) {
  const current = getSavedIssues();
  const updated = current.filter(item => item.id !== issueId);
  localStorage.setItem(SAVED_ISSUES_KEY, JSON.stringify(updated));
  return updated;
}

export function updateSavedIssueStatus(issueId, status) {
  const current = getSavedIssues();
  const updated = current.map(item => item.id === issueId ? { ...item, status } : item);
  localStorage.setItem(SAVED_ISSUES_KEY, JSON.stringify(updated));
  return updated;
}

export function getPATToken() {
  return localStorage.getItem(PAT_TOKEN_KEY) || '';
}

export function savePATToken(token) {
  localStorage.setItem(PAT_TOKEN_KEY, token.trim());
}
