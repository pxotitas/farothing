import { createContext, useContext } from 'react'

export type Mode = 'light' | 'dark'

export const ThemeContext = createContext<{ mode: Mode; toggle: () => void }>({
  mode: 'light',
  toggle: () => {},
})

export const useTheme = () => useContext(ThemeContext)
