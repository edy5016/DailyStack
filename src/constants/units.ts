import type { UnitCategory, UnitDefinition } from '@/types'

// 각 카테고리별 단위 정의
// ratio: 기준 단위(m, g, m², L)로 변환하는 비율
export const unitData: Record<UnitCategory, UnitDefinition[]> = {
  length: [
    { key: 'mm', label: '밀리미터 (mm)', ratio: 0.001 },
    { key: 'cm', label: '센티미터 (cm)', ratio: 0.01 },
    { key: 'm', label: '미터 (m)', ratio: 1 },
    { key: 'km', label: '킬로미터 (km)', ratio: 1000 },
    { key: 'in', label: '인치 (in)', ratio: 0.0254 },
    { key: 'ft', label: '피트 (ft)', ratio: 0.3048 },
    { key: 'yd', label: '야드 (yd)', ratio: 0.9144 },
    { key: 'mi', label: '마일 (mi)', ratio: 1609.344 },
  ],
  weight: [
    { key: 'mg', label: '밀리그램 (mg)', ratio: 0.001 },
    { key: 'g', label: '그램 (g)', ratio: 1 },
    { key: 'kg', label: '킬로그램 (kg)', ratio: 1000 },
    { key: 't', label: '톤 (t)', ratio: 1_000_000 },
    { key: 'oz', label: '온스 (oz)', ratio: 28.3495 },
    { key: 'lb', label: '파운드 (lb)', ratio: 453.592 },
  ],
  area: [
    { key: 'mm2', label: '㎟', ratio: 0.000001 },
    { key: 'cm2', label: '㎠', ratio: 0.0001 },
    { key: 'm2', label: '㎡', ratio: 1 },
    { key: 'km2', label: '㎢', ratio: 1_000_000 },
    { key: 'pyeong', label: '평', ratio: 3.305785 },
    { key: 'acre', label: '에이커', ratio: 4046.8564 },
    { key: 'ha', label: '헥타르', ratio: 10000 },
  ],
  volume: [
    { key: 'ml', label: '밀리리터 (mL)', ratio: 0.001 },
    { key: 'l', label: '리터 (L)', ratio: 1 },
    { key: 'm3', label: '세제곱미터 (m³)', ratio: 1000 },
    { key: 'cc', label: 'cc', ratio: 0.001 },
    { key: 'gal', label: '갤런 (gal)', ratio: 3.78541 },
    { key: 'floz', label: '액량온스 (fl oz)', ratio: 0.0295735 },
  ],
}

export const categoryLabels: Record<UnitCategory, string> = {
  length: '길이',
  weight: '무게',
  area: '넓이',
  volume: '부피',
}
