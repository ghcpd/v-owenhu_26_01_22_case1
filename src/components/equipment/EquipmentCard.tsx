/**
 * EquipmentCard component for displaying equipment in feeds and lists
 * Shows thumbnail, stats, rarity, and voting controls
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Bookmark, BookmarkCheck, ChevronDown, ChevronUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RarityBadge } from './RarityBadge';
import { VotingBar, IconVotingBar } from './VotingBar';
import { cn, truncateText, formatNumber, getRarityBorderColor, getRarityClass } from '@/lib/utils';
import { useInventoryStore } from '@/stores/useInventoryStore';
import type { Equipment } from '@/types';

interface EquipmentCardProps {
  equipment: Equipment;
  variant?: 'default' | 'compact' | 'featured';
  className?: string;
}

export function EquipmentCard({ equipment, variant = 'default', className }: EquipmentCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Get voting state and actions from store
  const { vote, getVoteState, getAdjustedVotes, toggleSaved, isSaved } = useInventoryStore();

  const voteState = getVoteState(equipment.id);
  const { upvotes, downvotes } = getAdjustedVotes(
    equipment.id,
    equipment.upvotes,
    equipment.downvotes
  );
  const saved = isSaved(equipment.id);

  const handleVote = (voteType: 'upvote' | 'downvote') => {
    vote(equipment.id, voteType);
  };

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleSaved(equipment.id);
  };

  // Compact variant for sidebars and lists
  if (variant === 'compact') {
    return (
      <Link to={`/equipment/${equipment.id}`}>
        <Card
          className={cn(
            'group hover:bg-accent/50 transition-colors cursor-pointer',
            getRarityBorderColor(equipment.rarity),
            className
          )}
        >
          <CardContent className="p-3 flex items-center gap-3">
            <div
              className={cn(
                'w-12 h-12 rounded-md overflow-hidden flex-shrink-0',
                getRarityClass(equipment.rarity)
              )}
            >
              <img
                src={equipment.thumbnail}
                alt={equipment.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-sm truncate group-hover:text-gaming-neon transition-colors">
                {equipment.name}
              </h4>
              <div className="flex items-center gap-2 mt-1">
                <RarityBadge rarity={equipment.rarity} size="sm" />
                <span className="text-xs text-muted-foreground">Lv.{equipment.levelRequirement}</span>
              </div>
            </div>
            <div className="text-xs text-muted-foreground hidden sm:block">
              {formatNumber(upvotes - downvotes)}
            </div>
          </CardContent>
        </Card>
      </Link>
    );
  }

  // Featured variant for hero sections
  if (variant === 'featured') {
    return (
      <Link to={`/equipment/${equipment.id}`}>
        <Card
          className={cn(
            'group overflow-hidden relative feed-item transition-all duration-300',
            'border-2',
            getRarityBorderColor(equipment.rarity),
            getRarityClass(equipment.rarity),
            className
          )}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-10" />
          <img
            src={equipment.thumbnail}
            alt={equipment.name}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <CardContent className="relative z-20 p-4 -mt-20">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <RarityBadge rarity={equipment.rarity} />
                  <Badge variant="secondary">{equipment.type}</Badge>
                  {equipment.isTrending && (
                    <Badge variant="destructive" className="text-[10px]">🔥 Trending</Badge>
                  )}
                </div>
                <h3 className="text-lg font-bold group-hover:text-gaming-neon transition-colors">
                  {equipment.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {truncateText(equipment.description, 100)}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between mt-4">
              <VotingBar
                upvotes={upvotes}
                downvotes={downvotes}
                voteState={voteState}
                onVote={handleVote}
                size="sm"
              />
              <div className="flex items-center gap-3 text-muted-foreground">
                <span className="flex items-center gap-1 text-sm">
                  <MessageCircle size={14} />
                  {equipment.commentCount}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={handleSave}
                >
                  {saved ? (
                    <BookmarkCheck size={16} className="text-gaming-accent" />
                  ) : (
                    <Bookmark size={16} />
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    );
  }

  // Default variant
  return (
    <Card
      className={cn(
        'group feed-item transition-all duration-300 overflow-hidden',
        'border',
        getRarityBorderColor(equipment.rarity),
        className
      )}
    >
      <CardContent className="p-0">
        <Link to={`/equipment/${equipment.id}`} className="block">
          {/* Header section with thumbnail */}
          <div className="flex gap-4 p-4">
            <div
              className={cn(
                'w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden flex-shrink-0',
                getRarityClass(equipment.rarity)
              )}
            >
              <img
                src={equipment.thumbnail}
                alt={equipment.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </div>

            <div className="flex-1 min-w-0">
              {/* Badges row */}
              <div className="flex flex-wrap items-center gap-1.5 mb-2">
                <RarityBadge rarity={equipment.rarity} />
                <Badge variant="secondary" className="text-[10px]">{equipment.type}</Badge>
                <Badge variant="outline" className="text-[10px]">{equipment.element}</Badge>
                {equipment.isNew && (
                  <Badge className="bg-gaming-neon text-black text-[10px]">NEW</Badge>
                )}
                {equipment.isMetaBuild && (
                  <Badge className="bg-gaming-accent text-white text-[10px]">META</Badge>
                )}
              </div>

              {/* Title */}
              <h3 className="font-bold text-base md:text-lg group-hover:text-gaming-neon transition-colors line-clamp-1">
                {equipment.name}
              </h3>

              {/* Description */}
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                {equipment.description}
              </p>

              {/* Stats preview */}
              <div className="flex flex-wrap gap-2 mt-2 text-xs">
                {equipment.stats.attack && (
                  <span className="text-gaming-fire">⚔️ {equipment.stats.attack}</span>
                )}
                {equipment.stats.defense && (
                  <span className="text-gaming-ice">🛡️ {equipment.stats.defense}</span>
                )}
                {equipment.stats.health && (
                  <span className="text-gaming-nature">❤️ {equipment.stats.health}</span>
                )}
                <span className="text-muted-foreground">Lv.{equipment.levelRequirement}+</span>
              </div>
            </div>
          </div>
        </Link>

        {/* Expandable lore section */}
        <div className="border-t border-border">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-between px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors"
          >
            <span>Read More</span>
            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {/* Expandable content with smooth transition */}
          <div
            className={cn(
              'expand-transition',
              isExpanded ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
            )}
          >
            <div className="px-4 pb-4 text-sm text-muted-foreground">
              <p className="line-clamp-4">{equipment.lore.substring(0, 300)}...</p>
              <Link
                to={`/equipment/${equipment.id}`}
                className="text-gaming-accent hover:underline inline-block mt-2"
              >
                View full details →
              </Link>
            </div>
          </div>
        </div>

        {/* Footer with voting and actions */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-secondary/30">
          {/* Desktop voting bar */}
          <div className="hidden md:block">
            <VotingBar
              upvotes={upvotes}
              downvotes={downvotes}
              voteState={voteState}
              onVote={handleVote}
              size="sm"
            />
          </div>

          {/* Mobile icon-only voting */}
          <div className="md:hidden">
            <IconVotingBar
              upvotes={upvotes}
              downvotes={downvotes}
              voteState={voteState}
              onVote={handleVote}
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <MessageCircle size={14} />
              <span className="hidden sm:inline">{equipment.commentCount} comments</span>
              <span className="sm:hidden">{equipment.commentCount}</span>
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={handleSave}
            >
              {saved ? (
                <BookmarkCheck size={16} className="text-gaming-accent" />
              ) : (
                <Bookmark size={16} />
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
