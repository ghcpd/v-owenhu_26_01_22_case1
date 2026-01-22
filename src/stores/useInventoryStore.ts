/**
 * Zustand store for inventory and user state management
 * Handles optimistic UI updates for voting and inventory actions
 */

import { create } from 'zustand';
import type { VoteState, InventoryItem, Equipment, FilterState } from '@/types';

// Vote record type for tracking user votes
interface VoteRecord {
  [itemId: string]: VoteState;
}

// Interface for the inventory store state
interface InventoryState {
  // Inventory items
  inventory: InventoryItem[];
  savedItems: string[];
  
  // Vote states for optimistic UI updates
  votes: VoteRecord;
  reviewVotes: VoteRecord;
  commentVotes: VoteRecord;
  
  // Vote count adjustments (for optimistic updates)
  voteAdjustments: Record<string, { upvotes: number; downvotes: number }>;
  reviewVoteAdjustments: Record<string, { upvotes: number; downvotes: number }>;
  commentVoteAdjustments: Record<string, { upvotes: number; downvotes: number }>;
  
  // Actions
  addToInventory: (equipmentId: string, notes?: string) => void;
  removeFromInventory: (equipmentId: string) => void;
  toggleFavorite: (equipmentId: string) => void;
  updateNotes: (equipmentId: string, notes: string) => void;
  isInInventory: (equipmentId: string) => boolean;
  
  // Save/unsave items
  toggleSaved: (equipmentId: string) => void;
  isSaved: (equipmentId: string) => boolean;
  
  // Voting actions with optimistic updates
  vote: (itemId: string, voteType: 'upvote' | 'downvote') => void;
  getVoteState: (itemId: string) => VoteState;
  getAdjustedVotes: (itemId: string, originalUpvotes: number, originalDownvotes: number) => { upvotes: number; downvotes: number };
  
  // Review voting
  voteReview: (reviewId: string, voteType: 'upvote' | 'downvote') => void;
  getReviewVoteState: (reviewId: string) => VoteState;
  getAdjustedReviewVotes: (reviewId: string, originalUpvotes: number, originalDownvotes: number) => { upvotes: number; downvotes: number };
  
  // Comment voting
  voteComment: (commentId: string, voteType: 'upvote' | 'downvote') => void;
  getCommentVoteState: (commentId: string) => VoteState;
  getAdjustedCommentVotes: (commentId: string, originalUpvotes: number, originalDownvotes: number) => { upvotes: number; downvotes: number };
}

/**
 * Helper function to handle vote state transitions
 * Implements mutually exclusive voting (upvote/downvote)
 * Clicking the same vote type again removes the vote
 */
function handleVoteTransition(
  currentState: VoteState,
  voteType: 'upvote' | 'downvote'
): { newState: VoteState; adjustment: { upvotes: number; downvotes: number } } {
  const targetState = voteType === 'upvote' ? 'upvoted' : 'downvoted';
  
  if (currentState === targetState) {
    // Clicking same vote type - remove vote
    return {
      newState: null,
      adjustment: {
        upvotes: voteType === 'upvote' ? -1 : 0,
        downvotes: voteType === 'downvote' ? -1 : 0,
      },
    };
  } else if (currentState === null) {
    // No previous vote - add new vote
    return {
      newState: targetState,
      adjustment: {
        upvotes: voteType === 'upvote' ? 1 : 0,
        downvotes: voteType === 'downvote' ? 1 : 0,
      },
    };
  } else {
    // Switching vote type - remove old, add new
    return {
      newState: targetState,
      adjustment: {
        upvotes: voteType === 'upvote' ? 1 : -1,
        downvotes: voteType === 'downvote' ? 1 : -1,
      },
    };
  }
}

export const useInventoryStore = create<InventoryState>((set, get) => ({
  inventory: [],
  savedItems: [],
  votes: {},
  reviewVotes: {},
  commentVotes: {},
  voteAdjustments: {},
  reviewVoteAdjustments: {},
  commentVoteAdjustments: {},
  
  // Inventory actions
  addToInventory: (equipmentId: string, notes = '') => {
    set((state) => {
      if (state.inventory.some((item) => item.equipmentId === equipmentId)) {
        return state; // Already in inventory
      }
      return {
        inventory: [
          ...state.inventory,
          {
            equipmentId,
            addedAt: new Date().toISOString(),
            notes,
            isFavorite: false,
          },
        ],
      };
    });
  },
  
  removeFromInventory: (equipmentId: string) => {
    set((state) => ({
      inventory: state.inventory.filter((item) => item.equipmentId !== equipmentId),
    }));
  },
  
  toggleFavorite: (equipmentId: string) => {
    set((state) => ({
      inventory: state.inventory.map((item) =>
        item.equipmentId === equipmentId
          ? { ...item, isFavorite: !item.isFavorite }
          : item
      ),
    }));
  },
  
  updateNotes: (equipmentId: string, notes: string) => {
    set((state) => ({
      inventory: state.inventory.map((item) =>
        item.equipmentId === equipmentId ? { ...item, notes } : item
      ),
    }));
  },
  
  isInInventory: (equipmentId: string) => {
    return get().inventory.some((item) => item.equipmentId === equipmentId);
  },
  
  // Save/unsave actions
  toggleSaved: (equipmentId: string) => {
    set((state) => {
      if (state.savedItems.includes(equipmentId)) {
        return { savedItems: state.savedItems.filter((id) => id !== equipmentId) };
      }
      return { savedItems: [...state.savedItems, equipmentId] };
    });
  },
  
  isSaved: (equipmentId: string) => {
    return get().savedItems.includes(equipmentId);
  },
  
  // Equipment voting with optimistic updates
  vote: (itemId: string, voteType: 'upvote' | 'downvote') => {
    set((state) => {
      const currentState = state.votes[itemId] || null;
      const { newState, adjustment } = handleVoteTransition(currentState, voteType);
      
      // Calculate cumulative adjustment
      const currentAdjustment = state.voteAdjustments[itemId] || { upvotes: 0, downvotes: 0 };
      const newAdjustment = {
        upvotes: currentAdjustment.upvotes + adjustment.upvotes,
        downvotes: currentAdjustment.downvotes + adjustment.downvotes,
      };
      
      return {
        votes: { ...state.votes, [itemId]: newState },
        voteAdjustments: { ...state.voteAdjustments, [itemId]: newAdjustment },
      };
    });
  },
  
  getVoteState: (itemId: string) => {
    return get().votes[itemId] || null;
  },
  
  getAdjustedVotes: (itemId: string, originalUpvotes: number, originalDownvotes: number) => {
    const adjustment = get().voteAdjustments[itemId] || { upvotes: 0, downvotes: 0 };
    return {
      upvotes: originalUpvotes + adjustment.upvotes,
      downvotes: originalDownvotes + adjustment.downvotes,
    };
  },
  
  // Review voting
  voteReview: (reviewId: string, voteType: 'upvote' | 'downvote') => {
    set((state) => {
      const currentState = state.reviewVotes[reviewId] || null;
      const { newState, adjustment } = handleVoteTransition(currentState, voteType);
      
      const currentAdjustment = state.reviewVoteAdjustments[reviewId] || { upvotes: 0, downvotes: 0 };
      const newAdjustment = {
        upvotes: currentAdjustment.upvotes + adjustment.upvotes,
        downvotes: currentAdjustment.downvotes + adjustment.downvotes,
      };
      
      return {
        reviewVotes: { ...state.reviewVotes, [reviewId]: newState },
        reviewVoteAdjustments: { ...state.reviewVoteAdjustments, [reviewId]: newAdjustment },
      };
    });
  },
  
  getReviewVoteState: (reviewId: string) => {
    return get().reviewVotes[reviewId] || null;
  },
  
  getAdjustedReviewVotes: (reviewId: string, originalUpvotes: number, originalDownvotes: number) => {
    const adjustment = get().reviewVoteAdjustments[reviewId] || { upvotes: 0, downvotes: 0 };
    return {
      upvotes: originalUpvotes + adjustment.upvotes,
      downvotes: originalDownvotes + adjustment.downvotes,
    };
  },
  
  // Comment voting
  voteComment: (commentId: string, voteType: 'upvote' | 'downvote') => {
    set((state) => {
      const currentState = state.commentVotes[commentId] || null;
      const { newState, adjustment } = handleVoteTransition(currentState, voteType);
      
      const currentAdjustment = state.commentVoteAdjustments[commentId] || { upvotes: 0, downvotes: 0 };
      const newAdjustment = {
        upvotes: currentAdjustment.upvotes + adjustment.upvotes,
        downvotes: currentAdjustment.downvotes + adjustment.downvotes,
      };
      
      return {
        commentVotes: { ...state.commentVotes, [commentId]: newState },
        commentVoteAdjustments: { ...state.commentVoteAdjustments, [commentId]: newAdjustment },
      };
    });
  },
  
  getCommentVoteState: (commentId: string) => {
    return get().commentVotes[commentId] || null;
  },
  
  getAdjustedCommentVotes: (commentId: string, originalUpvotes: number, originalDownvotes: number) => {
    const adjustment = get().commentVoteAdjustments[commentId] || { upvotes: 0, downvotes: 0 };
    return {
      upvotes: originalUpvotes + adjustment.upvotes,
      downvotes: originalDownvotes + adjustment.downvotes,
    };
  },
}));

// Search and filter store
interface SearchState {
  query: string;
  filters: FilterState;
  sortBy: 'highest-stats' | 'most-recent' | 'most-popular';
  suggestions: Equipment[];
  isSearchFocused: boolean;
  
  setQuery: (query: string) => void;
  setFilters: (filters: Partial<FilterState>) => void;
  resetFilters: () => void;
  setSortBy: (sortBy: 'highest-stats' | 'most-recent' | 'most-popular') => void;
  setSuggestions: (suggestions: Equipment[]) => void;
  setSearchFocused: (focused: boolean) => void;
}

const defaultFilters: FilterState = {
  rarity: [],
  element: [],
  levelRange: [1, 100],
  classRequirement: [],
  type: [],
  genre: [],
};

export const useSearchStore = create<SearchState>((set) => ({
  query: '',
  filters: defaultFilters,
  sortBy: 'most-popular',
  suggestions: [],
  isSearchFocused: false,
  
  setQuery: (query: string) => set({ query }),
  
  setFilters: (newFilters: Partial<FilterState>) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),
  
  resetFilters: () => set({ filters: defaultFilters }),
  
  setSortBy: (sortBy: 'highest-stats' | 'most-recent' | 'most-popular') => set({ sortBy }),
  
  setSuggestions: (suggestions: Equipment[]) => set({ suggestions }),
  
  setSearchFocused: (focused: boolean) => set({ isSearchFocused: focused }),
}));

// Build creator modal store
interface BuildCreatorState {
  isOpen: boolean;
  content: string;
  title: string;
  selectedEquipment: string[];
  
  open: () => void;
  close: () => void;
  setContent: (content: string) => void;
  setTitle: (title: string) => void;
  addEquipment: (equipmentId: string) => void;
  removeEquipment: (equipmentId: string) => void;
  reset: () => void;
}

export const useBuildCreatorStore = create<BuildCreatorState>((set) => ({
  isOpen: false,
  content: '',
  title: '',
  selectedEquipment: [],
  
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  setContent: (content: string) => set({ content }),
  setTitle: (title: string) => set({ title }),
  addEquipment: (equipmentId: string) =>
    set((state) => ({
      selectedEquipment: state.selectedEquipment.includes(equipmentId)
        ? state.selectedEquipment
        : [...state.selectedEquipment, equipmentId],
    })),
  removeEquipment: (equipmentId: string) =>
    set((state) => ({
      selectedEquipment: state.selectedEquipment.filter((id) => id !== equipmentId),
    })),
  reset: () =>
    set({
      isOpen: false,
      content: '',
      title: '',
      selectedEquipment: [],
    }),
}));
