import { createContext, useContext } from 'react'

export type SidebarSlots = { left: HTMLElement | null; right: HTMLElement | null }

export const SlotsContext = createContext<SidebarSlots>({ left: null, right: null })

export const useSidebarSlots = () => useContext(SlotsContext)
