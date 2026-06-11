import { create } from 'zustand'

interface StudySession {
  id: string
  startTime: Date
  endTime: Date | null
  duration: number
  mode: string
  subjectId: string | null
}

interface DashboardState {
  todayStudyHours: string
  pendingAssignments: number
  budgetRemaining: number
  streak: number
  level: number
  xp: number
  weeklyStudyMinutes: number
  subjects: any[]
  achievements: any[]
  setDashboardData: (data: Partial<DashboardState>) => void
}

interface TimerState {
  isActive: boolean
  timeLeft: number
  mode: 'work' | 'break'
  studyMode: 'pomodoro' | 'deep' | 'custom'
  customWorkTime: number
  customBreakTime: number
  session: StudySession | null
  startTimer: (mode: 'pomodoro' | 'deep' | 'custom') => void
  pauseTimer: () => void
  resetTimer: () => void
  tick: () => void
  setCustomTimes: (work: number, breakTime: number) => void
}

export const useDashboardStore = create<DashboardState>((set) => ({
  todayStudyHours: '0',
  pendingAssignments: 0,
  budgetRemaining: 0,
  streak: 0,
  level: 1,
  xp: 0,
  weeklyStudyMinutes: 0,
  subjects: [],
  achievements: [],
  setDashboardData: (data) => set(data),
}))

export const useTimerStore = create<TimerState>((set, get) => ({
  isActive: false,
  timeLeft: 25 * 60,
  mode: 'work',
  studyMode: 'pomodoro',
  customWorkTime: 25,
  customBreakTime: 5,
  session: null,
  
  startTimer: (studyMode) => {
    const state = get()
    let workTime = 25
    let breakTime = 5
    
    if (studyMode === 'deep') {
      workTime = 50
      breakTime = 10
    } else if (studyMode === 'custom') {
      workTime = state.customWorkTime
      breakTime = state.customBreakTime
    }
    
    set({
      isActive: true,
      mode: 'work',
      studyMode,
      timeLeft: workTime * 60,
      session: {
        id: '',
        startTime: new Date(),
        endTime: null,
        duration: 0,
        mode: studyMode,
        subjectId: null,
      }
    })
  },
  
  pauseTimer: () => set({ isActive: false }),
  
  resetTimer: () => {
    const state = get()
    let workTime = 25
    
    if (state.studyMode === 'deep') {
      workTime = 50
    } else if (state.studyMode === 'custom') {
      workTime = state.customWorkTime
    }
    
    set({ 
      isActive: false, 
      timeLeft: workTime * 60,
      mode: 'work',
      session: null
    })
  },
  
  tick: () => {
    const state = get()
    if (!state.isActive || state.timeLeft <= 0) return
    
    const newTimeLeft = state.timeLeft - 1
    
    if (newTimeLeft === 0) {
      // Timer completed, switch mode
      const isWorkDone = state.mode === 'work'
      let nextTime = isWorkDone ? 
        (state.studyMode === 'deep' ? 10 * 60 : 
         state.studyMode === 'custom' ? state.customBreakTime * 60 : 5 * 60) :
        (state.studyMode === 'deep' ? 50 * 60 :
         state.studyMode === 'custom' ? state.customWorkTime * 60 : 25 * 60)
      
      // Save session when work is done
      if (isWorkDone && state.session) {
        // Session would be saved to backend here
        console.log('Session completed:', state.session)
      }
      
      set({ 
        timeLeft: nextTime, 
        mode: isWorkDone ? 'break' : 'work' 
      })
    } else {
      set({ timeLeft: newTimeLeft })
    }
  },
  
  setCustomTimes: (work, breakTime) => set({ customWorkTime: work, customBreakTime: breakTime }),
}))
