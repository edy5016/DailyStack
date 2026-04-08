// 계산기 종류
export type CalculatorType = 'compound' | 'loan' | 'salary' | 'vat' | 'unit' | 'dday'

// 계산 히스토리 항목
export interface HistoryItem {
  id: string
  type: CalculatorType
  title: string
  inputs: Record<string, number | string>
  result: Record<string, number | string>
  createdAt: string
  isStacked: boolean
}

// 복리 계산
export type CompoundFrequency = 'daily' | 'monthly' | 'yearly'

export interface CompoundInput {
  principal: number
  rate: number
  period: number
  frequency: CompoundFrequency
}

export interface CompoundResult {
  finalAmount: number
  totalInterest: number
  roi: number
  yearlyBreakdown: { year: number; amount: number; interest: number }[]
}

// 대출 계산
export type LoanMethod = 'equal-payment' | 'equal-principal' | 'bullet'

export interface LoanInput {
  principal: number
  annualRate: number
  termMonths: number
  method: LoanMethod
}

export interface LoanScheduleItem {
  month: number
  payment: number
  principalPayment: number
  interest: number
  balance: number
}

export interface LoanResult {
  totalPayment: number
  totalInterest: number
  monthlyPayment: number
  schedule: LoanScheduleItem[]
}

// 실수령액 계산
export interface SalaryInput {
  monthlySalary: number
  nonTaxableAmount: number
  dependents: number
}

export interface SalaryResult {
  grossMonthly: number
  nationalPension: number
  healthInsurance: number
  longTermCare: number
  employmentInsurance: number
  incomeTax: number
  localIncomeTax: number
  totalDeductions: number
  netSalary: number
}

// 부가세 계산
export type VatMode = 'forward' | 'reverse'

export interface VatInput {
  amount: number
  mode: VatMode
}

export interface VatResult {
  supplyPrice: number
  vat: number
  total: number
}

// 단위 변환
export type UnitCategory = 'length' | 'weight' | 'area' | 'volume'

export interface UnitDefinition {
  key: string
  label: string
  ratio: number // 기준 단위 대비 비율
}

// 디데이
export interface DdayItem {
  id: string
  title: string
  targetDate: string
  isPinned: boolean
  createdAt: string
}

export interface DdayResult {
  days: number
  isPast: boolean
}

// 설정
export type ThemeMode = 'light' | 'dark' | 'system'

export interface AppSettings {
  theme: ThemeMode
}
