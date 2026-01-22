// Core Type Definitions for GameVault

export type Rarity = 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary' | 'Mythic';

export type EquipmentType = 'Weapon' | 'Armor' | 'Accessory' | 'Consumable';

export type Element = 'Fire' | 'Water' | 'Earth' | 'Wind' | 'Lightning' | 'Dark' | 'Light' | 'Neutral';

export type GameGenre = 'Fantasy' | 'Sci-Fi' | 'Cyberpunk' | 'Post-Apocalyptic';

export interface Equipment {
  id: string;
  name: string;
  description: string;
  rarity: Rarity;
  type: EquipmentType;
  element: Element;
  genre: GameGenre;
  levelRequirement: number;
  image: string;
  stats: {
    attack?: number;
    defense?: number;
    health?: number;
    mana?: number;
    criticalChance?: number;
    speed?: number;
  };
  lore: string;
  usageGuide: string;
  upvotes: number;
  downvotes: number;
  commentCount: number;
  createdAt: string;
  createdBy: string;
}

export interface User {
  id: string;
  username: string;
  avatar: string;
  banner: string;
  bio: string;
  title: string;
  stats: {
    itemsDiscovered: number;
    topBuildsCreated: number;
    communityReputation: number;
  };
  joinedDate: string;
}

export interface Build {
  id: string;
  equipmentId: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  title: string;
  content: string;
  rating: number;
  upvotes: number;
  downvotes: number;
  createdAt: string;
}

export interface Comment {
  id: string;
  equipmentId: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  upvotes: number;
  downvotes: number;
  createdAt: string;
  parentId: string | null; // For nested comments
  replies?: Comment[];
}

export type SortOption = 'rating' | 'date' | 'stats' | 'recent';

export type FeedTab = 'trending' | 'new' | 'builds';

export type VoteType = 'upvote' | 'downvote' | null;

export interface RatingState {
  [key: string]: VoteType; // key is equipmentId or buildId or commentId
}
