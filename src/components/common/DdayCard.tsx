import { Pin, PinOff, Trash2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { calculateDday, formatDday } from '@/calc/dday'
import { formatDate } from '@/lib/format'
import type { DdayItem } from '@/types'

interface DdayCardProps {
  item: DdayItem
  onTogglePin?: (id: string) => void
  onDelete?: (id: string) => void
  compact?: boolean
}

export function DdayCard({ item, onTogglePin, onDelete, compact }: DdayCardProps) {
  const result = calculateDday(item.targetDate)
  const ddayText = formatDday(result)

  return (
    <Card className={compact ? 'min-w-[160px]' : ''}>
      <CardContent className={compact ? 'p-3' : 'p-4'}>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">{item.title}</p>
            <p className="text-xs text-muted-foreground">{formatDate(item.targetDate)}</p>
          </div>
          <span className={`text-lg font-bold whitespace-nowrap ${result.isPast ? 'text-loss' : 'text-success'}`}>
            {ddayText}
          </span>
        </div>
        {!compact && (
          <div className="mt-3 flex gap-1">
            {onTogglePin && (
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onTogglePin(item.id)}>
                {item.isPinned ? <PinOff className="h-3.5 w-3.5" /> : <Pin className="h-3.5 w-3.5" />}
              </Button>
            )}
            {onDelete && (
              <Button variant="ghost" size="icon" className="h-7 w-7 text-loss" onClick={() => onDelete(item.id)}>
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
