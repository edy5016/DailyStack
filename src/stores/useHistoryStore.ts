import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { HistoryItem, CalculatorType } from '@/types'
import { generateId } from '@/lib/format'

const MAX_ITEMS = 100

interface HistoryState {
  items: HistoryItem[]
  addItem: (item: Omit<HistoryItem, 'id' | 'createdAt' | 'isStacked'>) => void
  removeItem: (id: string) => void
  toggleStack: (id: string) => void
  clearHistory: () => void
  getRecent: (count: number) => HistoryItem[]
  getByType: (type: CalculatorType) => HistoryItem[]
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) => set((state) => {
        const newItem: HistoryItem = {
          ...item,
          id: generateId(),
          createdAt: new Date().toISOString(),
          isStacked: false,
        }
        const items = [newItem, ...state.items].slice(0, MAX_ITEMS)
        return { items }
      }),

      removeItem: (id) => set((state) => ({
        items: state.items.filter(item => item.id !== id),
      })),

      toggleStack: (id) => set((state) => ({
        items: state.items.map(item =>
          item.id === id ? { ...item, isStacked: !item.isStacked } : item
        ),
      })),

      clearHistory: () => set({ items: [] }),

      getRecent: (count) => get().items.slice(0, count),

      getByType: (type) => get().items.filter(item => item.type === type),
    }),
    { name: 'dailystack-history' }
  )
)
