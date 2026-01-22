/**
 * Core type definitions for GameVault
 * All structures are strongly typed with no implicit any
 */

// Rarity levels for equipment
export type Rarity = 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary';

// Equipment categories
export type EquipmentType = 'Weapon' | 'Armor' | 'Accessory' | 'Consumable';

// Game genre/theme categories
export type GameGenre = 'Fantasy' | 'Sci-Fi' | 'Cyberpunk' | 'Post-Apocalyptic';

// Element types for equipment
export type ElementType = 'Fire' | 'Ice' | 'Lightning' | 'Nature' | 'Dark' | 'Light' | 'Physical' | 'Void';

// Character classes
export type CharacterClass = 'Warrior' | 'Mage' | 'Rogue' | 'Ranger' | 'Paladin' | 'Necromancer' | 'Engineer' | 'Hacker';

// Vote state for optimistic UI updates
export type VoteState = 'upvoted' | 'downvoted' | null;

// Equipment stats interface
export interface EquipmentStats {
  attack?: number;
  defense?: number;
  health?: number;
  mana?: number;
  criticalChance?: number;
  criticalDamage?: number;
  speed?: number;
  luck?: number;
  elementalDamage?: number;
  resistance?: number;
}

// Equipment interface
export interface Equipment {
  id: string;
  name: string;
  rarity: Rarity;
  type: EquipmentType;
  genre: GameGenre;
  element: ElementType;
  levelRequirement: number;
  classRequirement: CharacterClass[];
  description: string;
  lore: string; // Markdown content
  usageGuide: string; // Markdown content
  stats: EquipmentStats;
  thumbnail: string;
  upvotes: number;
  downvotes: number;
  commentCount: number;
  createdAt: string;
  updatedAt: string;
  isTrending: boolean;
  isNew: boolean;
  isMetaBuild: boolean;
}

// User profile titles
export type UserTitle = 
  | 'Grandmaster Crafter' 
  | 'Theorycrafter' 
  | 'Lore Keeper' 
  | 'Item Hunter' 
  | 'Build Master'
  | 'Rookie Adventurer';

// User profile interface
export interface UserProfile {
  id: string;
  username: string;
  displayName: string;
  title: UserTitle;
  avatar: string;
  bannerImage: string;
  bio: string;
  stats: {
    itemsDiscovered: number;
    topBuildsCreated: number;
    communityReputation: number;
    followersCount: number;
    followingCount: number;
  };
  joinedAt: string;
  isVerified: boolean;
}

// Review/Build interface
export interface Review {
  id: string;
  equipmentId: string;
  userId: string;
  user: UserProfile;
  title: string;
  content: string; // Markdown content
  rating: number; // 1-5 stars
  upvotes: number;
  downvotes: number;
  createdAt: string;
  updatedAt: string;
}

// Comment interface with nested structure
export interface Comment {
  id: string;
  equipmentId: string;
  userId: string;
  user: UserProfile;
  content: string;
  upvotes: number;
  downvotes: number;
  createdAt: string;
  parentId: string | null;
  replies: Comment[];
}

// Feed tab types
export type FeedTab = 'trending' | 'new' | 'meta';

// Sort options for search/reviews
export type SortOption = 'highest-stats' | 'most-recent' | 'most-popular';
export type ReviewSortOption = 'rating' | 'date';

// Filter state interface
export interface FilterState {
  rarity: Rarity[];
  element: ElementType[];
  levelRange: [number, number];
  classRequirement: CharacterClass[];
  type: EquipmentType[];
  genre: GameGenre[];
}

// Profile content tabs
export type ProfileTab = 'inventory' | 'saved' | 'guides' | 'following';

// Inventory item (equipment in user's collection)
export interface InventoryItem {
  equipmentId: string;
  addedAt: string;
  notes: string;
  isFavorite: boolean;
}

// Build guide interface
export interface BuildGuide {
  id: string;
  userId: string;
  title: string;
  description: string;
  content: string; // Markdown
  equipmentIds: string[];
  upvotes: number;
  downvotes: number;
  createdAt: string;
  updatedAt: string;
}

// Search suggestion interface
export interface SearchSuggestion {
  type: 'equipment' | 'user' | 'guide';
  id: string;
  name: string;
  thumbnail?: string;
  rarity?: Rarity;
}
