import * as React from 'react';
import { Flame, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { FeedItem } from '../../data/api';
import { Card } from '../../components/ui/card';
import { RarityBadge } from '../../components/RarityBadge';
import { RatingBar } from '../../components/RatingBar';

interface EquipmentCardProps {
  item: FeedItem;
}

export const EquipmentCard: React.FC<EquipmentCardProps> = ({ item }) => {
  const navigate = useNavigate();
  return (
    <Card className="flex flex-col overflow-hidden md:flex-row">
      <img
        src={`${item.thumbnail}&sat=-30`}
        alt={item.name}
        className="h-40 w-full object-cover md:h-auto md:w-48"
      />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="font-display text-lg text-white">{item.name}</div>
            <div className="text-xs uppercase tracking-wide text-gray-400">{item.type}</div>
          </div>
          <RarityBadge rarity={item.rarity} />
        </div>
        <p className="line-clamp-2 text-sm text-gray-300">{item.description}</p>
        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400">
          <span className="flex items-center gap-1"><Flame className="h-4 w-4 text-amber-400" /> {item.ratingCount} rating pts</span>
          <span className="flex items-center gap-1"><MessageSquare className="h-4 w-4" /> {item.commentCount} comments</span>
          <span className="rounded-full bg-white/5 px-2 py-1">Lvl {item.levelRequirement}</span>
        </div>
        <div className="mt-auto flex items-center justify-between">
          <button
            type="button"
            className="text-sm font-semibold text-vault-neon hover:underline"
            onClick={() => navigate(`/equipment/${item.id}`)}
          >
            View details
          </button>
          <RatingBar baseScore={item.ratingCount} compact />
        </div>
      </div>
    </Card>
  );
};
