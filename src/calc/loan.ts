import type { LoanInput, LoanResult, LoanScheduleItem } from '@/types'

export function calculateLoan(input: LoanInput): LoanResult {
  const { principal, annualRate, termMonths, method } = input
  const monthlyRate = annualRate / 100 / 12

  switch (method) {
    case 'equal-payment':
      return equalPayment(principal, monthlyRate, termMonths)
    case 'equal-principal':
      return equalPrincipal(principal, monthlyRate, termMonths)
    case 'bullet':
      return bullet(principal, monthlyRate, termMonths)
  }
}

// 원리금균등상환
function equalPayment(principal: number, r: number, n: number): LoanResult {
  const monthlyPayment = r > 0
    ? principal * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1)
    : principal / n

  const schedule: LoanScheduleItem[] = []
  let balance = principal
  let totalPayment = 0

  for (let month = 1; month <= n; month++) {
    const interest = balance * r
    const principalPayment = monthlyPayment - interest
    balance -= principalPayment
    totalPayment += monthlyPayment

    schedule.push({
      month,
      payment: Math.round(monthlyPayment),
      principalPayment: Math.round(principalPayment),
      interest: Math.round(interest),
      balance: Math.max(0, Math.round(balance)),
    })
  }

  return {
    totalPayment: Math.round(totalPayment),
    totalInterest: Math.round(totalPayment - principal),
    monthlyPayment: Math.round(monthlyPayment),
    schedule,
  }
}

// 원금균등상환
function equalPrincipal(principal: number, r: number, n: number): LoanResult {
  const monthlyPrincipal = principal / n
  const schedule: LoanScheduleItem[] = []
  let balance = principal
  let totalPayment = 0

  for (let month = 1; month <= n; month++) {
    const interest = balance * r
    const payment = monthlyPrincipal + interest
    balance -= monthlyPrincipal
    totalPayment += payment

    schedule.push({
      month,
      payment: Math.round(payment),
      principalPayment: Math.round(monthlyPrincipal),
      interest: Math.round(interest),
      balance: Math.max(0, Math.round(balance)),
    })
  }

  return {
    totalPayment: Math.round(totalPayment),
    totalInterest: Math.round(totalPayment - principal),
    monthlyPayment: Math.round(schedule[0]?.payment ?? 0),
    schedule,
  }
}

// 만기일시상환
function bullet(principal: number, r: number, n: number): LoanResult {
  const monthlyInterest = principal * r
  const schedule: LoanScheduleItem[] = []
  let totalPayment = 0

  for (let month = 1; month <= n; month++) {
    const isLast = month === n
    const payment = isLast ? monthlyInterest + principal : monthlyInterest
    const principalPayment = isLast ? principal : 0
    totalPayment += payment

    schedule.push({
      month,
      payment: Math.round(payment),
      principalPayment: Math.round(principalPayment),
      interest: Math.round(monthlyInterest),
      balance: isLast ? 0 : principal,
    })
  }

  return {
    totalPayment: Math.round(totalPayment),
    totalInterest: Math.round(totalPayment - principal),
    monthlyPayment: Math.round(monthlyInterest),
    schedule,
  }
}
