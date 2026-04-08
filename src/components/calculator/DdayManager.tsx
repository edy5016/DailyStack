import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { DdayCard } from '@/components/common/DdayCard'
import { EmptyState } from '@/components/common/EmptyState'
import { useDdayStore } from '@/stores/useDdayStore'

export function DdayManager() {
  const { items, addDday, removeDday, togglePin } = useDdayStore()
  const [title, setTitle] = useState('')
  const [targetDate, setTargetDate] = useState('')

  const handleAdd = () => {
    if (!title.trim() || !targetDate) return
    addDday(title.trim(), targetDate)
    setTitle('')
    setTargetDate('')
  }

  // 핀 고정된 항목 먼저, 그 다음 생성일 역순
  const sorted = [...items].sort((a, b) => {
    if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">디데이 관리</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium">제목</label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="기념일, 시험일, 마감일..."
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium">날짜</label>
            <Input
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
            />
          </div>
          <Button className="w-full" onClick={handleAdd}>디데이 추가</Button>
        </CardContent>
      </Card>

      {sorted.length === 0 ? (
        <EmptyState message="등록된 디데이가 없습니다" description="위에서 새 디데이를 추가해보세요" />
      ) : (
        <div className="space-y-3">
          {sorted.map(item => (
            <DdayCard
              key={item.id}
              item={item}
              onTogglePin={togglePin}
              onDelete={removeDday}
            />
          ))}
        </div>
      )}
    </div>
  )
}
