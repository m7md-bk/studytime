import { User, Subject, StudySession, Assignment, Exam, Budget, Expense, Achievement, Notification, UserSettings } from '@prisma/client'

export type { User, Subject, StudySession, Assignment, Exam, Budget, Expense, Achievement, Notification, UserSettings }

export interface DashboardStats {
  todayStudyHours: number
  todayTasks: number
  remainingBudget: number
  streak: number
  weeklyPerformance: number
}

export interface StudySessionWithSubject extends StudySession {
  subject: Subject | null
}

export interface AssignmentWithSubject extends Assignment {
  subject: Subject | null
}

export interface ExamWithSubject extends Exam {
  subject: Subject | null
}

export interface BudgetWithExpenses extends Budget {
  expenses: Expense[]
}

export interface UserWithRelations extends User {
  subjects: Subject[]
  studySessions: StudySession[]
  assignments: Assignment[]
  exams: Exam[]
  budgets: Budget[]
  expenses: Expense[]
  achievements: Achievement[]
  notifications: Notification[]
  userSettings: UserSettings | null
}

export type TimerMode = 'pomodoro' | 'deepFocus' | 'custom'

export interface TimerSettings {
  workMinutes: number
  breakMinutes: number
}

export interface TimerState {
  mode: TimerMode
  timeLeft: number
  isRunning: boolean
  isBreak: boolean
  sessionsCompleted: number
}

export type Language = 'ar' | 'en'
export type Theme = 'light' | 'dark' | 'system'

export interface AppSettings {
  language: Language
  theme: Theme
  notifications: boolean
}

export interface ChartData {
  label: string
  value: number
  [key: string]: string | number
}

export interface ExpenseByCategory {
  category: string
  amount: number
  percentage: number
}

export interface WeeklyStudyData {
  day: string
  hours: number
  date: string
}

export interface SmartSuggestion {
  id: string
  type: 'study' | 'budget' | 'balance' | 'motivation'
  title: string
  message: string
  priority: 'low' | 'medium' | 'high'
}
