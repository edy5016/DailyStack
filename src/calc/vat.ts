import type { VatInput, VatResult } from '@/types'

const VAT_RATE = 0.1

export function calculateVat(input: VatInput): VatResult {
  const { amount, mode } = input

  if (mode === 'forward') {
    // 정산: 공급가액 → 부가세/합계 계산
    const supplyPrice = amount
    const vat = Math.round(amount * VAT_RATE)
    return { supplyPrice, vat, total: supplyPrice + vat }
  }

  // 역산: 합계 → 공급가액/부가세 분리
  const supplyPrice = Math.round(amount / (1 + VAT_RATE))
  const vat = amount - supplyPrice
  return { supplyPrice, vat, total: amount }
}
