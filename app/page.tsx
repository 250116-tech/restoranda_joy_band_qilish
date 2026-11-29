'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BookingProvider, useBooking } from '@/components/reservation/booking-provider';
import { HomeSection } from '@/components/reservation/main/home-section';
import { MenuSection } from '@/components/reservation/main/menu-section';
import { BookingsSection } from '@/components/reservation/main/bookings-section';
import { TableTypeScreen } from '@/components/reservation/screens/table-type-screen';
import { ScheduleScreen } from '@/components/reservation/screens/schedule-screen';
import { PaymentScreen } from '@/components/reservation/screens/payment-screen';
import { SuccessScreen } from '@/components/reservation/screens/success-screen';

type StoredUser = {
  id: string;
  fullName: string;
  email: string;
  role: string;
};

function MainContent() {
  const { screen, openMain } = useBooking();
  const [user, setUser] = useState<StoredUser | null>(null);

  useEffect(() => {
    openMain('home');
    const saved = localStorage.getItem('navroz_user');
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch {
        localStorage.removeItem('navroz_user');
      }
    }
  }, [openMain]);

  const handleLogout = () => {
    localStorage.removeItem('navroz_user');
    setUser(null);
  };

  return (
    <main className="min-h-screen bg-stone-950 text-stone-100">
      <nav className="border-b border-stone-800 bg-stone-900/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => openMain('home')}
            className="text-xl font-bold text-amber-400"
          >
            Navro&apos;z Restorani
          </button>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/my-bookings" className="text-stone-300 hover:text-amber-400">
              Mening bronlarim
            </Link>
            <Link href="/admin" className="text-stone-300 hover:text-amber-400">
              Admin
            </Link>
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-amber-300 font-medium">{user.fullName}</span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-3 py-1.5 rounded-lg bg-stone-800 text-stone-200 hover:bg-stone-700"
                >
                  Chiqish
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="px-3.5 py-1.5 rounded-lg bg-amber-500 text-stone-950 font-semibold hover:bg-amber-400"
              >
                Kirish
              </Link>
            )}
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {screen === 'table' && <TableTypeScreen />}
        {screen === 'schedule' && <ScheduleScreen />}
        {screen === 'payment' && <PaymentScreen />}
        {screen === 'success' && <SuccessScreen />}
        {screen === 'main' && (
          <div className="space-y-12">
            <HomeSection />
            <MenuSection />
            <BookingsSection />
          </div>
        )}
      </div>
    </main>
  );
}

export default function HomePage() {
  return (
    <BookingProvider>
      <MainContent />
    </BookingProvider>
  );
}
