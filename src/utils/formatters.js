/**
 * Format numbers like 224000 to "224k"
 */
export function formatCompactNumber(num) {
  if (!num) return '0';
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
  return num.toString();
}

/**
 * Format ISO date string into relative time ("2 days ago", "4 hours ago")
 */
export function formatRelativeTime(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);

  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

/**
 * Simple markdown text cleaner for preview card snippets
 */
export function cleanMarkdownSnippet(text, maxLength = 160) {
  if (!text) return '';
  const cleaned = text
    .replace(/#+\s?/g, '') // remove headings
    .replace(/```[\s\S]*?```/g, '[code snippet]') // remove code blocks
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // link formatting
    .replace(/[*_~`]/g, '')
    .trim();

  if (cleaned.length <= maxLength) return cleaned;
  return cleaned.substring(0, maxLength) + '...';
}
