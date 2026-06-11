import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}

export function formatTime(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  if (hours > 0) {
    return `${hours}س ${mins}د`
  }
  return `${mins}د`
}

export function calculateLevel(xp: number): number {
  return Math.floor(Math.sqrt(xp / 100)) + 1
}

export function calculateXPForNextLevel(level: number): number {
  return level * level * 100
}

export const expenseCategories = [
  { value: 'food', label: 'الطعام', color: '#EF4444' },
  { value: 'transport', label: 'المواصلات', color: '#F59E0B' },
  { value: 'supplies', label: 'المستلزمات الدراسية', color: '#3B82F6' },
  { value: 'entertainment', label: 'الترفيه', color: '#8B5CF6' },
  { value: 'other', label: 'أخرى', color: '#6B7280' },
] as const

export const studyModes = [
  { value: 'pomodoro', label: 'بومودورو', work: 25, break: 5 },
  { value: 'deep', label: 'تركيز عميق', work: 50, break: 10 },
  { value: 'custom', label: 'مخصص', work: 0, break: 0 },
] as const
