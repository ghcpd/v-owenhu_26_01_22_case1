import { Badge } from '@/components/ui/badge';
import { getRarityColor, getRarityGlow } from '@/lib/formatters';
import { Rarity } from '@/types';
import { cn } from '@/lib/utils';

interface RarityBadgeProps {
  rarity: Rarity;
  className?: string;
}

export function RarityBadge({ rarity, className }: RarityBadgeProps) {
  return (
    <Badge
      className={cn(
        'font-bold uppercase tracking-wider shadow-lg',
        getRarityColor(rarity),
        getRarityGlow(rarity),
        className
      )}
    >
      {rarity}
    </Badge>
  );
}
