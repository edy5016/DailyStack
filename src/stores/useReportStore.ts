import { create } from 'zustand'
import type { HistoryItem } from '@/types'
import * as db from '@/lib/db'

interface ReportState {
  items: HistoryItem[]
  isLoading: boolean
  loadItems: () => Promise<void>
  addItem: (item: HistoryItem) => Promise<void>
  removeItem: (id: string) => Promise<void>
  clearAll: () => Promise<void>
}

export const useReportStore = create<ReportState>((set) => ({
  items: [],
  isLoading: false,

  loadItems: async () => {
    set({ isLoading: true })
    const items = await db.getAllStacked()
    set({ items, isLoading: false })
  },

  addItem: async (item) => {
    await db.addToStack(item)
    const items = await db.getAllStacked()
    set({ items })
  },

  removeItem: async (id) => {
    await db.removeFromStack(id)
    const items = await db.getAllStacked()
    set({ items })
  },

  clearAll: async () => {
    await db.clearStack()
    set({ items: [] })
  },
}))
