import { createContext, useContext, useEffect, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const SettingsContext = createContext(null)

const DEFAULT_SETTINGS = {
  theme: 'system', // 'light' | 'dark' | 'system'
  fontScale: 1, // 0.9 - 1.25
  soundEnabled: true,
  autoNextOnAnswer: false,
  examDurationMin: 22
}

function applyTheme(theme) {
  const root = document.documentElement
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  const isDark = theme === 'dark' || (theme === 'system' && prefersDark)
  root.classList.toggle('dark', isDark)
}

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useLocalStorage('a1prep:settings', DEFAULT_SETTINGS)

  useEffect(() => {
    applyTheme(settings.theme)
    document.documentElement.style.setProperty('--app-font-scale', String(settings.fontScale))

    if (settings.theme === 'system') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)')
      const handler = () => applyTheme('system')
      mq.addEventListener('change', handler)
      return () => mq.removeEventListener('change', handler)
    }
  }, [settings.theme, settings.fontScale])

  const value = useMemo(
    () => ({
      settings,
      setTheme: (theme) => setSettings((s) => ({ ...s, theme })),
      setFontScale: (fontScale) => setSettings((s) => ({ ...s, fontScale })),
      setSetting: (key, val) => setSettings((s) => ({ ...s, [key]: val })),
      resetSettings: () => setSettings(DEFAULT_SETTINGS)
    }),
    [settings, setSettings]
  )

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings phải được dùng bên trong SettingsProvider')
  return ctx
}
