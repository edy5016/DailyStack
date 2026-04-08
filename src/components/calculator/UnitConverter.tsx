import { useState, useMemo, useEffect, useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { NumberInput } from '@/components/common/NumberInput'
import { convert } from '@/calc/unit-conversion'
import { unitData, categoryLabels } from '@/constants/units'
import type { UnitCategory } from '@/types'

const categories: UnitCategory[] = ['length', 'weight', 'area', 'volume']

interface Props {
  initialValues?: Record<string, number | string>
}

export function UnitConverter({ initialValues }: Props) {
  const [category, setCategory] = useState<UnitCategory>('length')
  const [value, setValue] = useState(0)
  const [fromKey, setFromKey] = useState('')
  const appliedRef = useRef(false)

  useEffect(() => {
    if (initialValues && !appliedRef.current) {
      appliedRef.current = true
      if (initialValues.category) setCategory(initialValues.category as UnitCategory)
      setValue(Number(initialValues.value) || 0)
      if (initialValues.fromKey) setFromKey(String(initialValues.fromKey))
    }
  }, [initialValues])

  const units = unitData[category]

  // 카테고리 변경 시 기본 단위 설정
  const handleCategoryChange = (cat: UnitCategory) => {
    setCategory(cat)
    const u = unitData[cat]
    setFromKey(u[0]?.key ?? '')
    setValue(0)
  }

  // 초기 값 설정
  useMemo(() => {
    if (!fromKey && units.length > 0) {
      setFromKey(units[0].key)
    }
  }, [])

  // 결과 포맷
  const formatResult = (n: number): string => {
    if (n === 0) return '0'
    if (Math.abs(n) < 0.0001) return n.toExponential(4)
    if (Math.abs(n) >= 1_000_000) return n.toLocaleString('ko-KR', { maximumFractionDigits: 2 })
    return n.toLocaleString('ko-KR', { maximumFractionDigits: 6 })
  }

  // 선택한 단위를 제외한 모든 단위의 변환 결과
  const allResults = useMemo(() => {
    if (!fromKey || value <= 0) return []
    return units
      .filter(u => u.key !== fromKey)
      .map(u => ({
        key: u.key,
        label: u.label,
        result: convert(value, fromKey, u.key, category),
      }))
  }, [value, fromKey, category, units])

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">단위 변환기</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Tabs value={category} onValueChange={(v) => handleCategoryChange(v as UnitCategory)}>
            <TabsList className="w-full">
              {categories.map(cat => (
                <TabsTrigger key={cat} value={cat} className="flex-1 text-xs">{categoryLabels[cat]}</TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <NumberInput label="값" value={value} onChange={setValue} placeholder="입력" />

          <div>
            <label className="mb-1.5 block text-sm font-medium">변환 전</label>
            <Select value={fromKey} onValueChange={setFromKey}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {units.map(u => (
                  <SelectItem key={u.key} value={u.key}>{u.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {allResults.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">변환 결과</p>
              <div className="divide-y rounded-lg border">
                {allResults.map(({ key, label, result }) => (
                  <div key={key} className="flex items-center justify-between px-4 py-3">
                    <span className="text-sm text-muted-foreground">{label}</span>
                    <span className="text-sm font-semibold tabular-nums">{formatResult(result)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
