import type { ComponentType } from 'react'
import { useSearchParams, useLocation } from 'react-router-dom'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CompoundInterest } from '@/components/calculator/CompoundInterest'
import { LoanCalculator } from '@/components/calculator/LoanCalculator'
import { SalaryCalculator } from '@/components/calculator/SalaryCalculator'
import { VatCalculator } from '@/components/calculator/VatCalculator'
import { UnitConverter } from '@/components/calculator/UnitConverter'
import { DdayManager } from '@/components/calculator/DdayManager'

const tabs = [
  { key: 'compound', label: '복리', component: CompoundInterest },
  { key: 'loan', label: '대출', component: LoanCalculator },
  { key: 'salary', label: '실수령액', component: SalaryCalculator },
  { key: 'vat', label: '부가세', component: VatCalculator },
  { key: 'unit', label: '단위변환', component: UnitConverter },
  { key: 'dday', label: '디데이', component: DdayManager },
]

export function CalculatorsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const currentTab = searchParams.get('tab') ?? 'compound'
  const location = useLocation()
  const restoreState = location.state as { type: string; inputs: Record<string, number | string> } | null

  return (
    <div className="mx-auto max-w-2xl">
      <Tabs
        value={currentTab}
        onValueChange={(v) => setSearchParams({ tab: v })}
      >
        <TabsList className="mb-4 w-full">
          {tabs.map(({ key, label }) => (
            <TabsTrigger key={key} value={key} className="flex-1 text-xs">
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map(({ key, component: Component }) => {
          const RestorableComponent = Component as ComponentType<{ initialValues?: Record<string, number | string> }>
          return (
            <TabsContent key={key} value={key}>
              <RestorableComponent initialValues={restoreState?.type === key ? restoreState.inputs : undefined} />
            </TabsContent>
          )
        })}
      </Tabs>
    </div>
  )
}
