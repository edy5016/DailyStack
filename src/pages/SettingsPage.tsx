import { useRef } from 'react'
import { Download, Upload, Trash2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { useSettingsStore } from '@/stores/useSettingsStore'
import { useHistoryStore } from '@/stores/useHistoryStore'
import { useDdayStore } from '@/stores/useDdayStore'
import { useReportStore } from '@/stores/useReportStore'
import { exportData, importData, downloadAsFile } from '@/lib/backup'
import type { ThemeMode } from '@/types'

export function SettingsPage() {
  const { theme, setTheme } = useSettingsStore()
  const clearHistory = useHistoryStore((s) => s.clearHistory)
  const clearDday = useDdayStore((s) => s.clearAll)
  const clearReport = useReportStore((s) => s.clearAll)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleExport = async () => {
    const data = await exportData()
    const date = new Date().toISOString().slice(0, 10)
    downloadAsFile(data, `dailystack-backup-${date}.json`)
  }

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const text = await file.text()
    await importData(text)
    window.location.reload()
  }

  const handleClearAll = async () => {
    clearHistory()
    clearDday()
    localStorage.removeItem('dailystack-history')
    localStorage.removeItem('dailystack-dday')
    await clearReport()
    window.location.reload()
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* 테마 설정 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">테마 설정</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={theme} onValueChange={(v) => setTheme(v as ThemeMode)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="light">라이트</SelectItem>
              <SelectItem value="dark">다크</SelectItem>
              <SelectItem value="system">시스템 설정 따르기</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* 데이터 관리 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">데이터 관리</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1 gap-2" onClick={handleExport}>
              <Download className="h-4 w-4" />
              JSON 내보내기
            </Button>
            <Button variant="outline" className="flex-1 gap-2" onClick={() => fileInputRef.current?.click()}>
              <Upload className="h-4 w-4" />
              JSON 불러오기
            </Button>
            <input ref={fileInputRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
          </div>

          <Separator />

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="destructive" className="w-full gap-2">
                <Trash2 className="h-4 w-4" />
                데이터 초기화
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>데이터 초기화</DialogTitle>
                <DialogDescription>
                  모든 계산 기록, 디데이, 리포트 스택이 삭제됩니다. 이 작업은 되돌릴 수 없습니다.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="destructive" onClick={handleClearAll}>초기화 실행</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

      {/* 앱 정보 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">앱 정보</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-1 text-sm text-muted-foreground">
            <p>DailyStack v1.0.0</p>
            <p>모든 데이터는 브라우저에만 저장됩니다.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
