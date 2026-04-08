import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { NumberInput } from '@/components/common/NumberInput'
import { ResultCard } from '@/components/common/ResultCard'
import { calculateNetSalary } from '@/calc/salary'
import { formatCurrency } from '@/lib/format'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import type { SalaryResult } from '@/types'

const COLORS = ['#4f46e5', '#0891b2', '#059669', '#d97706', '#dc2626', '#7c3aed']

interface Props {
  initialValues?: Record<string, number | string>
}

export function SalaryCalculator({ initialValues }: Props) {
  const [monthlySalary, setMonthlySalary] = useState(0)
  const [nonTaxableAmount, setNonTaxableAmount] = useState(200000)
  const [dependents, setDependents] = useState(1)
  const [result, setResult] = useState<SalaryResult | null>(null)
  const appliedRef = useRef(false)

  useEffect(() => {
    if (initialValues && !appliedRef.current) {
      appliedRef.current = true
      setMonthlySalary(Number(initialValues.monthlySalary) || 0)
      setNonTaxableAmount(Number(initialValues.nonTaxableAmount) ?? 200000)
      setDependents(Number(initialValues.dependents) ?? 1)
    }
  }, [initialValues])

  const handleCalculate = () => {
    if (monthlySalary <= 0) return
    setResult(calculateNetSalary({ monthlySalary, nonTaxableAmount, dependents }))
  }

  const chartData = result ? [
    { name: '국민연금', value: result.nationalPension },
    { name: '건강보험', value: result.healthInsurance },
    { name: '장기요양', value: result.longTermCare },
    { name: '고용보험', value: result.employmentInsurance },
    { name: '소득세', value: result.incomeTax },
    { name: '지방소득세', value: result.localIncomeTax },
  ].filter(d => d.value > 0) : []

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">실수령액 계산기</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <NumberInput label="월 급여 (세전)" value={monthlySalary} onChange={setMonthlySalary} placeholder="3,000,000" suffix="원" />
          <NumberInput label="비과세액" value={nonTaxableAmount} onChange={setNonTaxableAmount} placeholder="200,000" suffix="원" />
          <NumberInput label="부양가족 수 (본인 포함)" value={dependents} onChange={setDependents} placeholder="1" suffix="명" />
          <Button className="w-full" onClick={handleCalculate}>계산하기</Button>
        </CardContent>
      </Card>

      {result && (
        <>
          <ResultCard
            title="실수령액 계산 결과"
            type="salary"
            inputs={{ monthlySalary, nonTaxableAmount, dependents }}
            result={{
              netSalary: result.netSalary,
              totalDeductions: result.totalDeductions,
            }}
            rows={[
              { label: '실수령액', value: formatCurrency(result.netSalary), highlight: true },
              { label: '총 공제액', value: formatCurrency(result.totalDeductions) },
              { label: '국민연금', value: formatCurrency(result.nationalPension) },
              { label: '건강보험', value: formatCurrency(result.healthInsurance) },
              { label: '장기요양보험', value: formatCurrency(result.longTermCare) },
              { label: '고용보험', value: formatCurrency(result.employmentInsurance) },
              { label: '소득세', value: formatCurrency(result.incomeTax) },
              { label: '지방소득세', value: formatCurrency(result.localIncomeTax) },
            ]}
          />

          {chartData.length > 0 && (
            <Card>
              <CardHeader><CardTitle className="text-base">공제 항목 비율</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={90}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                      labelLine={false}
                    >
                      {chartData.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v) => formatCurrency(Number(v))} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  )
}
