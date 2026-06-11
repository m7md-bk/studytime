import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { TimerMode, TimerState, TimerSettings, Language, Theme } from '@/types'

interface AppState {
  // Timer state
  timer: TimerState
  timerSettings: {
    pomodoro: TimerSettings
    deepFocus: TimerSettings
    custom: TimerSettings
  }
  
  // App settings
  language: Language
  theme: Theme
  
  // Actions
  setTimerMode: (mode: TimerMode) => void
  setTimeLeft: (time: number) => void
  setIsRunning: (running: boolean) => void
  setIsBreak: (isBreak: boolean) => void
  incrementSessions: () => void
  resetTimer: () => void
  updateTimerSettings: (mode: TimerMode, settings: TimerSettings) => void
  setLanguage: (language: Language) => void
  setTheme: (theme: Theme) => void
}

const defaultTimerSettings = {
  pomodoro: { workMinutes: 25, breakMinutes: 5 },
  deepFocus: { workMinutes: 50, breakMinutes: 10 },
  custom: { workMinutes: 25, breakMinutes: 5 },
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      timer: {
        mode: 'pomodoro',
        timeLeft: 25 * 60,
        isRunning: false,
        isBreak: false,
        sessionsCompleted: 0,
      },
      timerSettings: defaultTimerSettings,
      language: 'ar',
      theme: 'light',
      
      setTimerMode: (mode: TimerMode) => {
        const settings = get().timerSettings[mode]
        set({
          timer: {
            ...get().timer,
            mode,
            timeLeft: settings.workMinutes * 60,
            isRunning: false,
            isBreak: false,
          },
        })
      },
      
      setTimeLeft: (time: number) =>
        set((state) => ({
          timer: { ...state.timer, timeLeft },
        })),
      
      setIsRunning: (isRunning: boolean) =>
        set((state) => ({
          timer: { ...state.timer, isRunning },
        })),
      
      setIsBreak: (isBreak: boolean) =>
        set((state) => ({
          timer: { ...state.timer, isBreak },
        })),
      
      incrementSessions: () =>
        set((state) => ({
          timer: {
            ...state.timer,
            sessionsCompleted: state.timer.sessionsCompleted + 1,
          },
        })),
      
      resetTimer: () => {
        const { timer, timerSettings } = get()
        const settings = timerSettings[timer.mode]
        set({
          timer: {
            ...timer,
            timeLeft: timer.isBreak ? settings.breakMinutes * 60 : settings.workMinutes * 60,
            isRunning: false,
          },
        })
      },
      
      updateTimerSettings: (mode: TimerMode, settings: TimerSettings) =>
        set((state) => ({
          timerSettings: {
            ...state.timerSettings,
            [mode]: settings,
          },
        })),
      
      setLanguage: (language: Language) => set({ language }),
      setTheme: (theme: Theme) => set({ theme }),
    }),
    {
      name: 'tawazun-storage',
      partialize: (state) => ({
        timerSettings: state.timerSettings,
        language: state.language,
        theme: state.theme,
      }),
    }
  )
)
