import { useEffect, useRef } from 'react'
import { Clock } from 'lucide-react'
import { cn } from '../../utils/cn'

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export default function Timer({ secondsLeft, setSecondsLeft, running, onExpire }) {
  const expiredRef = useRef(false)

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id)
          if (!expiredRef.current) {
            expiredRef.current = true
            onExpire?.()
          }
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [running, setSecondsLeft, onExpire])

  const low = secondsLeft <= 60

  return (
    <div
      className={cn(
        'flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-bold tabular-nums',
        low ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300' : 'bg-ink-100 text-ink-700 dark:bg-ink-800 dark:text-ink-200'
      )}
      role="timer"
      aria-live="off"
    >
      <Clock size={15} />
      {formatTime(secondsLeft)}
    </div>
  )
}
