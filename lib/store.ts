import 'server-only'
import crypto from 'node:crypto'
import { promises as fs } from 'node:fs'
import path from 'node:path'
import type { Booking, BookingRequest } from '@/lib/booking'
import { timeToMinutes } from '@/lib/booking'

export type Role = 'USER' | 'ADMIN'

export type User = {
  id: string
  fullName: string
  email: string
  phone: string | null
  salt: string
  hash: string
  role: Role
  createdAt: number
}

export type StoredBooking = Booking & {
  status: 'CONFIRMED' | 'CANCELLED'
  userId: string | null
  guestKey: string | null
  method: string
}

export type Hold = BookingRequest & { id: string; owner: string; expiresAt: number }

type DB = { users: User[]; bookings: StoredBooking[]; holds: Hold[] }

const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), 'data')
const FILE = path.join(DATA_DIR, 'db.json')

let cache: DB | null = null
let queue: Promise<unknown> = Promise.resolve()

async function load(): Promise<DB> {
  if (cache) return cache
  try {
    cache = JSON.parse(await fs.readFile(FILE, 'utf8')) as DB
  } catch {
    cache = { users: [], bookings: [], holds: [] }
  }
  await ensureAdmin(cache)
  return cache
}

async function save(db: DB) {
  await fs.mkdir(DATA_DIR, { recursive: true })
  const tmp = `${FILE}.${process.pid}.tmp`
  await fs.writeFile(tmp, JSON.stringify(db, null, 1), { mode: 0o600 })
  await fs.rename(tmp, FILE)
}

/** Bazani o'qish yoki o'zgartirish: so'rovlar navbat bilan bajariladi, o'zgarish faylga atomar yoziladi. */
export function withDb<T>(fn: (db: DB) => T | Promise<T>, write = false): Promise<T> {
  const run = queue.then(async () => {
    const db = await load()
    const now = Date.now()
    db.holds = db.holds.filter((h) => h.expiresAt > now)
    const out = await fn(db)
    if (write) await save(db)
    return out
  })
  queue = run.catch(() => undefined)
  return run
}

/* ---------- parollar ---------- */
export function hashPassword(password: string, salt = crypto.randomBytes(16).toString('hex')) {
  return { salt, hash: crypto.scryptSync(password, salt, 64).toString('hex') }
}

export function checkPassword(user: User, password: string) {
  const { hash } = hashPassword(password, user.salt)
  return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(user.hash, 'hex'))
}

async function ensureAdmin(db: DB) {
  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase()
  const password = process.env.ADMIN_PASSWORD || ''
  if (!email || password.length < 8) return
  const found = db.users.find((u) => u.email === email)
  const { salt, hash } = hashPassword(password)
  if (found) Object.assign(found, { salt, hash, role: 'ADMIN' as Role })
  else
    db.users.push({ id: crypto.randomUUID(), fullName: "Navro'z Admin", email, phone: null, salt, hash, role: 'ADMIN', createdAt: Date.now() })
  await save(db)
}

export const publicUser = (u: User) => ({ id: u.id, fullName: u.fullName, email: u.email, phone: u.phone, role: u.role })

/* ---------- bandlik ---------- */
function overlaps(a: BookingRequest, b: BookingRequest) {
  if (a.date !== b.date || !a.tables.some((t) => b.tables.includes(t))) return false
  const a0 = timeToMinutes(a.start)
  const b0 = timeToMinutes(b.start)
  return a0 < b0 + b.duration * 60 && b0 < a0 + a.duration * 60
}

export function isFree(db: DB, req: BookingRequest, owner: string) {
  return (
    !db.bookings.some((b) => b.status === 'CONFIRMED' && overlaps(b, req)) &&
    !db.holds.some((h) => h.owner !== owner && overlaps(h, req))
  )
}

export function sameRequest(a: BookingRequest, b: BookingRequest) {
  return (
    a.tableTypeId === b.tableTypeId &&
    a.date === b.date &&
    a.start === b.start &&
    a.duration === b.duration &&
    a.guests === b.guests &&
    a.tables.length === b.tables.length &&
    a.tables.every((t, i) => t === b.tables[i])
  )
}

export function newBookingId(db: DB) {
  let id = ''
  do id = `NV-${crypto.randomInt(100000, 1000000)}`
  while (db.bookings.some((b) => b.id === id))
  return id
}
