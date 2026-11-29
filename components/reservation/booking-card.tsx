'use client'

import { useState } from 'react'
import { Calendar, Clock, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useBooking } from '@/components/reservation/booking-provider'
import { Badge } from '@/components/ui/badge'
import { formatDateLong, formatSom, formatTables, getEndTime, getTableType, type Booking } from '@/lib/booking'

export function BookingCard({ booking, upcoming }: { booking: Booking; upcoming: boolean }) {
  const type = getTableType(booking.tableTypeId)
  const { cancelBooking } = useBooking()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const cancelled = booking.status === 'CANCELLED'

  async function cancel() {
    if (!confirm('Bron bekor qilinsinmi?')) return
    setBusy(true)
    setError((await cancelBooking(booking.id)) ?? '')
    setBusy(false)
  }

  return (
    <article className="flex flex-col gap-4 rounded-3xl border bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-muted-foreground">{booking.id}</span>
          <h3 className="text-lg font-bold leading-snug">{`${type.label} · ${formatTables(booking.tables)}`}</h3>
        </div>
        <Badge
          variant={cancelled ? 'destructive' : upcoming ? 'default' : 'secondary'}
          className="h-7 rounded-full px-3 text-xs font-semibold"
        >
          {cancelled ? 'Bekor qilingan' : upcoming ? 'Tasdiqlangan' : 'Yakunlangan'}
        </Badge>
      </div>

      <dl className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-3">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="size-4 shrink-0 text-primary" aria-hidden="true" />
          <span className="text-foreground">{formatDateLong(booking.date)}</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Clock className="size-4 shrink-0 text-primary" aria-hidden="true" />
          <span className="text-foreground tabular-nums">
            {`${booking.start} – ${getEndTime(booking.start, booking.duration)}`}
          </span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Users className="size-4 shrink-0 text-primary" aria-hidden="true" />
          <span className="text-foreground tabular-nums">{`${booking.guests} kishi`}</span>
        </div>
      </dl>

      <div className="flex items-center justify-between border-t pt-3 text-sm">
        <span className="text-muted-foreground">Zalog</span>
        <span className="font-bold tabular-nums">{formatSom(booking.deposit)}</span>
      </div>
      {upcoming && !cancelled ? (
        <div className="flex flex-col gap-2">
          <Button variant="destructive" onClick={cancel} disabled={busy} className="h-10 rounded-xl">
            {busy ? 'Bekor qilinmoqda…' : 'Bronni bekor qilish'}
          </Button>
          {error ? (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          ) : null}
        </div>
      ) : null}
    </article>
  )
}
