'use client'

import { BookOpen, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useBooking } from '@/components/reservation/booking-provider'
import { BookingSummary, SummaryRow } from '@/components/reservation/booking-summary'
import { formatDateShort, formatSom } from '@/lib/booking'

export function SuccessScreen() {
  const { lastBooking, openMain } = useBooking()
  if (!lastBooking) return null

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex flex-col items-center gap-5 pt-4 text-center">
        <span className="animate-pop-in flex size-24 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/20">
          <svg viewBox="0 0 24 24" className="size-12" fill="none" aria-hidden="true">
            <path
              d="M5 12.5l4.5 4.5L19 7.5"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-draw-check"
            />
          </svg>
        </span>
        <div className="flex flex-col gap-2" role="status">
          <h1 className="text-balance text-3xl font-bold tracking-tight">Tashrifingiz uchun rahmat!</h1>
          <p className="text-pretty text-lg text-muted-foreground">
            Sizni <span className="font-semibold text-foreground">{formatDateShort(lastBooking.date)}</span> kuni{' '}
            <span className="font-semibold text-foreground">{lastBooking.start}</span> da kutib qolamiz.
          </p>
        </div>
      </div>

      <section aria-label="Band qilish tafsilotlari" className="w-full rounded-3xl border bg-card p-5 md:p-6">
        <div className="flex items-center justify-between gap-3 pb-2">
          <span className="text-sm text-muted-foreground">Band raqami</span>
          <span className="rounded-full bg-secondary px-3 py-1 text-sm font-bold text-secondary-foreground">
            {lastBooking.id}
          </span>
        </div>
        <BookingSummary booking={lastBooking} />
        <dl className="border-t">
          <SummaryRow label="To'langan zalog" value={formatSom(lastBooking.deposit)} />
        </dl>
      </section>

      <div className="grid w-full grid-cols-2 gap-3">
        <Button
          variant="outline"
          size="lg"
          className="h-14 rounded-2xl bg-card text-base font-semibold"
          onClick={() => openMain('menu')}
        >
          <BookOpen className="size-5" aria-hidden="true" />
          Menyu
        </Button>
        <Button size="lg" className="h-14 rounded-2xl text-base font-semibold" onClick={() => openMain('home')}>
          <Home className="size-5" aria-hidden="true" />
          Asosiy oyna
        </Button>
      </div>
    </div>
  )
}
