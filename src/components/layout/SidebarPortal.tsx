import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useMediaQuery } from '../../lib/useMediaQuery'
import { useSidebarSlots } from './slots'

const VISIBLE = { left: '(min-width: 981px)', right: '(min-width: 681px)' }

type Props = { side: 'left' | 'right'; children: ReactNode }

export function SidebarPortal({ side, children }: Props) {
  const slot = useSidebarSlots()[side]
  const visible = useMediaQuery(VISIBLE[side])
  return slot && visible ? createPortal(children, slot) : children
}
