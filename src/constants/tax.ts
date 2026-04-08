// 4대보험 요율 (2026년 기준, 근로자 부담분)
export const INSURANCE_RATES = {
  nationalPension: 0.045,        // 국민연금 4.5%
  healthInsurance: 0.03545,      // 건강보험 3.545%
  longTermCareRate: 0.1295,      // 장기요양보험 (건강보험료의 12.95%)
  employmentInsurance: 0.009,    // 고용보험 0.9%
} as const

// 국민연금 상/하한 (월소득 기준)
export const PENSION_LIMITS = {
  min: 370_000,   // 하한: 37만원
  max: 5_900_000, // 상한: 590만원
} as const

// 건강보험 상한
export const HEALTH_INSURANCE_MAX_SALARY = 119_625_106 // 월 상한 보수월액

// 간이세액표 기반 소득세 구간 (월급여 과세표준 기준, 부양가족 1인 기준)
// 실제 간이세액표를 간소화한 근사치
export const INCOME_TAX_BRACKETS = [
  { min: 0, max: 1_060_000, rate: 0, deduction: 0 },
  { min: 1_060_000, max: 1_500_000, rate: 0.06, deduction: 0 },
  { min: 1_500_000, max: 3_000_000, rate: 0.06, deduction: 0 },
  { min: 3_000_000, max: 4_500_000, rate: 0.15, deduction: 108_000 },
  { min: 4_500_000, max: 7_000_000, rate: 0.15, deduction: 108_000 },
  { min: 7_000_000, max: 10_000_000, rate: 0.24, deduction: 522_000 },
  { min: 10_000_000, max: 14_000_000, rate: 0.35, deduction: 1_490_000 },
  { min: 14_000_000, max: Infinity, rate: 0.38, deduction: 1_900_000 },
] as const

// 부양가족 1인당 기본 공제 (월 환산)
export const DEPENDENT_DEDUCTION_MONTHLY = 12_500 // 150,000원 / 12개월
