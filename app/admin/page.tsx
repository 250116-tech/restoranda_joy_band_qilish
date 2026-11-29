'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { SiteNav } from '@/components/reservation/site-nav'
import { Button, buttonVariants } from '@/components/ui/button'
import { withBase } from '@/lib/base'
import { formatDateShort, formatSom, formatTables, getEndTime, getTableType, type Booking } from '@/lib/booking'

type State = 'loading' | 'ok' | 'forbidden' | 'error'

export default function AdminDashboardPage() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [state, setState] = useState<State>('loading')
  const [filter, setFilter] = useState<'all' | 'CONFIRMED' | 'CANCELLED'>('all')

  const load = useCallback(async () => {
    try {
      const res = await fetch(withBase('/api/bookings?all=1'), { cache: 'no-store' })
      if (res.status === 403) return setState('forbidden')
      if (!res.ok) return setState('error')
      setBookings((await res.json()).bookings ?? [])
      setState('ok')
    } catch {
      setState('error')
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  async function cancel(id: string) {
    if (!confirm(`${id} bron bekor qilinsinmi?`)) return
    const res = await fetch(withBase(`/api/bookings?id=${encodeURIComponent(id)}`), { method: 'DELETE' })
    if (res.ok) setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'CANCELLED' } : b)))
    else alert((await res.json().catch(() => ({}))).error || 'Bekor qilib bo‘lmadi')
  }

  const shown = bookings.filter((b) => filter === 'all' || (b.status ?? 'CONFIRMED') === filter)
  const confirmed = bookings.filter((b) => b.status !== 'CANCELLED')
  const today = new Date().toISOString().slice(0, 10)

  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin panel</h1>
          <p className="text-sm text-muted-foreground">{"Barcha bronlar ro'yxati va boshqaruvi"}</p>
        </div>

        {state === 'loading' ? <p className="text-muted-foreground">{"Ma'lumotlar yuklanmoqda..."}</p> : null}
        {state === 'error' ? <p role="alert" className="text-destructive">{"Server bilan bog'lanib bo'lmadi."}</p> : null}
        {state === 'forbidden' ? (
          <div className="flex flex-col items-start gap-3 rounded-3xl border bg-card p-6">
            <p>{"Bu sahifa faqat administrator uchun. Admin hisobi bilan kiring."}</p>
            <Link href="/login" className={buttonVariants()}>
              Kirish
            </Link>
          </div>
        ) : null}

        {state === 'ok' ? (
          <>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              <Stat label="Jami bronlar" value={String(bookings.length)} />
              <Stat label="Faol" value={String(confirmed.length)} />
              <Stat label="Bugun" value={String(confirmed.filter((b) => b.date === today).length)} />
              <Stat label="Zalog (faol)" value={formatSom(confirmed.reduce((s, b) => s + b.deposit, 0))} />
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Holat bo'yicha saralash">
              {(
                [
                  ['all', 'Hammasi'],
                  ['CONFIRMED', 'Tasdiqlangan'],
                  ['CANCELLED', 'Bekor qilingan'],
                ] as const
              ).map(([v, l]) => (
                <Button key={v} variant={filter === v ? 'default' : 'outline'} aria-pressed={filter === v} onClick={() => setFilter(v)}>
                  {l}
                </Button>
              ))}
            </div>
            <div className="overflow-x-auto rounded-2xl border bg-card">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted text-xs text-muted-foreground uppercase">
                  <tr>
                    <th className="px-4 py-3">Bron</th>
                    <th className="px-4 py-3">Mijoz</th>
                    <th className="px-4 py-3">Stol</th>
                    <th className="px-4 py-3">Sana va vaqt</th>
                    <th className="px-4 py-3">Mehmonlar</th>
                    <th className="px-4 py-3">Zalog</th>
                    <th className="px-4 py-3">Holati</th>
                    <th className="px-4 py-3 text-right">Amal</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {shown.map((b) => (
                    <tr key={b.id}>
                      <td className="px-4 py-3 font-medium tabular-nums">{b.id}</td>
                      <td className="px-4 py-3">
                        {b.name}
                        <br />
                        <span className="text-muted-foreground">{b.phone}</span>
                      </td>
                      <td className="px-4 py-3">{`${getTableType(b.tableTypeId).label} · ${formatTables(b.tables)}`}</td>
                      <td className="px-4 py-3 tabular-nums">{`${formatDateShort(b.date)}, ${b.start}–${getEndTime(b.start, b.duration)}`}</td>
                      <td className="px-4 py-3">{b.guests} kishi</td>
                      <td className="px-4 py-3 tabular-nums">{formatSom(b.deposit)}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                            b.status === 'CANCELLED' ? 'bg-destructive/10 text-destructive' : 'bg-secondary text-secondary-foreground'
                          }`}
                        >
                          {b.status === 'CANCELLED' ? 'Bekor qilingan' : 'Tasdiqlangan'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        {b.status !== 'CANCELLED' ? (
                          <Button variant="destructive" size="sm" onClick={() => cancel(b.id)}>
                            Bekor qilish
                          </Button>
                        ) : null}
                      </td>
                    </tr>
                  ))}
                  {!shown.length ? (
                    <tr>
                      <td colSpan={8} className="px-4 py-8 text-center text-muted-foreground">
                        {"Bronlar yo'q."}
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </>
        ) : null}
      </div>
    </main>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border bg-card p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-xl font-bold tabular-nums">{value}</p>
    </div>
  )
}
