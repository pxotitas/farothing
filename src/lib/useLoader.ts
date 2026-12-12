import { useEffect, useState } from 'react'

export type Loaded<T> = { status: 'loading' } | { status: 'ok'; data: T } | { status: 'error'; error: unknown }

export function useLoader<T>(load: () => Promise<T>, key: string): Loaded<T> {
  const [state, setState] = useState<Loaded<T> & { key: string }>({ status: 'loading', key })

  useEffect(() => {
    let alive = true
    load().then(
      (data) => alive && setState({ status: 'ok', data, key }),
      (error: unknown) => alive && setState({ status: 'error', error, key }),
    )
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  return state.key === key ? state : { status: 'loading' }
}
