'use client'

import { useBooking } from '@/components/reservation/booking-provider'
import { BookingCard } from '@/components/reservation/booking-card'
import { getBookingEnd, type Booking } from '@/lib/booking'

export function BookingsSection() {
  const { bookings } = useBooking()
  const now = Date.now()
  const byStart = (a: Booking, b: Booking) => `${a.date}${a.start}`.localeCompare(`${b.date}${b.start}`)
  const active = bookings.filter((b) => b.status !== 'CANCELLED')
  const upcoming = active.filter((b) => getBookingEnd(b).getTime() > now).sort(byStart)
  const past = active.filter((b) => getBookingEnd(b).getTime() <= now).sort((a, b) => byStart(b, a))
  const cancelled = bookings.filter((b) => b.status === 'CANCELLED').sort((a, b) => byStart(b, a))

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold tracking-tight">Mening joylarim</h1>
      <BookingGroup title="Kelgusi" bookings={upcoming} upcoming empty="Kelgusi band qilishlar yo'q." />
      <BookingGroup title="O'tgan" bookings={past} upcoming={false} empty="O'tgan tashriflar yo'q." />
      {cancelled.length ? <BookingGroup title="Bekor qilingan" bookings={cancelled} upcoming={false} empty="" /> : null}
    </div>
  )
}

function BookingGroup({
  title,
  bookings,
  upcoming,
  empty,
}: {
  title: string
  bookings: Booking[]
  upcoming: boolean
  empty: string
}) {
  const id = `group-${title.replace(/\W+/g, '-').toLowerCase()}`
  return (
    <section aria-labelledby={id} className="flex flex-col gap-3">
      <h2 id={id} className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
        {title} <span className="tabular-nums">({bookings.length})</span>
      </h2>
      {bookings.length ? (
        <div className="grid gap-3 md:grid-cols-2">
          {bookings.map((b) => (
            <BookingCard key={b.id} booking={b} upcoming={upcoming} />
          ))}
        </div>
      ) : (
        <p className="rounded-3xl border border-dashed bg-card p-6 text-center text-sm text-muted-foreground">{empty}</p>
      )}
    </section>
  )
}
