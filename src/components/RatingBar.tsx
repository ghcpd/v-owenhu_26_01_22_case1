import * as React from 'react';
import { ArrowBigDown, ArrowBigUp } from 'lucide-react';
import { cn } from '../lib/utils';
import { VoteState } from '../types';

interface RatingBarProps {
  baseScore: number;
  compact?: boolean;
}

// Simple optimistic voting; in real apps this would mutate via TanStack Query + server.
export const RatingBar: React.FC<RatingBarProps> = ({ baseScore, compact }) => {
  const [vote, setVote] = React.useState<VoteState>({ upvoted: false, downvoted: false });

  const score = React.useMemo(() => {
    let offset = 0;
    if (vote.upvoted) offset += 1;
    if (vote.downvoted) offset -= 1;
    return baseScore + offset;
  }, [baseScore, vote.downvoted, vote.upvoted]);

  const toggleUp = (): void => {
    setVote((prev) => {
      if (prev.upvoted) return { upvoted: false, downvoted: false };
      return { upvoted: true, downvoted: false };
    });
  };

  const toggleDown = (): void => {
    setVote((prev) => {
      if (prev.downvoted) return { upvoted: false, downvoted: false };
      return { upvoted: false, downvoted: true };
    });
  };

  return (
    <div
      className={cn(
        'flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-sm font-semibold text-gray-200 shadow-inner',
        compact ? 'px-2 py-1' : 'px-3 py-2',
      )}
    >
      <button
        type="button"
        aria-label="Upvote"
        onClick={toggleUp}
        className={cn(
          'rounded-full p-1 transition hover:bg-white/10',
          vote.upvoted ? 'text-emerald-300' : 'text-gray-300',
        )}
      >
        <ArrowBigUp className={cn(compact ? 'h-4 w-4' : 'h-5 w-5')} />
      </button>
      <span className="min-w-[32px] text-center font-display text-base">{score}</span>
      <button
        type="button"
        aria-label="Downvote"
        onClick={toggleDown}
        className={cn(
          'rounded-full p-1 transition hover:bg-white/10',
          vote.downvoted ? 'text-rose-300' : 'text-gray-300',
        )}
      >
        <ArrowBigDown className={cn(compact ? 'h-4 w-4' : 'h-5 w-5')} />
      </button>
    </div>
  );
};
