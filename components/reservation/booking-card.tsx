import { Calendar, Clock, Users } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { formatDateLong, formatSom, formatTables, getEndTime, getTableType, type Booking } from '@/lib/booking'

export function BookingCard({ booking, upcoming }: { booking: Booking; upcoming: boolean }) {
  const type = getTableType(booking.tableTypeId)

  return (
    <article className="flex flex-col gap-4 rounded-3xl border bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-muted-foreground">{booking.id}</span>
          <h3 className="text-lg font-bold leading-snug">{`${type.label} · ${formatTables(booking.tables)}`}</h3>
        </div>
        <Badge variant={upcoming ? 'default' : 'secondary'} className="h-7 rounded-full px-3 text-xs font-semibold">
          {upcoming ? 'Tasdiqlangan' : 'Yakunlangan'}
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
    </article>
  )
}
