'use client'

import { Timer } from 'lucide-react'
import { useEffect, useEffectEvent, useState } from 'react'

export function HoldCountdown({ expiresAt, onExpire }: { expiresAt: number; onExpire: () => void }) {
  const [remaining, setRemaining] = useState(() => Math.max(0, expiresAt - Date.now()))
  const handleExpire = useEffectEvent(onExpire)

  useEffect(() => {
    const tick = () => {
      const left = Math.max(0, expiresAt - Date.now())
      setRemaining(left)
      if (left === 0) handleExpire()
    }
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [expiresAt])

  const totalSeconds = Math.ceil(remaining / 1000)
  const mm = String(Math.floor(totalSeconds / 60)).padStart(2, '0')
  const ss = String(totalSeconds % 60).padStart(2, '0')
  const urgent = totalSeconds <= 60

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-accent/60 bg-accent/20 p-4">
      <Timer className="size-5 shrink-0 text-accent-foreground" aria-hidden="true" />
      <p className="text-sm leading-relaxed">
        Joy siz uchun{' '}
        <time
          className={`rounded-md px-1.5 py-0.5 font-bold tabular-nums ${urgent ? 'bg-destructive text-primary-foreground' : 'bg-card'}`}
          aria-live={urgent ? 'polite' : 'off'}
        >
          {`${mm}:${ss}`}
        </time>{' '}
        daqiqa ushlab turiladi
      </p>
    </div>
  )
}
