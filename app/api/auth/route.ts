import crypto from 'node:crypto'
import { NextResponse } from 'next/server'
import { checkPassword, hashPassword, publicUser, withDb } from '@/lib/store'
import { currentUser, endSession, startSession } from '@/lib/session'

const attempts = new Map<string, { n: number; until: number }>()
function tooMany(key: string) {
  const now = Date.now()
  const a = attempts.get(key)
  if (!a || a.until < now) {
    attempts.set(key, { n: 1, until: now + 10 * 60_000 })
    return false
  }
  a.n += 1
  return a.n > 10
}

const bad = (error: string, status = 400) => NextResponse.json({ error }, { status })

export async function GET() {
  const user = await currentUser()
  return NextResponse.json({ user: user ? publicUser(user) : null })
}

export async function DELETE() {
  await endSession()
  return NextResponse.json({ ok: true })
}

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return bad("So'rov noto'g'ri")
  }
  const str = (v: unknown, n: number) => (typeof v === 'string' ? v.trim().slice(0, n) : '')
  const action = body.action === 'register' ? 'register' : 'login'
  const email = str(body.email, 120).toLowerCase()
  const password = typeof body.password === 'string' ? body.password : ''
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password) return bad('Email va parol kiritilishi shart')

  if (action === 'register') {
    const fullName = str(body.fullName, 80)
    const phone = str(body.phone, 20)
    if (fullName.length < 2) return bad("To'liq ism-familiya kiritilishi shart")
    if (password.length < 6 || password.length > 128) return bad("Parol kamida 6 ta belgidan iborat bo'lsin")
    if (phone && phone.replace(/\D/g, '').length < 9) return bad("Telefon raqami noto'g'ri")
    const user = await withDb((db) => {
      if (db.users.some((u) => u.email === email)) return null
      const u = { id: crypto.randomUUID(), fullName, email, phone: phone || null, ...hashPassword(password), role: 'USER' as const, createdAt: Date.now() }
      db.users.push(u)
      return u
    }, true)
    if (!user) return bad("Bu email bilan hisob allaqachon mavjud. Kirish bo'limidan foydalaning", 409)
    await startSession(user)
    return NextResponse.json({ message: "Muvaffaqiyatli ro'yxatdan o'tdingiz", user: publicUser(user) }, { status: 201 })
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'
  if (tooMany(`${ip}|${email}`)) return bad("Juda ko'p urinish. 10 daqiqadan keyin qayta urining", 429)
  const user = await withDb((db) => db.users.find((u) => u.email === email) ?? null)
  if (!user || !checkPassword(user, password)) return bad("Email yoki parol noto'g'ri", 401)
  attempts.delete(`${ip}|${email}`)
  await startSession(user)
  return NextResponse.json({ message: 'Tizimga muvaffaqiyatli kirdingiz', user: publicUser(user) })
}
