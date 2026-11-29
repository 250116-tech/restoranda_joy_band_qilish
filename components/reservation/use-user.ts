'use client'

import { useCallback, useEffect, useState } from 'react'
import { withBase } from '@/lib/base'

export type SessionUser = { id: string; fullName: string; email: string; phone: string | null; role: 'USER' | 'ADMIN' }

/** Kirgan foydalanuvchi serverdagi sessiyadan olinadi (localStorage'ga ishonilmaydi). */
export function useUser() {
  const [user, setUser] = useState<SessionUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(withBase('/api/auth'), { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => setUser(d.user ?? null))
      .catch(() => setUser(null))
      .finally(() => setLoading(false))
  }, [])

  const logout = useCallback(async () => {
    await fetch(withBase('/api/auth'), { method: 'DELETE' }).catch(() => {})
    setUser(null)
  }, [])

  return { user, loading, logout }
}
