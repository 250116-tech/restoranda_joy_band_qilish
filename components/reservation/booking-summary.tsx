import { formatDateLong, formatTables, getEndTime, getTableType, type BookingRequest } from '@/lib/booking'

export function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5 text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-semibold tabular-nums">{value}</dd>
    </div>
  )
}

export function BookingSummary({ booking }: { booking: BookingRequest }) {
  const type = getTableType(booking.tableTypeId)
  return (
    <dl className="divide-y">
      <SummaryRow label="Joy" value={`${type.label}, ${formatTables(booking.tables)}`} />
      <SummaryRow label="Sana" value={formatDateLong(booking.date)} />
      <SummaryRow
        label="Vaqt"
        value={`${booking.start} – ${getEndTime(booking.start, booking.duration)} (${booking.duration} soat)`}
      />
      <SummaryRow label="Mehmonlar" value={`${booking.guests} kishi`} />
    </dl>
  )
}
