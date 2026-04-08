import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { NumberInput } from '@/components/common/NumberInput'
import { ResultCard } from '@/components/common/ResultCard'
import { calculateVat } from '@/calc/vat'
import { formatCurrency } from '@/lib/format'
import type { VatMode, VatResult } from '@/types'

interface Props {
  initialValues?: Record<string, number | string>
}

export function VatCalculator({ initialValues }: Props) {
  const [amount, setAmount] = useState(0)
  const [mode, setMode] = useState<VatMode>('forward')
  const [result, setResult] = useState<VatResult | null>(null)
  const appliedRef = useRef(false)

  useEffect(() => {
    if (initialValues && !appliedRef.current) {
      appliedRef.current = true
      setAmount(Number(initialValues.amount) || 0)
      if (initialValues.mode) setMode(initialValues.mode as VatMode)
    }
  }, [initialValues])

  const handleCalculate = () => {
    if (amount <= 0) return
    setResult(calculateVat({ amount, mode }))
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">부가세 계산기</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium">계산 방식</label>
            <Tabs value={mode} onValueChange={(v) => setMode(v as VatMode)}>
              <TabsList className="w-full">
                <TabsTrigger value="forward" className="flex-1">정산 (공급가액 → 합계)</TabsTrigger>
                <TabsTrigger value="reverse" className="flex-1">역산 (합계 → 공급가액)</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          <NumberInput
            label={mode === 'forward' ? '공급가액' : '합계 금액'}
            value={amount}
            onChange={setAmount}
            placeholder="1,000,000"
            suffix="원"
          />
          <Button className="w-full" onClick={handleCalculate}>계산하기</Button>
        </CardContent>
      </Card>

      {result && (
        <ResultCard
          title="부가세 계산 결과"
          type="vat"
          inputs={{ amount, mode }}
          result={{ supplyPrice: result.supplyPrice, vat: result.vat, total: result.total }}
          rows={[
            { label: '공급가액', value: formatCurrency(result.supplyPrice) },
            { label: '부가세 (10%)', value: formatCurrency(result.vat) },
            { label: '합계', value: formatCurrency(result.total), highlight: true },
          ]}
        />
      )}
    </div>
  )
}
