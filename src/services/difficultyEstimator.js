/**
 * Difficulty Estimator & Time Resolution Predictor
 * Evaluates issue complexity based on comments, labels, body text structure, repository stargazers, and age.
 */
export function calculateDifficulty(issue) {
  let score = 2; // Default starting score (out of 5)
  const reasons = [];

  const commentCount = issue.comments || 0;
  const labels = (issue.labels || []).map(l => (typeof l === 'string' ? l : l.name || '').toLowerCase());
  const bodyText = issue.body || '';
  const repoStars = issue.repoStars || issue.stargazers_count || 1500;

  // 1. Label Analysis
  const easyKeywords = ['good first issue', 'good-first-issue', 'beginner', 'first-timers-only', 'documentation', 'docs', 'starter', 'easy', 'typo'];
  const hardKeywords = ['bug', 'refactor', 'breaking change', 'architecture', 'performance', 'security', 'complex', 'epic'];

  const hasEasyLabel = labels.some(lbl => easyKeywords.some(kw => lbl.includes(kw)));
  const hasHardLabel = labels.some(lbl => hardKeywords.some(kw => lbl.includes(kw)));

  if (hasEasyLabel) {
    score -= 1;
    reasons.push('Tagged with beginner-friendly label');
  }
  if (hasHardLabel) {
    score += 1;
    reasons.push('Contains technical bug or refactoring label');
  }

  // 2. Comment Count Analysis
  if (commentCount === 0) {
    score -= 0.5;
    reasons.push('Unclaimed issue (0 comments)');
  } else if (commentCount <= 2) {
    reasons.push('Low discussion overhead (1-2 comments)');
  } else if (commentCount >= 8) {
    score += 1.5;
    reasons.push('Heavy community discussion (8+ comments)');
  } else if (commentCount >= 4) {
    score += 0.5;
    reasons.push('Active ongoing discussion');
  }

  // 3. Body Text & Technical Complexity Indicators
  if (bodyText.length < 250) {
    score -= 0.5;
    reasons.push('Short concise scope');
  } else if (bodyText.length > 2000) {
    score += 0.5;
    reasons.push('Extensive issue spec or detailed context');
  }

  // Code snippets in issue body often indicate stack trace debugging
  const codeBlockMatches = (bodyText.match(/```/g) || []).length;
  if (codeBlockMatches >= 4) {
    score += 0.5;
    reasons.push('Multiple code snippet / log traces to analyze');
  }

  // Clamp score between 1 and 5
  const finalScore = Math.min(Math.max(Math.round(score * 10) / 10, 1), 5);

  // Map score to Label & Estimated Time
  let label = 'Starter';
  let badgeClass = 'badge-easy';
  let estimatedTime = '~30 mins';

  if (finalScore <= 1.5) {
    label = 'Quick Win';
    badgeClass = 'badge-easy';
    estimatedTime = '~15-30m';
  } else if (finalScore <= 2.5) {
    label = 'Starter';
    badgeClass = 'badge-easy';
    estimatedTime = '~45m';
  } else if (finalScore <= 3.8) {
    label = 'Moderate';
    badgeClass = 'badge-moderate';
    estimatedTime = '~1-2 hours';
  } else {
    label = 'Challenging';
    badgeClass = 'badge-hard';
    estimatedTime = '~3-4+ hours';
  }

  return {
    score: finalScore,
    label,
    badgeClass,
    estimatedTime,
    reasons: reasons.slice(0, 3) // Return top 3 reasons
  };
}
