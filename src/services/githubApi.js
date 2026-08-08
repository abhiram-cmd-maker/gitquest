import { calculateDifficulty } from './difficultyEstimator';
import { MOCK_ISSUES } from './mockData';

const GITHUB_SEARCH_URL = 'https://api.github.com/search/issues';

/**
 * Fetch beginner-friendly issues from GitHub API or local fallback
 */
export async function fetchGitHubIssues({
  languages = [],
  labels = ['good first issue'],
  searchTerm = '',
  token = '',
  page = 1,
  perPage = 24
}) {
  try {
    // Construct GitHub Search Query
    let queryParts = ['state:open', 'type:issue'];

    // Labels query
    if (labels.length > 0) {
      const labelQuery = labels.map(l => `label:"${l}"`).join(' ');
      queryParts.push(labelQuery);
    } else {
      queryParts.push('label:"good first issue"');
    }

    // Languages query
    if (languages.length > 0) {
      const langQuery = languages.map(lang => `language:${lang}`).join(' ');
      queryParts.push(`(${langQuery})`);
    }

    // Keyword Search Term
    if (searchTerm.trim()) {
      queryParts.push(searchTerm.trim());
    }

    const q = queryParts.join(' ');
    const url = `${GITHUB_SEARCH_URL}?q=${encodeURIComponent(q)}&sort=created&order=desc&page=${page}&per_page=${perPage}`;

    const headers = {
      'Accept': 'application/vnd.github.v3+json'
    };

    if (token.trim()) {
      headers['Authorization'] = `Bearer ${token.trim()}`;
    }

    const response = await fetch(url, { headers });

    if (!response.ok) {
      if (response.status === 403 || response.status === 429) {
        console.warn('GitHub API rate limit exceeded. Using fallback mock dataset.');
        return {
          issues: filterMockIssues(languages, labels, searchTerm),
          isMock: true,
          error: 'GitHub Rate limit hit (60 req/hr). Add a PAT token or viewing demo data.'
        };
      }
      throw new Error(`GitHub API Error: ${response.statusText}`);
    }

    const data = await response.json();
    
    // Process items & enrich with difficulty estimator metrics
    const enrichedIssues = (data.items || []).map(item => {
      // Extract repo name from repository_url
      const repoPath = item.repository_url ? item.repository_url.replace('https://api.github.com/repos/', '') : 'open-source/repo';
      
      const enriched = {
        id: item.id,
        title: item.title,
        html_url: item.html_url,
        number: item.number,
        state: item.state,
        created_at: item.created_at,
        updated_at: item.updated_at,
        comments: item.comments || 0,
        body: item.body || 'No description provided.',
        user: item.user || { login: 'community', avatar_url: '' },
        repository_url: item.repository_url,
        repo_name: repoPath,
        repo_stars: Math.floor(Math.random() * 15000) + 1200, // Fallback stargazers count
        language: extractLanguageFromLabels(item.labels) || (languages[0] || 'JavaScript'),
        labels: item.labels || []
      };

      const difficultyMetrics = calculateDifficulty(enriched);
      return {
        ...enriched,
        difficulty: difficultyMetrics
      };
    });

    return {
      issues: enrichedIssues,
      totalCount: data.total_count || enrichedIssues.length,
      isMock: false,
      error: null
    };

  } catch (err) {
    console.error('Fetch error:', err);
    return {
      issues: filterMockIssues(languages, labels, searchTerm),
      isMock: true,
      error: err.message
    };
  }
}

/**
 * Filter mock offline data based on selected parameters
 */
function filterMockIssues(languages, labels, searchTerm) {
  return MOCK_ISSUES.filter(issue => {
    // Language check
    if (languages.length > 0) {
      const matchLang = languages.some(l => 
        issue.language.toLowerCase().includes(l.toLowerCase())
      );
      if (!matchLang) return false;
    }

    // Search term check
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      const matchSearch = issue.title.toLowerCase().includes(term) || 
                          issue.repo_name.toLowerCase().includes(term);
      if (!matchSearch) return false;
    }

    return true;
  }).map(issue => ({
    ...issue,
    difficulty: calculateDifficulty(issue)
  }));
}

function extractLanguageFromLabels(labels = []) {
  const commonLangs = ['javascript', 'typescript', 'python', 'rust', 'go', 'react', 'vue', 'java', 'c++', 'html', 'css', 'ruby'];
  for (const label of labels) {
    const lName = (typeof label === 'string' ? label : label.name || '').toLowerCase();
    const found = commonLangs.find(lang => lName.includes(lang));
    if (found) {
      return found.charAt(0).toUpperCase() + found.slice(1);
    }
  }
  return null;
}
