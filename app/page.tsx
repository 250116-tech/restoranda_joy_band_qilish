'use client'

import { useEffect } from 'react'
import { BookingProvider, useBooking } from '@/components/reservation/booking-provider'
import { SiteNav } from '@/components/reservation/site-nav'
import { HomeSection } from '@/components/reservation/main/home-section'
import { MenuSection } from '@/components/reservation/main/menu-section'
import { BookingsSection } from '@/components/reservation/main/bookings-section'
import { TableTypeScreen } from '@/components/reservation/screens/table-type-screen'
import { ScheduleScreen } from '@/components/reservation/screens/schedule-screen'
import { PaymentScreen } from '@/components/reservation/screens/payment-screen'
import { SuccessScreen } from '@/components/reservation/screens/success-screen'

function MainContent() {
  const { screen, mainTab, openMain } = useBooking()

  useEffect(() => {
    openMain('home')
  }, [openMain])

  // "Barchasi" va "Menyu" tugmalari tegishli bo'limga olib boradi.
  useEffect(() => {
    if (screen !== 'main' || mainTab === 'home') return
    const t = setTimeout(() => document.getElementById(`section-${mainTab}`)?.scrollIntoView({ behavior: 'smooth' }), 50)
    return () => clearTimeout(t)
  }, [screen, mainTab])

  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteNav onHome={() => openMain('home')} />
      <div className="mx-auto max-w-6xl px-4 py-8">
        {screen === 'table' && <TableTypeScreen />}
        {screen === 'schedule' && <ScheduleScreen />}
        {screen === 'payment' && <PaymentScreen />}
        {screen === 'success' && <SuccessScreen />}
        {screen === 'main' && (
          <div className="flex flex-col gap-12">
            <div id="section-home" className="scroll-mt-20">
              <HomeSection />
            </div>
            <div id="section-menu" className="scroll-mt-20">
              <MenuSection />
            </div>
            <div id="section-bookings" className="scroll-mt-20">
              <BookingsSection />
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

export default function HomePage() {
  return (
    <BookingProvider>
      <MainContent />
    </BookingProvider>
  )
}
