'use client'

import { create } from 'zustand'
import { STUDENTS, type Student, type Status } from '@/lib/mock-data'

type AttendanceState = {
  sessionActive: boolean
  sessionStart: number | null
  students: Student[]
  qrToken: string
  startSession: () => void
  endSession: () => void
  refreshToken: () => void
  markStudent: (status: Status, confidence: number) => void
  counts: () => { present: number; late: number; absent: number; total: number }
}

function genToken() {
  return `SCANIN-${Math.random().toString(36).slice(2, 10).toUpperCase()}-${Date.now()
    .toString()
    .slice(-5)}`
}

export const useAttendanceStore = create<AttendanceState>((set, get) => ({
  sessionActive: false,
  sessionStart: null,
  students: STUDENTS,
  qrToken: genToken(),
  startSession: () =>
    set({ sessionActive: true, sessionStart: Date.now(), qrToken: genToken() }),
  endSession: () => set({ sessionActive: false, sessionStart: null }),
  refreshToken: () => set({ qrToken: genToken() }),
  markStudent: (status, confidence) =>
    set((state) => {
      const idx = state.students.findIndex((s) => s.status === 'absent')
      if (idx === -1) return state
      const updated = [...state.students]
      const now = new Date()
      updated[idx] = {
        ...updated[idx],
        status,
        confidence,
        timestamp: now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }),
      }
      return { students: updated }
    }),
  counts: () => {
    const s = get().students
    return {
      present: s.filter((x) => x.status === 'present').length,
      late: s.filter((x) => x.status === 'late').length,
      absent: s.filter((x) => x.status === 'absent').length,
      total: s.length,
    }
  },
}))
