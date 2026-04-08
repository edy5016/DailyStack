import type { CompoundInput, CompoundResult } from '@/types'

const frequencyMap = { daily: 365, monthly: 12, yearly: 1 } as const

export function calculateCompoundInterest(input: CompoundInput): CompoundResult {
  const { principal, rate, period, frequency } = input
  const n = frequencyMap[frequency]
  const r = rate / 100

  // A = P(1 + r/n)^(nt)
  const finalAmount = principal * Math.pow(1 + r / n, n * period)
  const totalInterest = finalAmount - principal
  const roi = principal > 0 ? (totalInterest / principal) * 100 : 0

  // 연도별 breakdown
  const yearlyBreakdown: CompoundResult['yearlyBreakdown'] = []
  for (let year = 1; year <= period; year++) {
    const amount = principal * Math.pow(1 + r / n, n * year)
    yearlyBreakdown.push({
      year,
      amount: Math.round(amount),
      interest: Math.round(amount - principal),
    })
  }

  return {
    finalAmount: Math.round(finalAmount),
    totalInterest: Math.round(totalInterest),
    roi: Math.round(roi * 100) / 100,
    yearlyBreakdown,
  }
}
