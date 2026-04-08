import { Moon, Sun, Monitor } from 'lucide-react'
import { useSettingsStore } from '@/stores/useSettingsStore'
import { Button } from '@/components/ui/button'
import type { ThemeMode } from '@/types'

const themeIcons: Record<ThemeMode, typeof Sun> = {
  light: Sun,
  dark: Moon,
  system: Monitor,
}

const themeOrder: ThemeMode[] = ['light', 'dark', 'system']

export function Header() {
  const { theme, setTheme } = useSettingsStore()
  const Icon = themeIcons[theme]

  const cycleTheme = () => {
    const idx = themeOrder.indexOf(theme)
    setTheme(themeOrder[(idx + 1) % themeOrder.length])
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-bold">
            DS
          </div>
          <h1 className="text-lg font-bold text-foreground">DailyStack</h1>
        </div>
        <Button variant="ghost" size="icon" onClick={cycleTheme} aria-label="테마 변경">
          <Icon className="h-5 w-5" />
        </Button>
      </div>
    </header>
  )
}
