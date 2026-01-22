export type Rarity = 'Common' | 'Rare' | 'Epic' | 'Legendary';
export type EquipmentType = 'Weapon' | 'Armor' | 'Accessory' | 'Consumable';
export type Element = 'Fire' | 'Ice' | 'Arcane' | 'Tech' | 'Void' | 'Nature';

export interface Review {
  id: string;
  user: string;
  title: string;
  rating: number;
  createdAt: string;
  body: string;
  replies: Array<{ id: string; user: string; body: string; createdAt: string }>;
}

export interface BuildGuide {
  id: string;
  author: string;
  markdown: string;
  upvotes: number;
  downvotes: number;
}

export interface EquipmentItem {
  id: string;
  name: string;
  rarity: Rarity;
  type: EquipmentType;
  element: Element;
  levelRequirement: number;
  classCompatibility: string[];
  description: string;
  lore: string;
  usage: string;
  stats: Record<string, number>;
  thumbnail: string;
  reviews: Review[];
  builds: BuildGuide[];
  tags: string[];
}

export interface UserProfile {
  username: string;
  title: string;
  avatar: string;
  banner: string;
  bio: string;
  stats: {
    itemsDiscovered: number;
    topBuilds: number;
    reputation: number;
  };
  inventory: string[];
  saved: string[];
  guides: BuildGuide[];
  following: string[];
}

export interface VoteState {
  upvoted: boolean;
  downvoted: boolean;
}
