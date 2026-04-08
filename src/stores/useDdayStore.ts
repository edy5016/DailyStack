import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { DdayItem } from '@/types'
import { generateId } from '@/lib/format'

interface DdayState {
  items: DdayItem[]
  addDday: (title: string, targetDate: string) => void
  removeDday: (id: string) => void
  togglePin: (id: string) => void
  getPinned: () => DdayItem[]
  clearAll: () => void
}

export const useDdayStore = create<DdayState>()(
  persist(
    (set, get) => ({
      items: [],

      addDday: (title, targetDate) => set((state) => ({
        items: [...state.items, {
          id: generateId(),
          title,
          targetDate,
          isPinned: false,
          createdAt: new Date().toISOString(),
        }],
      })),

      removeDday: (id) => set((state) => ({
        items: state.items.filter(item => item.id !== id),
      })),

      togglePin: (id) => set((state) => ({
        items: state.items.map(item =>
          item.id === id ? { ...item, isPinned: !item.isPinned } : item
        ),
      })),

      getPinned: () => get().items.filter(item => item.isPinned),

      clearAll: () => set({ items: [] }),
    }),
    { name: 'dailystack-dday' }
  )
)
