import { Rarity } from '@/types';

/**
 * Get the color class for a rarity level
 * Used throughout the app for consistent rarity-based coloring
 */
export function getRarityColor(rarity: Rarity): string {
  const rarityColors: Record<Rarity, string> = {
    Common: 'text-gray-400 border-gray-400',
    Uncommon: 'text-green-400 border-green-400',
    Rare: 'text-blue-400 border-blue-400',
    Epic: 'text-purple-400 border-purple-400',
    Legendary: 'text-orange-400 border-orange-400',
    Mythic: 'text-red-400 border-red-400',
  };
  return rarityColors[rarity];
}

/**
 * Get the background glow color for a rarity level
 */
export function getRarityGlow(rarity: Rarity): string {
  const glowColors: Record<Rarity, string> = {
    Common: 'shadow-gray-400/20',
    Uncommon: 'shadow-green-400/20',
    Rare: 'shadow-blue-400/20',
    Epic: 'shadow-purple-400/20',
    Legendary: 'shadow-orange-400/20',
    Mythic: 'shadow-red-400/20',
  };
  return glowColors[rarity];
}

/**
 * Format a date string to a relative time (e.g., "2 days ago")
 */
export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return 'just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)}d ago`;
  if (diffInSeconds < 31536000) return `${Math.floor(diffInSeconds / 2592000)}mo ago`;
  return `${Math.floor(diffInSeconds / 31536000)}y ago`;
}

/**
 * Format a number with commas (e.g., 1000 -> "1,000")
 */
export function formatNumber(num: number): string {
  return num.toLocaleString();
}

/**
 * Calculate net score from upvotes and downvotes
 */
export function calculateScore(upvotes: number, downvotes: number): number {
  return upvotes - downvotes;
}

/**
 * Truncate text to a specified length with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

/**
 * Highlight matched keywords in text
 * Used in search results to emphasize matching terms
 */
export function highlightKeywords(text: string, keywords: string): string {
  if (!keywords.trim()) return text;
  
  const keywordArray = keywords.split(' ').filter(k => k.length > 0);
  let highlightedText = text;
  
  keywordArray.forEach(keyword => {
    const regex = new RegExp(`(${keyword})`, 'gi');
    highlightedText = highlightedText.replace(regex, '<mark class="bg-yellow-300 dark:bg-yellow-600">$1</mark>');
  });
  
  return highlightedText;
}
