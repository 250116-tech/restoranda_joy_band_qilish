import 'server-only'
import crypto from 'node:crypto'
import { promises as fs } from 'node:fs'
import path from 'node:path'
import { cookies } from 'next/headers'
import { withDb, type User } from '@/lib/store'

const SESSION_COOKIE = 'nv_session'
const GUEST_COOKIE = 'nv_guest'
const SESSION_DAYS = 14

let secret: Buffer | null = null
async function getSecret() {
  if (secret) return secret
  const fromEnv = process.env.SESSION_SECRET || process.env.JWT_SECRET
  if (fromEnv && fromEnv.length >= 32 && !fromEnv.startsWith('your-')) return (secret = Buffer.from(fromEnv))
  // Kalit berilmagan bo'lsa bir marta yaratiladi va data/ ichida saqlanadi.
  const file = path.join(process.env.DATA_DIR || path.join(process.cwd(), 'data'), 'session.key')
  try {
    secret = await fs.readFile(file)
  } catch {
    secret = crypto.randomBytes(48)
    await fs.mkdir(path.dirname(file), { recursive: true })
    await fs.writeFile(file, secret, { mode: 0o600 })
  }
  return secret
}

const sign = async (value: string) => crypto.createHmac('sha256', await getSecret()).update(value).digest('base64url')

const cookieOptions = (maxAge: number) => ({
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge,
})

export async function startSession(user: User) {
  const exp = Date.now() + SESSION_DAYS * 86400_000
  const value = `${user.id}.${exp}`
  ;(await cookies()).set(SESSION_COOKIE, `${value}.${await sign(value)}`, cookieOptions(SESSION_DAYS * 86400))
}

export async function endSession() {
  ;(await cookies()).delete(SESSION_COOKIE)
}

export async function currentUser(): Promise<User | null> {
  const raw = (await cookies()).get(SESSION_COOKIE)?.value
  if (!raw) return null
  const [id, exp, mac] = raw.split('.')
  if (!id || !exp || !mac || Number(exp) < Date.now()) return null
  const expected = await sign(`${id}.${exp}`)
  if (expected.length !== mac.length || !crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(mac))) return null
  return withDb((db) => db.users.find((u) => u.id === id) ?? null)
}

/** Ro'yxatdan o'tmagan mehmonning bronlarini shu brauzerga bog'laydigan kalit. */
export async function guestKey(create = false) {
  const jar = await cookies()
  const existing = jar.get(GUEST_COOKIE)?.value
  if (existing && /^[a-f0-9]{32}$/.test(existing)) return existing
  if (!create) return null
  const key = crypto.randomBytes(16).toString('hex')
  jar.set(GUEST_COOKIE, key, cookieOptions(180 * 86400))
  return key
}
