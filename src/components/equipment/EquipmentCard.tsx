import { Link } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { RarityBadge } from '@/components/shared/RarityBadge';
import { RatingButtons } from '@/components/shared/RatingButtons';
import { Equipment } from '@/types';
import { truncateText, getRarityGlow } from '@/lib/formatters';
import { cn } from '@/lib/utils';

interface EquipmentCardProps {
  equipment: Equipment;
}

export function EquipmentCard({ equipment }: EquipmentCardProps) {
  const stats = Object.entries(equipment.stats)
    .filter(([, value]) => value !== undefined)
    .slice(0, 3);

  return (
    <Link to={`/equipment/${equipment.id}`}>
      <Card
        className={cn(
          'group overflow-hidden bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-all duration-300 hover:scale-[1.02] cursor-pointer shadow-xl',
          getRarityGlow(equipment.rarity)
        )}
      >
        <div className="relative h-48 overflow-hidden">
          <img
            src={equipment.image}
            alt={equipment.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
          <div className="absolute top-2 right-2">
            <RarityBadge rarity={equipment.rarity} />
          </div>
        </div>

        <CardContent className="p-4 space-y-3">
          <div>
            <h3 className="text-lg font-bold text-white group-hover:text-orange-400 transition-colors">
              {equipment.name}
            </h3>
            <p className="text-sm text-gray-400 mt-1">
              {truncateText(equipment.description, 100)}
            </p>
          </div>

          {/* Stats Preview */}
          <div className="flex flex-wrap gap-2">
            {stats.map(([key, value]) => (
              <div
                key={key}
                className="flex items-center space-x-1 bg-slate-800 px-2 py-1 rounded text-xs"
              >
                <span className="text-gray-400 capitalize">{key}:</span>
                <span className="text-orange-400 font-bold">{value}</span>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-800">
            <RatingButtons
              id={equipment.id}
              upvotes={equipment.upvotes}
              downvotes={equipment.downvotes}
              compact
            />
            <div className="flex items-center space-x-1 text-gray-400 text-sm">
              <MessageSquare className="h-4 w-4" />
              <span>{equipment.commentCount}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
