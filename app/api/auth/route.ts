import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, fullName, email, phone, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email va parol kiritilishi shart' },
        { status: 400 }
      );
    }

    if (action === 'register') {
      if (!fullName) {
        return NextResponse.json(
          { error: "To'liq ism-familiya kiritilishi shart" },
          { status: 400 }
        );
      }

      return NextResponse.json(
        {
          message: "Muvaffaqiyatli ro'yxatdan o'tdingiz",
          user: {
            id: `usr_${Date.now()}`,
            fullName,
            email,
            phone: phone || null,
            role: 'USER',
          },
        },
        { status: 201 }
      );
    }

    const isAdmin = email === 'admin@navroz.uz';
    return NextResponse.json({
      message: 'Tizimga muvaffaqiyatli kirdingiz',
      token: `jwt_token_${Date.now()}`,
      user: {
        id: isAdmin ? 'usr_admin_1' : `usr_${Date.now()}`,
        fullName: isAdmin ? "Navro'z Admin" : email.split('@')[0],
        email,
        role: isAdmin ? 'ADMIN' : 'USER',
      },
    });
  } catch {
    return NextResponse.json(
      { error: "So'rovni qayta ishlashda xatolik yuz berdi" },
      { status: 500 }
    );
  }
}
