import { create } from 'zustand';

interface InventoryState {
  ownedIds: Set<string>;
  savedIds: Set<string>;
  toggleOwned: (id: string) => void;
  toggleSaved: (id: string) => void;
}

export const useInventoryStore = create<InventoryState>((set) => ({
  ownedIds: new Set<string>(),
  savedIds: new Set<string>(),
  toggleOwned: (id: string) =>
    set((state) => {
      const ownedIds = new Set(state.ownedIds);
      if (ownedIds.has(id)) {
        ownedIds.delete(id);
      } else {
        ownedIds.add(id);
      }
      return { ...state, ownedIds };
    }),
  toggleSaved: (id: string) =>
    set((state) => {
      const savedIds = new Set(state.savedIds);
      if (savedIds.has(id)) {
        savedIds.delete(id);
      } else {
        savedIds.add(id);
      }
      return { ...state, savedIds };
    }),
}));
