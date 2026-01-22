import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRatingStore } from '@/stores/ratingStore';
import { cn } from '@/lib/utils';
import { VoteType } from '@/types';

interface RatingButtonsProps {
  id: string;
  upvotes: number;
  downvotes: number;
  compact?: boolean;
}

/**
 * Optimistic UI Rating Component
 * Voting logic: Click to vote, click again to remove vote, click opposite to change vote
 */
export function RatingButtons({ id, upvotes, downvotes, compact = false }: RatingButtonsProps) {
  const { vote, getVote } = useRatingStore();
  const currentVote = getVote(id);

  const handleVote = (voteType: VoteType) => {
    vote(id, voteType);
  };

  // Calculate optimistic vote counts
  const getOptimisticCounts = () => {
    let optimisticUpvotes = upvotes;
    let optimisticDownvotes = downvotes;

    if (currentVote === 'upvote') {
      optimisticUpvotes += 1;
    } else if (currentVote === 'downvote') {
      optimisticDownvotes += 1;
    }

    return { optimisticUpvotes, optimisticDownvotes };
  };

  const { optimisticUpvotes, optimisticDownvotes } = getOptimisticCounts();
  const score = optimisticUpvotes - optimisticDownvotes;

  if (compact) {
    return (
      <div className="flex items-center space-x-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => handleVote('upvote')}
          className={cn(
            'h-8 w-8',
            currentVote === 'upvote' && 'text-orange-400 bg-orange-400/10'
          )}
        >
          <ThumbsUp className="h-4 w-4" />
        </Button>
        <span className="text-sm font-medium text-gray-300 min-w-[2rem] text-center">
          {score > 0 ? `+${score}` : score}
        </span>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => handleVote('downvote')}
          className={cn(
            'h-8 w-8',
            currentVote === 'downvote' && 'text-purple-400 bg-purple-400/10'
          )}
        >
          <ThumbsDown className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleVote('upvote')}
        className={cn(
          'space-x-2 transition-all',
          currentVote === 'upvote'
            ? 'border-orange-400 bg-orange-400/20 text-orange-400'
            : 'border-slate-700 text-gray-300 hover:border-orange-400 hover:text-orange-400'
        )}
      >
        <ThumbsUp className="h-4 w-4" />
        <span>{optimisticUpvotes.toLocaleString()}</span>
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleVote('downvote')}
        className={cn(
          'space-x-2 transition-all',
          currentVote === 'downvote'
            ? 'border-purple-400 bg-purple-400/20 text-purple-400'
            : 'border-slate-700 text-gray-300 hover:border-purple-400 hover:text-purple-400'
        )}
      >
        <ThumbsDown className="h-4 w-4" />
        <span>{optimisticDownvotes.toLocaleString()}</span>
      </Button>
    </div>
  );
}
