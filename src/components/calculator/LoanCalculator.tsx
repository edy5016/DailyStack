import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { NumberInput } from '@/components/common/NumberInput'
import { ResultCard } from '@/components/common/ResultCard'
import { calculateLoan } from '@/calc/loan'
import { formatCurrency } from '@/lib/format'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import type { LoanMethod, LoanResult } from '@/types'

const methodLabels: Record<LoanMethod, string> = {
  'equal-payment': '원리금균등',
  'equal-principal': '원금균등',
  'bullet': '만기일시',
}

interface Props {
  initialValues?: Record<string, number | string>
}

export function LoanCalculator({ initialValues }: Props) {
  const [principal, setPrincipal] = useState(0)
  const [annualRate, setAnnualRate] = useState(0)
  const [termMonths, setTermMonths] = useState(0)
  const [method, setMethod] = useState<LoanMethod>('equal-payment')
  const [result, setResult] = useState<LoanResult | null>(null)
  const appliedRef = useRef(false)

  useEffect(() => {
    if (initialValues && !appliedRef.current) {
      appliedRef.current = true
      setPrincipal(Number(initialValues.principal) || 0)
      setAnnualRate(Number(initialValues.annualRate) || 0)
      setTermMonths(Number(initialValues.termMonths) || 0)
      if (initialValues.method) setMethod(initialValues.method as LoanMethod)
    }
  }, [initialValues])

  const handleCalculate = () => {
    if (principal <= 0 || annualRate <= 0 || termMonths <= 0) return
    setResult(calculateLoan({ principal, annualRate, termMonths, method }))
  }

  // 차트용 데이터 (12개월 단위 요약)
  const chartData = result?.schedule
    .filter((_, i) => (i + 1) % Math.max(1, Math.floor(result.schedule.length / 12)) === 0 || i === result.schedule.length - 1)
    .map(s => ({
      month: `${s.month}개월`,
      원금: s.principalPayment,
      이자: s.interest,
    })) ?? []

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">대출 이자 계산기</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <NumberInput label="대출 원금" value={principal} onChange={setPrincipal} placeholder="100,000,000" suffix="원" />
          <NumberInput label="연이율" value={annualRate} onChange={setAnnualRate} placeholder="4.5" suffix="%" />
          <NumberInput label="대출 기간" value={termMonths} onChange={setTermMonths} placeholder="360" suffix="개월" />
          <div>
            <label className="mb-1.5 block text-sm font-medium">상환 방식</label>
            <Tabs value={method} onValueChange={(v) => setMethod(v as LoanMethod)}>
              <TabsList className="w-full">
                {(Object.entries(methodLabels) as [LoanMethod, string][]).map(([key, label]) => (
                  <TabsTrigger key={key} value={key} className="flex-1 text-xs">{label}</TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
          <Button className="w-full" onClick={handleCalculate}>계산하기</Button>
        </CardContent>
      </Card>

      {result && (
        <>
          <ResultCard
            title="대출 상환 결과"
            type="loan"
            inputs={{ principal, annualRate, termMonths, method }}
            result={{ totalPayment: result.totalPayment, totalInterest: result.totalInterest, monthlyPayment: result.monthlyPayment }}
            rows={[
              { label: '월 납입금', value: formatCurrency(result.monthlyPayment), highlight: true },
              { label: '총 상환액', value: formatCurrency(result.totalPayment) },
              { label: '총 이자', value: formatCurrency(result.totalInterest) },
            ]}
          />

          {chartData.length > 0 && (
            <Card>
              <CardHeader><CardTitle className="text-base">원금 vs 이자 비중</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v / 10000).toFixed(0)}만`} />
                    <Tooltip formatter={(v) => formatCurrency(Number(v))} />
                    <Legend />
                    <Bar dataKey="원금" fill="#10b981" />
                    <Bar dataKey="이자" fill="#f43f5e" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader><CardTitle className="text-base">상환 스케줄</CardTitle></CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs">회차</TableHead>
                    <TableHead className="text-xs text-right">납입금</TableHead>
                    <TableHead className="text-xs text-right">원금</TableHead>
                    <TableHead className="text-xs text-right">이자</TableHead>
                    <TableHead className="text-xs text-right">잔액</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {result.schedule.slice(0, 24).map((s) => (
                    <TableRow key={s.month}>
                      <TableCell className="text-xs">{s.month}</TableCell>
                      <TableCell className="text-xs text-right">{formatCurrency(s.payment)}</TableCell>
                      <TableCell className="text-xs text-right">{formatCurrency(s.principalPayment)}</TableCell>
                      <TableCell className="text-xs text-right">{formatCurrency(s.interest)}</TableCell>
                      <TableCell className="text-xs text-right">{formatCurrency(s.balance)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {result.schedule.length > 24 && (
                <p className="mt-2 text-center text-xs text-muted-foreground">
                  상위 24개월만 표시 (전체 {result.schedule.length}개월)
                </p>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
