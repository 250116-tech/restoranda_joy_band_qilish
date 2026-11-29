import { NextResponse } from 'next/server';

let bookings = [
  {
    id: 'bk_101',
    tableId: 2,
    guestName: 'Azizbek Karimov',
    guestPhone: '+998901112233',
    date: '2026-11-30',
    timeSlot: '19:00',
    guests: 4,
    deposit: 50000,
    status: 'CONFIRMED',
  },
];

export async function GET() {
  return NextResponse.json({ bookings });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { tableId, guestName, guestPhone, date, timeSlot, guests } = body;

    if (!tableId || !guestName || !guestPhone || !date || !timeSlot) {
      return NextResponse.json(
        { error: "Barcha majburiy maydonlar to'ldirilishi shart" },
        { status: 400 }
      );
    }

    const isTaken = bookings.some(
      (b) =>
        b.tableId === Number(tableId) &&
        b.date === date &&
        b.timeSlot === timeSlot &&
        b.status === 'CONFIRMED'
    );

    if (isTaken) {
      return NextResponse.json(
        { error: 'Bu stol tanlangan vaqtda allaqachon band qilingan' },
        { status: 409 }
      );
    }

    const newBooking = {
      id: `bk_${Date.now()}`,
      tableId: Number(tableId),
      guestName,
      guestPhone,
      date,
      timeSlot,
      guests: Number(guests) || 2,
      deposit: 50000,
      status: 'CONFIRMED',
    };

    bookings.push(newBooking);

    return NextResponse.json(
      { message: 'Stol muvaffaqiyatli band qilindi', booking: newBooking },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Bron yaratishda xatolik yuz berdi' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ error: 'Bron ID ko‘rsatilmagan' }, { status: 400 });
  }

  bookings = bookings.map((b) =>
    b.id === id ? { ...b, status: 'CANCELLED' } : b
  );

  return NextResponse.json({ message: 'Bron bekor qilindi', id });
}
