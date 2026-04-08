import type { SalaryInput, SalaryResult } from '@/types'
import {
  INSURANCE_RATES,
  PENSION_LIMITS,
  INCOME_TAX_BRACKETS,
  DEPENDENT_DEDUCTION_MONTHLY,
} from '@/constants/tax'

export function calculateNetSalary(input: SalaryInput): SalaryResult {
  const { monthlySalary, nonTaxableAmount, dependents } = input
  const taxableIncome = monthlySalary - nonTaxableAmount

  // 국민연금 (상/하한 적용)
  const pensionBase = Math.min(
    Math.max(taxableIncome, PENSION_LIMITS.min),
    PENSION_LIMITS.max
  )
  const nationalPension = Math.round(pensionBase * INSURANCE_RATES.nationalPension)

  // 건강보험
  const healthInsurance = Math.round(taxableIncome * INSURANCE_RATES.healthInsurance)

  // 장기요양보험 (건강보험료의 12.95%)
  const longTermCare = Math.round(healthInsurance * INSURANCE_RATES.longTermCareRate)

  // 고용보험
  const employmentInsurance = Math.round(taxableIncome * INSURANCE_RATES.employmentInsurance)

  // 소득세 (간이세액표 근사)
  const dependentDeduction = dependents * DEPENDENT_DEDUCTION_MONTHLY
  const taxBase = Math.max(0, taxableIncome - dependentDeduction)

  let incomeTax = 0
  for (const bracket of INCOME_TAX_BRACKETS) {
    if (taxBase >= bracket.min && taxBase < bracket.max) {
      incomeTax = Math.round(taxBase * bracket.rate - bracket.deduction)
      break
    }
  }
  incomeTax = Math.max(0, incomeTax)

  // 지방소득세 (소득세의 10%)
  const localIncomeTax = Math.round(incomeTax * 0.1)

  const totalDeductions = nationalPension + healthInsurance + longTermCare +
    employmentInsurance + incomeTax + localIncomeTax

  return {
    grossMonthly: monthlySalary,
    nationalPension,
    healthInsurance,
    longTermCare,
    employmentInsurance,
    incomeTax,
    localIncomeTax,
    totalDeductions,
    netSalary: monthlySalary - totalDeductions,
  }
}
