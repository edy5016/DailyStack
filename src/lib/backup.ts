import { getAllStacked, addToStack, clearStack } from './db'

interface BackupData {
  version: 1
  exportedAt: string
  history: string | null
  dday: string | null
  settings: string | null
  reportStack: unknown[]
}

export async function exportData(): Promise<string> {
  const reportStack = await getAllStacked()

  const data: BackupData = {
    version: 1,
    exportedAt: new Date().toISOString(),
    history: localStorage.getItem('dailystack-history'),
    dday: localStorage.getItem('dailystack-dday'),
    settings: localStorage.getItem('dailystack-settings'),
    reportStack,
  }

  return JSON.stringify(data, null, 2)
}

export async function importData(json: string): Promise<void> {
  const data: BackupData = JSON.parse(json)

  if (data.version !== 1) {
    throw new Error('지원하지 않는 백업 파일 버전입니다.')
  }

  // localStorage 복원
  if (data.history) localStorage.setItem('dailystack-history', data.history)
  if (data.dday) localStorage.setItem('dailystack-dday', data.dday)
  if (data.settings) localStorage.setItem('dailystack-settings', data.settings)

  // IndexedDB 복원
  await clearStack()
  for (const item of data.reportStack) {
    await addToStack(item as any)
  }
}

export function downloadAsFile(data: string, filename: string): void {
  const blob = new Blob([data], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
