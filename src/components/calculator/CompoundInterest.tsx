import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { NumberInput } from '@/components/common/NumberInput'
import { ResultCard } from '@/components/common/ResultCard'
import { calculateCompoundInterest } from '@/calc/compound'
import { formatCurrency, formatPercent } from '@/lib/format'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import type { CompoundFrequency, CompoundResult } from '@/types'

interface Props {
  initialValues?: Record<string, number | string>
}

export function CompoundInterest({ initialValues }: Props) {
  const [principal, setPrincipal] = useState(0)
  const [rate, setRate] = useState(0)
  const [period, setPeriod] = useState(0)
  const [frequency, setFrequency] = useState<CompoundFrequency>('monthly')
  const [result, setResult] = useState<CompoundResult | null>(null)
  const appliedRef = useRef(false)

  useEffect(() => {
    if (initialValues && !appliedRef.current) {
      appliedRef.current = true
      setPrincipal(Number(initialValues.principal) || 0)
      setRate(Number(initialValues.rate) || 0)
      setPeriod(Number(initialValues.period) || 0)
      if (initialValues.frequency) setFrequency(initialValues.frequency as CompoundFrequency)
    }
  }, [initialValues])

  const handleCalculate = () => {
    if (principal <= 0 || rate <= 0 || period <= 0) return
    setResult(calculateCompoundInterest({ principal, rate, period, frequency }))
  }

  const frequencyLabel: Record<CompoundFrequency, string> = {
    daily: '일복리', monthly: '월복리', yearly: '연복리',
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">복리 계산기</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <NumberInput label="원금" value={principal} onChange={setPrincipal} placeholder="10,000,000" suffix="원" />
          <NumberInput label="연이율" value={rate} onChange={setRate} placeholder="5" suffix="%" />
          <NumberInput label="투자 기간" value={period} onChange={setPeriod} placeholder="10" suffix="년" />
          <div>
            <label className="mb-1.5 block text-sm font-medium">복리 주기</label>
            <Select value={frequency} onValueChange={(v) => setFrequency(v as CompoundFrequency)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {(['daily', 'monthly', 'yearly'] as const).map(f => (
                  <SelectItem key={f} value={f}>{frequencyLabel[f]}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button className="w-full" onClick={handleCalculate}>계산하기</Button>
        </CardContent>
      </Card>

      {result && (
        <>
          <ResultCard
            title="복리 계산 결과"
            type="compound"
            inputs={{ principal, rate, period, frequency }}
            result={{ finalAmount: result.finalAmount, totalInterest: result.totalInterest, roi: result.roi }}
            rows={[
              { label: '최종 금액', value: formatCurrency(result.finalAmount), highlight: true },
              { label: '총 이자', value: formatCurrency(result.totalInterest) },
              { label: '수익률 (ROI)', value: formatPercent(result.roi) },
            ]}
          />
          <Card>
            <CardHeader><CardTitle className="text-base">연도별 자산 성장</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={result.yearlyBreakdown}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="year" tick={{ fontSize: 12 }} label={{ value: '년', position: 'insideBottomRight', offset: -5 }} />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${(v / 10000).toFixed(0)}만`} />
                  <Tooltip formatter={(v) => formatCurrency(Number(v))} labelFormatter={(l) => `${l}년차`} />
                  <Area type="monotone" dataKey="amount" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.15} name="총 자산" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
