'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { withBase } from '@/lib/base'
import {
  calcDeposit,
  getAdjacentTables,
  getCapacity,
  getTableType,
  type Booking,
  type BookingRequest,
  type TableTypeId,
} from '@/lib/booking'

export type Screen = 'table' | 'schedule' | 'payment' | 'success' | 'main'
export type MainTab = 'home' | 'bookings' | 'menu'

export type Draft = {
  tableTypeId: TableTypeId | null
  mergeCount: number
  startTable: number | null
  date: string | null
  start: string | null
  duration: number
  guests: number
  holdExpiresAt: number | null
  holdId: string | null
}

const EMPTY_DRAFT: Draft = {
  tableTypeId: null,
  mergeCount: 1,
  startTable: null,
  date: null,
  start: null,
  duration: 2,
  guests: 2,
  holdExpiresAt: null,
  holdId: null,
}

type BookingContextValue = {
  screen: Screen
  mainTab: MainTab
  draft: Draft
  bookings: Booking[]
  lastBooking: Booking | null
  tables: number[]
  capacity: number
  deposit: number
  goTo: (screen: Screen) => void
  openMain: (tab: MainTab) => void
  updateDraft: (patch: Partial<Draft>) => void
  startNewBooking: () => void
  toRequest: () => BookingRequest | null
  confirmBooking: (booking: Booking) => void
  refreshBookings: () => Promise<void>
  cancelBooking: (id: string) => Promise<string | null>
}

const BookingContext = createContext<BookingContextValue | null>(null)

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [screen, setScreen] = useState<Screen>('table')
  const [mainTab, setMainTab] = useState<MainTab>('home')
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [lastBookingId, setLastBookingId] = useState<string | null>(null)

  const type = draft.tableTypeId ? getTableType(draft.tableTypeId) : null
  const tables = useMemo(
    () => (type && draft.startTable ? getAdjacentTables(type, draft.startTable, type.mergeable ? draft.mergeCount : 1) : []),
    [type, draft.startTable, draft.mergeCount],
  )
  const capacity = type ? getCapacity(type, draft.mergeCount) : 0
  const deposit = calcDeposit(draft.guests, draft.duration)

  const goTo = useCallback((next: Screen) => {
    setScreen(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const openMain = useCallback(
    (tab: MainTab) => {
      setMainTab(tab)
      goTo('main')
    },
    [goTo],
  )

  const updateDraft = useCallback((patch: Partial<Draft>) => {
    setDraft((prev) => ({ ...prev, ...patch }))
  }, [])

  const startNewBooking = useCallback(() => {
    setDraft(EMPTY_DRAFT)
    goTo('table')
  }, [goTo])

  const toRequest = useCallback((): BookingRequest | null => {
    if (!draft.tableTypeId || !tables.length || !draft.date || !draft.start) return null
    return {
      tableTypeId: draft.tableTypeId,
      tables,
      date: draft.date,
      start: draft.start,
      duration: draft.duration,
      guests: draft.guests,
    }
  }, [draft, tables])

  const confirmBooking = useCallback((booking: Booking) => {
    setBookings((prev) => [booking, ...prev.filter((b) => b.id !== booking.id)])
    setLastBookingId(booking.id)
    setDraft((prev) => ({ ...prev, holdExpiresAt: null, holdId: null }))
  }, [])

  // Bronlar serverda saqlanadi: sahifa yangilansa ham yo'qolmaydi.
  const refreshBookings = useCallback(async () => {
    try {
      const res = await fetch(withBase('/api/bookings'), { cache: 'no-store' })
      if (res.ok) setBookings((await res.json()).bookings ?? [])
    } catch {}
  }, [])

  useEffect(() => {
    refreshBookings()
  }, [refreshBookings])

  const cancelBooking = useCallback(async (id: string) => {
    const res = await fetch(withBase(`/api/bookings?id=${encodeURIComponent(id)}`), { method: 'DELETE' })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) return data.error || 'Bekor qilib bo‘lmadi'
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'CANCELLED' } : b)))
    return null
  }, [])

  const lastBooking = bookings.find((b) => b.id === lastBookingId) ?? null

  const value: BookingContextValue = {
    screen,
    mainTab,
    draft,
    bookings,
    lastBooking,
    tables,
    capacity,
    deposit,
    goTo,
    openMain,
    updateDraft,
    startNewBooking,
    toRequest,
    confirmBooking,
    refreshBookings,
    cancelBooking,
  }

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used within BookingProvider')
  return ctx
}
