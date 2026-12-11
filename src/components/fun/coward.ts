import { useSyncExternalStore } from 'react'
import { readStorage, writeStorage } from '../../lib/storage'

const listeners = new Set<() => void>()

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

const isCoward = () => readStorage('covarde') === '1'

export function setCoward(value: boolean) {
  writeStorage('covarde', value ? '1' : '0')
  listeners.forEach((listener) => listener())
}

export function useCoward(): [boolean, (value: boolean) => void] {
  return [useSyncExternalStore(subscribe, isCoward), setCoward]
}

export { isCoward }
