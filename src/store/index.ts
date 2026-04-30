import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DEFAULT_GROCERY, DEFAULT_MENU, type DayData, type DayKey, type GroceryItem } from '@/lib/defaultData';

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'error';
  content: string;
  ts: number;
}

interface Store {
  messages: Message[];
  addMessage: (msg: Omit<Message, 'id' | 'ts'>) => void;
  clearChat: () => void;

  weekMenu: Record<DayKey, DayData>;
  updateMeal: (day: DayKey, field: 'lunch' | 'dinner', value: string) => void;
  swapDays: (dayA: DayKey, dayB: DayKey) => void;
  resetMenu: () => void;

  groceryList: Record<string, GroceryItem[]>;
  toggleItem: (cat: string, id: string) => void;
  addItem: (cat: string, item: Omit<GroceryItem, 'id' | 'done'>) => void;
  clearDone: () => void;
  resetList: () => void;

  neveraItems: string[];
  addNeveraItems: (items: string[]) => void;
  removeNeveraItem: (item: string) => void;
  clearNevera: () => void;
}

const useStore = create<Store>()(
  persist(
    (set) => ({
      messages: [],
      addMessage: (msg) =>
        set((s) => ({
          messages: [
            ...s.messages,
            { ...msg, id: crypto.randomUUID(), ts: Date.now() },
          ].slice(-50),
        })),
      clearChat: () => set({ messages: [] }),

      weekMenu: DEFAULT_MENU,
      updateMeal: (day, field, value) =>
        set((s) => ({
          weekMenu: { ...s.weekMenu, [day]: { ...s.weekMenu[day], [field]: value } },
        })),
      swapDays: (dayA, dayB) =>
        set((s) => ({
          weekMenu: { ...s.weekMenu, [dayA]: s.weekMenu[dayB], [dayB]: s.weekMenu[dayA] },
        })),
      resetMenu: () => set({ weekMenu: DEFAULT_MENU }),

      groceryList: DEFAULT_GROCERY,
      toggleItem: (cat, id) =>
        set((s) => ({
          groceryList: {
            ...s.groceryList,
            [cat]: s.groceryList[cat].map((i) => i.id === id ? { ...i, done: !i.done } : i),
          },
        })),
      addItem: (cat, item) =>
        set((s) => ({
          groceryList: {
            ...s.groceryList,
            [cat]: [...(s.groceryList[cat] || []), { ...item, id: crypto.randomUUID(), done: false }],
          },
        })),
      clearDone: () =>
        set((s) => ({
          groceryList: Object.fromEntries(
            Object.entries(s.groceryList).map(([c, items]) => [c, items.filter((i) => !i.done)])
          ),
        })),
      resetList: () => set({ groceryList: DEFAULT_GROCERY }),

      neveraItems: [],
      addNeveraItems: (items) =>
        set((s) => ({ neveraItems: [...new Set([...s.neveraItems, ...items])] })),
      removeNeveraItem: (item) =>
        set((s) => ({ neveraItems: s.neveraItems.filter((i) => i !== item) })),
      clearNevera: () => set({ neveraItems: [] }),
    }),
    { name: 'mp_store' }
  )
);

export default useStore;
