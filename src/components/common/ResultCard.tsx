import { Plus, Check } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useHistoryStore } from '@/stores/useHistoryStore'
import { useReportStore } from '@/stores/useReportStore'
import type { CalculatorType } from '@/types'

interface ResultRow {
  label: string
  value: string
  highlight?: boolean
}

interface ResultCardProps {
  title: string
  type: CalculatorType
  rows: ResultRow[]
  inputs: Record<string, number | string>
  result: Record<string, number | string>
  children?: React.ReactNode
}

export function ResultCard({ title, type, rows, inputs, result, children }: ResultCardProps) {
  const addHistory = useHistoryStore((s) => s.addItem)
  const addReport = useReportStore((s) => s.addItem)
  const items = useHistoryStore((s) => s.items)

  // 가장 최근 추가된 항목이 스택에 추가됐는지 확인
  const latestItem = items.find(i => i.type === type && i.title === title)
  const isStacked = latestItem?.isStacked ?? false

  const handleAddToStack = async () => {
    // 히스토리에 추가
    addHistory({ type, title, inputs, result })
    const newItem = useHistoryStore.getState().items[0]
    if (newItem) {
      // 리포트 스택에 추가
      await addReport({ ...newItem, isStacked: true })
      useHistoryStore.getState().toggleStack(newItem.id)
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-base">{title}</CardTitle>
        <Button
          variant={isStacked ? 'secondary' : 'outline'}
          size="sm"
          onClick={handleAddToStack}
          className="gap-1.5"
        >
          {isStacked ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {isStacked ? '추가됨' : '스택에 추가'}
        </Button>
      </CardHeader>
      <CardContent className="space-y-2">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{row.label}</span>
            <span className={row.highlight ? 'text-lg font-bold text-accent-color' : 'text-sm font-medium'}>
              {row.value}
            </span>
          </div>
        ))}
        {children}
      </CardContent>
    </Card>
  )
}
