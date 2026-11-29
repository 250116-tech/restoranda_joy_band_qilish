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

export default function AdminDashboardPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const res = await fetch('/api/bookings');
      const data = await res.json();
      setBookings(data.bookings || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancelBooking = async (id: string) => {
    const res = await fetch(`/api/bookings?id=${id}`, {
      method: 'DELETE',
    });

    if (res.ok) {
      setBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status: 'CANCELLED' } : b))
      );
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 p-6 md:p-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-amber-400">
              Navro&apos;z — Admin Panel
            </h1>
            <p className="text-stone-400 text-sm mt-1">
              Barcha bronlar ro&apos;yxati va boshqaruvi
            </p>
          </div>
          <Link
            href="/"
            className="px-4 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-sm border border-stone-700"
          >
            Bosh sahifaga qaytish
          </Link>
        </div>

        {loading ? (
          <p className="text-stone-400">Ma&apos;lumotlar yuklanmoqda...</p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-stone-800 bg-stone-900">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone-800/80 text-stone-300 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3">Mijoz</th>
                  <th className="px-4 py-3">Telefon</th>
                  <th className="px-4 py-3">Stol</th>
                  <th className="px-4 py-3">Sana va vaqt</th>
                  <th className="px-4 py-3">Mehmonlar</th>
                  <th className="px-4 py-3">Holati</th>
                  <th className="px-4 py-3 text-right">Amal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800">
                {bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-stone-800/40">
                    <td className="px-4 py-3 font-medium">
                      {booking.guestName}
                    </td>
                    <td className="px-4 py-3 text-stone-300">
                      {booking.guestPhone}
                    </td>
                    <td className="px-4 py-3">#{booking.tableId}</td>
                    <td className="px-4 py-3">
                      {booking.date} | {booking.timeSlot}
                    </td>
                    <td className="px-4 py-3">{booking.guests} kishi</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          booking.status === 'CONFIRMED'
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : 'bg-red-500/15 text-red-400'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      {booking.status === 'CONFIRMED' && (
                        <button
                          onClick={() => handleCancelBooking(booking.id)}
                          className="px-3 py-1.5 rounded-lg bg-red-600/80 hover:bg-red-500 text-white text-xs font-medium transition"
                        >
                          Bekor qilish
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
