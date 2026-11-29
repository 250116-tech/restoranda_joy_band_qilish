'use client'

import { withBase } from '@/lib/base'
import { ArrowRight, Plus } from 'lucide-react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { useBooking } from '@/components/reservation/booking-provider'
import { BookingCard } from '@/components/reservation/booking-card'
import { getBookingEnd } from '@/lib/booking'

export function HomeSection() {
  const { bookings, startNewBooking, openMain, lastBooking } = useBooking()
  const now = Date.now()
  const upcoming = bookings
    .filter((b) => b.status !== 'CANCELLED' && getBookingEnd(b).getTime() > now)
    .sort((a, b) => `${a.date}${a.start}`.localeCompare(`${b.date}${b.start}`))
  const next = upcoming[0]

  return (
    <div className="flex flex-col gap-8">
      <section className="relative overflow-hidden rounded-3xl bg-primary text-primary-foreground">
        <div className="relative z-10 flex flex-col gap-5 p-6 md:max-w-[60%] md:p-8">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium opacity-80">
              {lastBooking ? `Xush kelibsiz, ${lastBooking.name}!` : 'Xush kelibsiz!'}
            </p>
            <h1 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
              {"Navro'z restoranida stol band qiling"}
            </h1>
            <p className="text-pretty text-sm leading-relaxed opacity-85">
              {"An'anaviy o'zbek taomlari, iliq muhit va sizga ajratilgan stol."}
            </p>
          </div>
          <Button
            size="lg"
            onClick={startNewBooking}
            className="h-14 w-full rounded-2xl bg-accent text-base font-semibold text-accent-foreground hover:bg-accent/90 md:w-fit md:px-6"
          >
            <Plus className="size-5" aria-hidden="true" />
            Yangi joy band qilish
          </Button>
        </div>
        <Image
          src={withBase('/menu/osh.png')}
          alt=""
          width={480}
          height={480}
          className="pointer-events-none absolute -right-10 -bottom-16 hidden size-80 rounded-full object-cover opacity-90 md:block"
        />
      </section>

      <section aria-labelledby="upcoming-title" className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <h2 id="upcoming-title" className="text-xl font-bold">
            Yaqinlashayotgan band
          </h2>
          {upcoming.length > 1 ? (
            <button
              type="button"
              onClick={() => openMain('bookings')}
              className="flex min-h-11 items-center gap-1 text-sm font-semibold text-primary"
            >
              Barchasi
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
        {next ? (
          <BookingCard booking={next} upcoming />
        ) : (
          <p className="rounded-3xl border border-dashed bg-card p-6 text-center text-sm text-muted-foreground">
            {"Hozircha rejalashtirilgan tashrif yo'q."}
          </p>
        )}
      </section>
    </div>
  )
}
