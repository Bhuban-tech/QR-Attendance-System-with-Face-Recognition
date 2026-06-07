'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type SettingsState = {
  notifications: boolean
  emailAlerts: boolean
  faceRecognition: boolean
  confidenceThreshold: number
  locationCheck: boolean
  setField: <K extends keyof Omit<SettingsState, 'setField'>>(
    key: K,
    value: SettingsState[K],
  ) => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      notifications: true,
      emailAlerts: false,
      faceRecognition: true,
      confidenceThreshold: 85,
      locationCheck: true,
      setField: (key, value) => set({ [key]: value } as Partial<SettingsState>),
    }),
    { name: 'scanin-settings' },
  ),
)
