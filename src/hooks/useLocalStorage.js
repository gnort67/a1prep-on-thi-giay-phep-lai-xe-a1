import { useCallback, useEffect, useState } from 'react'

function readValue(key, initialValue) {
  if (typeof window === 'undefined') return initialValue
  try {
    const item = window.localStorage.getItem(key)
    return item !== null ? JSON.parse(item) : initialValue
  } catch (err) {
    console.warn(`Không thể đọc localStorage key "${key}":`, err)
    return initialValue
  }
}

/**
 * useState đồng bộ với localStorage. Hỗ trợ truyền function updater
 * giống setState thông thường, và tự đồng bộ giữa nhiều tab.
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => readValue(key, initialValue))

  const setValue = useCallback(
    (value) => {
      setStoredValue((prev) => {
        const nextValue = value instanceof Function ? value(prev) : value
        try {
          window.localStorage.setItem(key, JSON.stringify(nextValue))
        } catch (err) {
          console.warn(`Không thể ghi localStorage key "${key}":`, err)
        }
        return nextValue
      })
    },
    [key]
  )

  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === key && e.newValue) {
        try {
          setStoredValue(JSON.parse(e.newValue))
        } catch {
          /* ignore malformed value */
        }
      }
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [key])

  return [storedValue, setValue]
}
