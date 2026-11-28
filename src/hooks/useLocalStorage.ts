import { useCallback, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'

function read<T>(key: string, initial: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    return raw === null ? initial : (JSON.parse(raw) as T)
  } catch {
    return initial
  }
}

export function useLocalStorage<T>(
  key: string,
  initial: T,
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValueState] = useState<T>(() => read(key, initial))

  const setValue: Dispatch<SetStateAction<T>> = useCallback(
    (next) => {
      setValueState((prev) => {
        const resolved =
          typeof next === 'function' ? (next as (p: T) => T)(prev) : next
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved))
        } catch {
          // storage unavailable or full; keep in-memory state only
        }
        return resolved
      })
    },
    [key],
  )

  return [value, setValue]
}
