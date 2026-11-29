'use client'

import Link from 'next/link'
import { Button, buttonVariants } from '@/components/ui/button'
import { useUser } from '@/components/reservation/use-user'

export function SiteNav({ onHome }: { onHome?: () => void }) {
  const { user, logout } = useUser()
  const brand = <span className="text-lg font-bold text-primary">{"Navro'z restorani"}</span>

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3">
        {onHome ? (
          <button type="button" onClick={onHome} className="min-h-11">
            {brand}
          </button>
        ) : (
          <Link href="/" className="flex min-h-11 items-center">
            {brand}
          </Link>
        )}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <Link href="/my-bookings" className="font-medium text-muted-foreground hover:text-primary">
            Mening bronlarim
          </Link>
          {user?.role === 'ADMIN' ? (
            <Link href="/admin" className="font-medium text-muted-foreground hover:text-primary">
              Admin
            </Link>
          ) : null}
          {user ? (
            <span className="flex items-center gap-3">
              <span className="font-semibold">{user.fullName}</span>
              <Button variant="secondary" size="sm" onClick={logout}>
                Chiqish
              </Button>
            </span>
          ) : (
            <Link href="/login" className={buttonVariants({ size: 'sm' })}>
              Kirish
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
