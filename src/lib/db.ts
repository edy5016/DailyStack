import { openDB, type IDBPDatabase } from 'idb'
import type { HistoryItem } from '@/types'

const DB_NAME = 'dailystack-db'
const DB_VERSION = 1
const STORE_NAME = 'report-stack'

let dbPromise: Promise<IDBPDatabase> | null = null

function getDB() {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' })
        }
      },
    })
  }
  return dbPromise
}

export async function addToStack(item: HistoryItem): Promise<void> {
  const db = await getDB()
  await db.put(STORE_NAME, item)
}

export async function getAllStacked(): Promise<HistoryItem[]> {
  const db = await getDB()
  return db.getAll(STORE_NAME)
}

export async function removeFromStack(id: string): Promise<void> {
  const db = await getDB()
  await db.delete(STORE_NAME, id)
}

export async function clearStack(): Promise<void> {
  const db = await getDB()
  await db.clear(STORE_NAME)
}
