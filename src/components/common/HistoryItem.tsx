import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/format'
import type { HistoryItem as HistoryItemType } from '@/types'

const typeLabels: Record<string, string> = {
  compound: '복리',
  loan: '대출',
  salary: '실수령액',
  vat: '부가세',
  unit: '단위변환',
  dday: '디데이',
}

interface HistoryItemProps {
  item: HistoryItemType
  onDelete?: (id: string) => void
  onClick?: () => void
}

export function HistoryItemCard({ item, onDelete, onClick }: HistoryItemProps) {
  return (
    <div
      className={`flex items-center justify-between rounded-lg border border-border p-3${onClick ? ' cursor-pointer transition-shadow hover:shadow-md' : ''}`}
      onClick={onClick}
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="text-xs">
            {typeLabels[item.type] ?? item.type}
          </Badge>
          {item.isStacked && (
            <Badge variant="outline" className="text-xs text-accent-color">스택</Badge>
          )}
        </div>
        <p className="mt-1 truncate text-sm font-medium">{item.title}</p>
        <p className="text-xs text-muted-foreground">{formatDate(item.createdAt)}</p>
      </div>
      {onDelete && (
        <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={(e) => { e.stopPropagation(); onDelete(item.id) }}>
          <Trash2 className="h-4 w-4" />
        </Button>
      )}
    </div>
  )
}
