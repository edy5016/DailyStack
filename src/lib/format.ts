// 숫자에 3자리 콤마 포맷
export function formatNumber(n: number): string {
  return n.toLocaleString('ko-KR')
}

// 콤마 포맷된 문자열을 숫자로 파싱
export function parseFormattedNumber(s: string): number {
  const cleaned = s.replace(/,/g, '')
  const num = Number(cleaned)
  return isNaN(num) ? 0 : num
}

// 원화 포맷
export function formatCurrency(n: number): string {
  return `${formatNumber(Math.round(n))}원`
}

// 퍼센트 포맷
export function formatPercent(n: number): string {
  return `${Math.round(n * 100) / 100}%`
}

// 날짜 포맷 (YYYY.MM.DD)
export function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}.${m}.${day}`
}

// 고유 ID 생성
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
}
