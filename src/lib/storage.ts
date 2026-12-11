const PREFIX = 'farothing:'

export function readStorage(key: string, store: Storage = localStorage): string | null {
  try {
    return store.getItem(PREFIX + key)
  } catch {
    return null
  }
}

export function writeStorage(key: string, value: string, store: Storage = localStorage) {
  try {
    store.setItem(PREFIX + key, value)
  } catch {
    /* modo anônimo ou storage cheio: segue a vida */
  }
}

export function readJson<T>(key: string, store: Storage = localStorage): T | null {
  const raw = readStorage(key, store)
  if (!raw) return null
  try {
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

export const writeJson = (key: string, value: unknown, store: Storage = localStorage) =>
  writeStorage(key, JSON.stringify(value), store)
