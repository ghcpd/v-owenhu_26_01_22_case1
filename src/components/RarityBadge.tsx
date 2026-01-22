import * as React from 'react';
import { Rarity } from '../types';
import { Badge } from './ui/badge';

const rarityTone: Record<Rarity, 'info' | 'warning' | 'success' | 'neutral'> = {
  Common: 'neutral',
  Rare: 'info',
  Epic: 'warning',
  Legendary: 'success',
};

export const RarityBadge: React.FC<{ rarity: Rarity }> = ({ rarity }) => <Badge tone={rarityTone[rarity]}>{rarity}</Badge>;
