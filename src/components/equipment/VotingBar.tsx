/**
 * VotingBar component for upvote/downvote functionality
 * Implements optimistic UI updates with mutually exclusive states
 */

import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn, formatNumber } from '@/lib/utils';
import type { VoteState } from '@/types';

interface VotingBarProps {
  upvotes: number;
  downvotes: number;
  voteState: VoteState;
  onVote: (voteType: 'upvote' | 'downvote') => void;
  size?: 'sm' | 'md' | 'lg';
  showCounts?: boolean;
  vertical?: boolean;
  className?: string;
}

export function VotingBar({
  upvotes,
  downvotes,
  voteState,
  onVote,
  size = 'md',
  showCounts = true,
  vertical = false,
  className,
}: VotingBarProps) {
  const sizeConfig = {
    sm: { icon: 14, button: 'h-7 w-7' as const, text: 'text-xs' },
    md: { icon: 18, button: 'h-9 w-9' as const, text: 'text-sm' },
    lg: { icon: 22, button: 'h-11 w-11' as const, text: 'text-base' },
  };

  const config = sizeConfig[size];

  return (
    <div
      className={cn(
        'flex items-center gap-1',
        vertical ? 'flex-col' : 'flex-row',
        className
      )}
    >
      {/* Upvote button */}
      <Button
        variant="ghost"
        size="icon"
        className={cn(
          config.button,
          'transition-all duration-200',
          voteState === 'upvoted' && 'bg-gaming-nature/20 text-gaming-nature hover:bg-gaming-nature/30'
        )}
        onClick={() => onVote('upvote')}
        aria-label="Upvote"
      >
        <ThumbsUp
          size={config.icon}
          className={cn(
            'transition-transform duration-200',
            voteState === 'upvoted' && 'scale-110 fill-current'
          )}
        />
      </Button>

      {showCounts && (
        <span
          className={cn(
            config.text,
            'font-medium min-w-[3ch] text-center',
            voteState === 'upvoted' && 'text-gaming-nature',
            voteState === 'downvoted' && 'text-gaming-fire'
          )}
        >
          {formatNumber(upvotes - downvotes)}
        </span>
      )}

      {/* Downvote button */}
      <Button
        variant="ghost"
        size="icon"
        className={cn(
          config.button,
          'transition-all duration-200',
          voteState === 'downvoted' && 'bg-gaming-fire/20 text-gaming-fire hover:bg-gaming-fire/30'
        )}
        onClick={() => onVote('downvote')}
        aria-label="Downvote"
      >
        <ThumbsDown
          size={config.icon}
          className={cn(
            'transition-transform duration-200',
            voteState === 'downvoted' && 'scale-110 fill-current'
          )}
        />
      </Button>
    </div>
  );
}

/**
 * Simplified icon-only voting bar for mobile
 */
interface IconVotingBarProps {
  upvotes: number;
  downvotes: number;
  voteState: VoteState;
  onVote: (voteType: 'upvote' | 'downvote') => void;
  className?: string;
}

export function IconVotingBar({
  voteState,
  onVote,
  className,
}: IconVotingBarProps) {
  return (
    <div className={cn('flex items-center gap-0.5', className)}>
      <button
        onClick={() => onVote('upvote')}
        className={cn(
          'p-1.5 rounded-md transition-colors',
          voteState === 'upvoted'
            ? 'text-gaming-nature bg-gaming-nature/20'
            : 'text-muted-foreground hover:text-foreground'
        )}
        aria-label="Upvote"
      >
        <ThumbsUp size={16} className={voteState === 'upvoted' ? 'fill-current' : ''} />
      </button>
      <button
        onClick={() => onVote('downvote')}
        className={cn(
          'p-1.5 rounded-md transition-colors',
          voteState === 'downvoted'
            ? 'text-gaming-fire bg-gaming-fire/20'
            : 'text-muted-foreground hover:text-foreground'
        )}
        aria-label="Downvote"
      >
        <ThumbsDown size={16} className={voteState === 'downvoted' ? 'fill-current' : ''} />
      </button>
    </div>
  );
}
