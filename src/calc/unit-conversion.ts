import type { UnitCategory } from '@/types'
import { unitData } from '@/constants/units'

export function convert(
  value: number,
  fromKey: string,
  toKey: string,
  category: UnitCategory
): number {
  const units = unitData[category]
  const fromUnit = units.find(u => u.key === fromKey)
  const toUnit = units.find(u => u.key === toKey)

  if (!fromUnit || !toUnit) return 0

  // 기준 단위로 변환 후 목표 단위로 재변환
  const baseValue = value * fromUnit.ratio
  return baseValue / toUnit.ratio
}
