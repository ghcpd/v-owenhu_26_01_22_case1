import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility function to merge Tailwind CSS classes
 * Combines clsx for conditional classes with tailwind-merge for conflict resolution
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Get the CSS class for rarity glow effects
 */
export function getRarityClass(rarity: string): string {
  const rarityMap: Record<string, string> = {
    Common: 'rarity-common',
    Uncommon: 'rarity-uncommon',
    Rare: 'rarity-rare',
    Epic: 'rarity-epic',
    Legendary: 'rarity-legendary',
  };
  return rarityMap[rarity] || 'rarity-common';
}

/**
 * Get the color for rarity badges
 */
export function getRarityColor(rarity: string): string {
  const colorMap: Record<string, string> = {
    Common: 'bg-rarity-common text-gray-900',
    Uncommon: 'bg-rarity-uncommon text-gray-900',
    Rare: 'bg-rarity-rare text-white',
    Epic: 'bg-rarity-epic text-white',
    Legendary: 'bg-rarity-legendary text-gray-900',
  };
  return colorMap[rarity] || 'bg-rarity-common text-gray-900';
}

/**
 * Get border color for rarity
 */
export function getRarityBorderColor(rarity: string): string {
  const borderMap: Record<string, string> = {
    Common: 'border-rarity-common/50',
    Uncommon: 'border-rarity-uncommon/50',
    Rare: 'border-rarity-rare/50',
    Epic: 'border-rarity-epic/50',
    Legendary: 'border-rarity-legendary/50',
  };
  return borderMap[rarity] || 'border-rarity-common/50';
}

/**
 * Get glow shadow for rarity
 */
export function getRarityGlow(rarity: string): string {
  const glowMap: Record<string, string> = {
    Common: 'shadow-rarity-common/20',
    Uncommon: 'shadow-rarity-uncommon/30',
    Rare: 'shadow-rarity-rare/40',
    Epic: 'shadow-rarity-epic/50',
    Legendary: 'shadow-rarity-legendary/60',
  };
  return glowMap[rarity] || 'shadow-rarity-common/20';
}

/**
 * Format number with K/M suffix
 */
export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

/**
 * Format date to relative time
 */
export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffWeeks = Math.floor(diffDays / 7);
  const diffMonths = Math.floor(diffDays / 30);

  if (diffMonths > 0) return `${diffMonths}mo ago`;
  if (diffWeeks > 0) return `${diffWeeks}w ago`;
  if (diffDays > 0) return `${diffDays}d ago`;
  if (diffHours > 0) return `${diffHours}h ago`;
  if (diffMins > 0) return `${diffMins}m ago`;
  return 'Just now';
}

/**
 * Truncate text with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

/**
 * Highlight matched keywords in text
 */
export function highlightKeywords(text: string, keywords: string): string {
  if (!keywords.trim()) return text;
  
  const words = keywords.trim().split(/\s+/).filter(Boolean);
  let result = text;
  
  words.forEach((word) => {
    const regex = new RegExp(`(${word})`, 'gi');
    result = result.replace(regex, '<mark class="search-highlight">$1</mark>');
  });
  
  return result;
}

/**
 * Calculate total stats value for sorting
 */
export function calculateTotalStats(stats: Record<string, number | undefined>): number {
  return Object.values(stats).reduce<number>((sum, val) => sum + (val || 0), 0);
}

/**
 * Generate placeholder image URL based on equipment type
 */
export function getPlaceholderImage(type: string, id: string): string {
  const colors: Record<string, string> = {
    Weapon: '6366f1',
    Armor: '22c55e',
    Accessory: 'a855f7',
    Consumable: 'f59e0b',
  };
  const color = colors[type] || '6366f1';
  return `https://via.placeholder.com/200x200/${color}/ffffff?text=${encodeURIComponent(id.slice(0, 3).toUpperCase())}`;
}
