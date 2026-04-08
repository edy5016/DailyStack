import { useEffect } from 'react'
import { Trash2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { EmptyState } from '@/components/common/EmptyState'
import { useReportStore } from '@/stores/useReportStore'
import { formatCurrency, formatDate } from '@/lib/format'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'

const TYPE_LABELS: Record<string, string> = {
  compound: '복리', loan: '대출', salary: '실수령액', vat: '부가세', unit: '단위변환', dday: '디데이',
}

const COLORS = ['#4f46e5', '#0891b2', '#059669', '#d97706', '#dc2626', '#7c3aed']

export function ReportPage() {
  const { items, isLoading, loadItems, removeItem } = useReportStore()

  useEffect(() => { loadItems() }, [loadItems])

  if (isLoading) return <p className="py-12 text-center text-muted-foreground">로딩 중...</p>

  if (items.length === 0) {
    return <EmptyState message="리포트 스택이 비어있습니다" description="계산 결과에서 '스택에 추가'를 눌러보세요" />
  }

  // 요약 통계
  const totalCount = items.length
  const financialItems = items.filter(i => ['compound', 'loan', 'salary'].includes(i.type))
  const totalFinancialValue = financialItems.reduce((sum, i) => {
    const val = Number(i.result.finalAmount ?? i.result.totalPayment ?? i.result.netSalary ?? 0)
    return sum + val
  }, 0)

  // 카테고리별 분포
  const categoryData = Object.entries(
    items.reduce<Record<string, number>>((acc, i) => {
      acc[i.type] = (acc[i.type] ?? 0) + 1
      return acc
    }, {})
  ).map(([type, count]) => ({ name: TYPE_LABELS[type] ?? type, value: count }))

  // 금융 계산 금액 비교
  const amountData = financialItems.slice(0, 10).map(i => ({
    name: i.title.slice(0, 10),
    금액: Number(i.result.finalAmount ?? i.result.totalPayment ?? i.result.netSalary ?? 0),
  }))

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* 요약 카드 */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-accent-color">{totalCount}</p>
            <p className="text-xs text-muted-foreground">총 스택</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-accent-color">{categoryData.length}</p>
            <p className="text-xs text-muted-foreground">카테고리</p>
          </CardContent>
        </Card>
        {totalFinancialValue > 0 && (
          <Card className="col-span-2 sm:col-span-1">
            <CardContent className="p-4 text-center">
              <p className="text-lg font-bold text-accent-color">{formatCurrency(totalFinancialValue)}</p>
              <p className="text-xs text-muted-foreground">금융 계산 합계</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* 차트 */}
      <div className="grid gap-4 md:grid-cols-2">
        {categoryData.length > 1 && (
          <Card>
            <CardHeader><CardTitle className="text-base">카테고리별 비율</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" outerRadius={70} dataKey="value" label>
                    {categoryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        {amountData.length > 0 && (
          <Card>
            <CardHeader><CardTitle className="text-base">금액 비교</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={amountData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} tickFormatter={(v) => `${(v / 10000).toFixed(0)}만`} />
                  <Tooltip formatter={(v) => formatCurrency(Number(v))} />
                  <Bar dataKey="금액" fill="#4f46e5" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}
      </div>

      {/* 상세 테이블 */}
      <Card>
        <CardHeader><CardTitle className="text-base">스택 상세 목록</CardTitle></CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs">유형</TableHead>
                <TableHead className="text-xs">제목</TableHead>
                <TableHead className="text-xs">날짜</TableHead>
                <TableHead className="text-xs text-right">작업</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map(item => (
                <TableRow key={item.id}>
                  <TableCell>
                    <Badge variant="secondary" className="text-xs">{TYPE_LABELS[item.type] ?? item.type}</Badge>
                  </TableCell>
                  <TableCell className="text-xs">{item.title}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{formatDate(item.createdAt)}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => removeItem(item.id)}>
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
