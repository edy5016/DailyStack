import { differenceInDays } from 'date-fns'
import type { DdayResult } from '@/types'

export function calculateDday(targetDate: string): DdayResult {
  const target = new Date(targetDate)
  const today = new Date()
  // 시간 제거하여 날짜만 비교
  today.setHours(0, 0, 0, 0)
  target.setHours(0, 0, 0, 0)

  const days = differenceInDays(target, today)
  return {
    days: Math.abs(days),
    isPast: days < 0,
  }
}

export function formatDday(result: DdayResult): string {
  if (result.days === 0) return 'D-Day'
  return result.isPast ? `D+${result.days}` : `D-${result.days}`
}
