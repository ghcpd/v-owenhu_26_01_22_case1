/**
 * RarityBadge component displays the rarity level of equipment
 * with appropriate styling and glow effects
 */

import { Badge } from '@/components/ui/badge';
import type { Rarity } from '@/types';
import { cn } from '@/lib/utils';

interface RarityBadgeProps {
  rarity: Rarity;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

// Map rarity to badge variant
const rarityVariantMap: Record<Rarity, 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'> = {
  Common: 'common',
  Uncommon: 'uncommon',
  Rare: 'rare',
  Epic: 'epic',
  Legendary: 'legendary',
};

export function RarityBadge({ rarity, className, size = 'md' }: RarityBadgeProps) {
  const sizeClasses = {
    sm: 'text-[10px] px-1.5 py-0',
    md: 'text-xs px-2.5 py-0.5',
    lg: 'text-sm px-3 py-1',
  };

  return (
    <Badge
      variant={rarityVariantMap[rarity]}
      className={cn(sizeClasses[size], className)}
    >
      {rarity}
    </Badge>
  );
}
