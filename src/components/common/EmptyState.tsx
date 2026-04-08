import { Inbox } from 'lucide-react'

interface EmptyStateProps {
  message?: string
  description?: string
}

export function EmptyState({ message = '데이터가 없습니다', description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
      <Inbox className="mb-3 h-12 w-12 opacity-50" />
      <p className="text-sm font-medium">{message}</p>
      {description && <p className="mt-1 text-xs">{description}</p>}
    </div>
  )
}
