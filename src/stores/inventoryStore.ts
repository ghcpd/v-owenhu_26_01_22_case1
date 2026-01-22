import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Equipment } from '@/types';

interface InventoryStore {
  inventory: Equipment[];
  savedGear: string[]; // Equipment IDs
  addToInventory: (equipment: Equipment) => void;
  removeFromInventory: (equipmentId: string) => void;
  toggleSavedGear: (equipmentId: string) => void;
  isInInventory: (equipmentId: string) => boolean;
  isSaved: (equipmentId: string) => boolean;
}

/**
 * Zustand store for managing player inventory and saved gear
 * Persists to localStorage for data persistence across sessions
 */
export const useInventoryStore = create<InventoryStore>()(
  persist(
    (set, get) => ({
      inventory: [],
      savedGear: [],

      addToInventory: (equipment) => {
        const { inventory } = get();
        if (!inventory.find(item => item.id === equipment.id)) {
          set({ inventory: [...inventory, equipment] });
        }
      },

      removeFromInventory: (equipmentId) => {
        set(state => ({
          inventory: state.inventory.filter(item => item.id !== equipmentId),
        }));
      },

      toggleSavedGear: (equipmentId) => {
        set(state => {
          const isSaved = state.savedGear.includes(equipmentId);
          return {
            savedGear: isSaved
              ? state.savedGear.filter(id => id !== equipmentId)
              : [...state.savedGear, equipmentId],
          };
        });
      },

      isInInventory: (equipmentId) => {
        return get().inventory.some(item => item.id === equipmentId);
      },

      isSaved: (equipmentId) => {
        return get().savedGear.includes(equipmentId);
      },
    }),
    {
      name: 'gamevault-inventory',
    }
  )
);
