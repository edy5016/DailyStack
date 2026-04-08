import { useNavigate } from 'react-router-dom'
import { TrendingUp, Landmark, Wallet, Receipt, Ruler, CalendarDays } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { DdayCard } from '@/components/common/DdayCard'
import { HistoryItemCard } from '@/components/common/HistoryItem'
import { EmptyState } from '@/components/common/EmptyState'
import { useShallow } from 'zustand/react/shallow'
import { useDdayStore } from '@/stores/useDdayStore'
import { useHistoryStore } from '@/stores/useHistoryStore'

const quickActions = [
  { tab: 'compound', icon: TrendingUp, label: '복리 계산', color: 'text-indigo-500' },
  { tab: 'loan', icon: Landmark, label: '대출 계산', color: 'text-cyan-500' },
  { tab: 'salary', icon: Wallet, label: '실수령액', color: 'text-emerald-500' },
  { tab: 'vat', icon: Receipt, label: '부가세', color: 'text-amber-500' },
  { tab: 'unit', icon: Ruler, label: '단위 변환', color: 'text-purple-500' },
  { tab: 'dday', icon: CalendarDays, label: '디데이', color: 'text-rose-500' },
]

export function HomePage() {
  const navigate = useNavigate()
  const pinnedDdays = useDdayStore(useShallow((s) => s.items.filter(i => i.isPinned).slice(0, 3)))
  const recentHistory = useHistoryStore(useShallow((s) => s.items.slice(0, 5)))
  const removeItem = useHistoryStore((s) => s.removeItem)

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* 핀 고정 디데이 */}
      {pinnedDdays.length > 0 && (
        <section>
          <h2 className="mb-3 text-sm font-semibold text-muted-foreground">D-Day</h2>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {pinnedDdays.map(item => (
              <DdayCard key={item.id} item={item} compact />
            ))}
          </div>
        </section>
      )}

      {/* 빠른 실행 */}
      <section>
        <h2 className="mb-3 text-sm font-semibold text-muted-foreground">빠른 실행</h2>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {quickActions.map(({ tab, icon: Icon, label, color }) => (
            <Card
              key={tab}
              className="cursor-pointer transition-shadow hover:shadow-md"
              onClick={() => navigate(`/calc?tab=${tab}`)}
            >
              <CardContent className="flex flex-col items-center gap-2 p-4">
                <Icon className={`h-6 w-6 ${color}`} />
                <span className="text-xs font-medium">{label}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 최근 히스토리 */}
      <section>
        <h2 className="mb-3 text-sm font-semibold text-muted-foreground">최근 계산</h2>
        {recentHistory.length === 0 ? (
          <EmptyState message="아직 계산 기록이 없습니다" description="계산기를 사용해보세요" />
        ) : (
          <div className="space-y-2">
            {recentHistory.map(item => (
              <HistoryItemCard key={item.id} item={item} onDelete={removeItem} onClick={() => navigate(`/calc?tab=${item.type}`, { state: { type: item.type, inputs: item.inputs } })} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
