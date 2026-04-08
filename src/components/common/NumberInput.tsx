import { useState, useCallback, useEffect, useRef } from 'react'
import { Input } from '@/components/ui/input'
import { formatNumber, parseFormattedNumber } from '@/lib/format'

interface NumberInputProps {
  value: number
  onChange: (value: number) => void
  placeholder?: string
  label?: string
  suffix?: string
  className?: string
}

export function NumberInput({ value, onChange, placeholder, label, suffix, className }: NumberInputProps) {
  const [displayValue, setDisplayValue] = useState(value ? formatNumber(value) : '')
  const isFocused = useRef(false)

  // value prop이 외부에서 변경될 때 (예: 홈에서 계산기로 이동 시 initialValues 적용) 동기화
  useEffect(() => {
    if (!isFocused.current) {
      setDisplayValue(value ? formatNumber(value) : '')
    }
  }, [value])

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9,.]/g, '')
    setDisplayValue(raw)
    const num = parseFormattedNumber(raw)
    onChange(num)
  }, [onChange])

  const handleFocus = useCallback(() => {
    isFocused.current = true
  }, [])

  const handleBlur = useCallback(() => {
    isFocused.current = false
    if (value) {
      setDisplayValue(formatNumber(value))
    }
  }, [value])

  return (
    <div className={className}>
      {label && <label className="mb-1.5 block text-sm font-medium text-foreground">{label}</label>}
      <div className="relative">
        <Input
          type="text"
          inputMode="numeric"
          value={displayValue}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          className={suffix ? 'pr-10' : ''}
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            {suffix}
          </span>
        )}
      </div>
    </div>
  )
}
