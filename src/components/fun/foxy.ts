const listeners = new Set<() => void>()

export function onFoxy(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const triggerFoxy = () => listeners.forEach((listener) => listener())
