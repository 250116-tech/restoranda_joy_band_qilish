import Link from 'next/link';
import { BookingProvider } from '@/components/reservation/booking-provider';
import { HomeSection } from '@/components/reservation/main/home-section';
import { MenuSection } from '@/components/reservation/main/menu-section';
import { BookingsSection } from '@/components/reservation/main/bookings-section';

export default function HomePage() {
  return (
    <BookingProvider>
      <main className="min-h-screen bg-stone-950 text-stone-100">
        <nav className="border-b border-stone-800 bg-stone-900/80 backdrop-blur sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-amber-400">
              Navro&apos;z Restorani
            </Link>
            <div className="flex items-center gap-4 text-sm">
              <Link href="/my-bookings" className="text-stone-300 hover:text-amber-400">
                Mening bronlarim
              </Link>
              <Link href="/admin" className="text-stone-300 hover:text-amber-400">
                Admin
              </Link>
              <Link
                href="/login"
                className="px-3.5 py-1.5 rounded-lg bg-amber-500 text-stone-950 font-semibold hover:bg-amber-400"
              >
                Kirish
              </Link>
            </div>
          </div>
        </nav>

        <div className="max-w-6xl mx-auto px-4 py-8 space-y-12">
          <HomeSection />
          <MenuSection />
          <BookingsSection />
        </div>
      </main>
    </BookingProvider>
  );
}
