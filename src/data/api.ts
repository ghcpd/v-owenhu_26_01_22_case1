import { equipmentItems } from './items';
import { userProfiles } from './users';
import { EquipmentItem, UserProfile } from '../types';

const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

export type FeedTab = 'trending' | 'new' | 'meta';

export interface FeedItem extends EquipmentItem {
  ratingCount: number;
  commentCount: number;
}

const mapToFeed = (items: EquipmentItem[]): FeedItem[] =>
  items.map((item) => ({
    ...item,
    ratingCount: item.reviews.reduce((sum, review) => sum + review.rating, 0),
    commentCount: item.reviews.reduce((sum, review) => sum + review.replies.length, item.reviews.length),
  }));

export const fetchFeed = async (tab: FeedTab, page: number): Promise<FeedItem[]> => {
  await delay(280);
  const base = mapToFeed(equipmentItems);
  if (tab === 'trending') {
    return base.sort((a, b) => b.ratingCount - a.ratingCount).slice(0, 6 + page * 3);
  }
  if (tab === 'meta') {
    return base.sort((a, b) => b.builds.length - a.builds.length).slice(0, 6 + page * 3);
  }
  return base
    .sort((a, b) => new Date(b.reviews[0]?.createdAt ?? '').getTime() - new Date(a.reviews[0]?.createdAt ?? '').getTime())
    .slice(0, 6 + page * 3);
};

export const fetchEquipmentById = async (id: string): Promise<EquipmentItem | undefined> => {
  await delay(180);
  return equipmentItems.find((item) => item.id === id);
};

export const fetchEquipmentList = async (): Promise<EquipmentItem[]> => {
  await delay(160);
  return equipmentItems;
};

export const fetchUserProfile = async (username: string): Promise<UserProfile | undefined> => {
  await delay(220);
  return userProfiles.find((profile) => profile.username.toLowerCase() === username.toLowerCase());
};

export interface SearchFilters {
  rarity?: string;
  element?: string;
  minLevel?: number;
  clazz?: string;
  sort?: 'stats' | 'recent';
}

export const searchEquipment = async (keyword: string, filters: SearchFilters): Promise<EquipmentItem[]> => {
  await delay(200);
  const lower = keyword.toLowerCase();
  const matchesText = (item: EquipmentItem): boolean =>
    item.name.toLowerCase().includes(lower) || item.description.toLowerCase().includes(lower) || item.lore.toLowerCase().includes(lower);

  const filtered = equipmentItems.filter((item) => (keyword.trim() ? matchesText(item) : true));

  const byRarity = filters.rarity ? filtered.filter((item) => item.rarity === filters.rarity) : filtered;
  const byElement = filters.element ? byRarity.filter((item) => item.element === filters.element) : byRarity;
  const byLevel = filters.minLevel ? byElement.filter((item) => item.levelRequirement >= filters.minLevel) : byElement;
  const byClass = filters.clazz ? byLevel.filter((item) => item.classCompatibility.includes(filters.clazz)) : byLevel;

  if (filters.sort === 'stats') {
    return [...byClass].sort((a, b) =>
      Object.values(b.stats).reduce((sum, value) => sum + value, 0) - Object.values(a.stats).reduce((sum, value) => sum + value, 0),
    );
  }

  if (filters.sort === 'recent') {
    return [...byClass].sort(
      (a, b) => new Date(b.reviews[0]?.createdAt ?? '').getTime() - new Date(a.reviews[0]?.createdAt ?? '').getTime(),
    );
  }

  return byClass;
};
