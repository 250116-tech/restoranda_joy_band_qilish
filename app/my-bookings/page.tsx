'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Booking {
  id: string;
  tableId: number;
  guestName: string;
  guestPhone: string;
  date: string;
  timeSlot: string;
  guests: number;
  deposit: number;
  status: string;
}

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/bookings')
      .then((res) => res.json())
      .then((data) => setBookings(data.bookings || []))
      .finally(() => setLoading(false));
  }, []);

  const handleCancel = async (id: string) => {
    const res = await fetch(`/api/bookings?id=${id}`, { method: 'DELETE' });
    if (res.ok) {
      setBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status: 'CANCELLED' } : b))
      );
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 p-6 md:p-10">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-amber-400">
              Mening bronlarim
            </h1>
            <p className="text-stone-400 text-sm mt-1">
              Navro&apos;z restoranidagi faol va bekor qilingan buyurtmalaringiz
            </p>
          </div>
          <Link
            href="/"
            className="px-4 py-2 rounded-lg bg-amber-500 text-stone-950 font-semibold text-sm hover:bg-amber-400"
          >
            Yangi stol band qilish
          </Link>
        </div>

        {loading ? (
          <p className="text-stone-400">Yuklanmoqda...</p>
        ) : bookings.length === 0 ? (
          <div className="p-8 rounded-xl bg-stone-900 border border-stone-800 text-center text-stone-400">
            Hozircha bronlar mavjud emas.
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-xl bg-stone-900 border border-stone-800 flex flex-wrap items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-semibold text-amber-300">
                      Stol #{item.tableId}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        item.status === 'CONFIRMED'
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : 'bg-red-500/15 text-red-400'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="text-sm text-stone-300 mt-1">
                    {item.date} • {item.timeSlot} • {item.guests} kishi
                  </p>
                  <p className="text-xs text-stone-400 mt-0.5">
                    Buyurtmachi: {item.guestName} ({item.guestPhone})
                  </p>
                </div>

                {item.status === 'CONFIRMED' && (
                  <button
                    onClick={() => handleCancel(item.id)}
                    className="px-4 py-2 rounded-lg bg-red-600/80 hover:bg-red-500 text-white text-sm font-medium transition"
                  >
                    Bronni bekor qilish
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
