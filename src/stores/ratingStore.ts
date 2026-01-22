import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { RatingState, VoteType } from '@/types';

interface RatingStore {
  ratings: RatingState;
  vote: (id: string, voteType: VoteType) => void;
  getVote: (id: string) => VoteType;
}

/**
 * Zustand store for managing voting/rating state
 * Implements optimistic UI updates for instant feedback
 * Voting logic: Clicking the same vote removes it, clicking opposite changes vote
 */
export const useRatingStore = create<RatingStore>()(
  persist(
    (set, get) => ({
      ratings: {},

      vote: (id, voteType) => {
        set(state => {
          const currentVote = state.ratings[id];
          
          // If clicking the same vote, remove it
          if (currentVote === voteType) {
            const newRatings = { ...state.ratings };
            delete newRatings[id];
            return { ratings: newRatings };
          }
          
          // Otherwise, set the new vote
          return {
            ratings: {
              ...state.ratings,
              [id]: voteType,
            },
          };
        });
      },

      getVote: (id) => {
        return get().ratings[id] || null;
      },
    }),
    {
      name: 'gamevault-ratings',
    }
  )
);
