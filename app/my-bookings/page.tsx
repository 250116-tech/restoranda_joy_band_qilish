'use client'

import Link from 'next/link'
import { BookingProvider } from '@/components/reservation/booking-provider'
import { BookingsSection } from '@/components/reservation/main/bookings-section'
import { SiteNav } from '@/components/reservation/site-nav'
import { buttonVariants } from '@/components/ui/button'

export default function MyBookingsPage() {
  return (
    <BookingProvider>
      <main className="min-h-screen bg-background text-foreground">
        <SiteNav />
        <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              {"Shu brauzerda yoki hisobingiz orqali qilingan bronlar. Boshqa qurilmada ko'rish uchun hisobga kirib band qiling."}
            </p>
            <Link href="/" className={buttonVariants({ size: 'lg' })}>
              Yangi stol band qilish
            </Link>
          </div>
          <BookingsSection />
        </div>
      </main>
    </BookingProvider>
  )
}
