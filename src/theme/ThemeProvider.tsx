import { useEffect, useState, type ReactNode } from 'react'
import { SEEDS } from '../config'
import { schemeVars } from './scheme'
import { readStorage, writeStorage } from '../lib/storage'

import { ThemeContext, type Mode } from './context'

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>(() => (readStorage('tema') === 'dark' ? 'dark' : 'light'))

  useEffect(() => {
    const root = document.documentElement
    const vars = schemeVars(mode === 'dark' ? SEEDS.dark : SEEDS.light, mode === 'dark')
    for (const [key, value] of Object.entries(vars)) root.style.setProperty(key, value)
    root.dataset.theme = mode
    root.style.colorScheme = mode
    writeStorage('tema', mode)
  }, [mode])

  return (
    <ThemeContext.Provider value={{ mode, toggle: () => setMode((m) => (m === 'dark' ? 'light' : 'dark')) }}>
      {children}
    </ThemeContext.Provider>
  )
}
