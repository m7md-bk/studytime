import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, locale: string = 'ar-SA', currency: string = 'SAR') {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount)
}

export function formatDate(date: Date, locale: string = 'ar-SA') {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}

export function formatTime(date: Date, locale: string = 'ar-SA') {
  return new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

export function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'صباح الخير'
  if (hour < 18) return 'مساء الخير'
  return 'مساء النور'
}

export function calculateLevel(xp: number): number {
  return Math.floor(xp / 100) + 1
}

export function calculateProgress(xp: number): number {
  const currentLevelXp = (calculateLevel(xp) - 1) * 100
  const nextLevelXp = calculateLevel(xp) * 100
  return ((xp - currentLevelXp) / (nextLevelXp - currentLevelXp)) * 100
}

export const categoryColors: Record<string, string> = {
  food: '#EF4444',
  transport: '#3B82F6',
  supplies: '#10B981',
  entertainment: '#F59E0B',
  other: '#8B5CF6',
}

export const categoryNamesAr: Record<string, string> = {
  food: 'الطعام',
  transport: 'المواصلات',
  supplies: 'المستلزمات الدراسية',
  entertainment: 'الترفيه',
  other: 'أخرى',
}

export const categoryNamesEn: Record<string, string> = {
  food: 'Food',
  transport: 'Transport',
  supplies: 'Supplies',
  entertainment: 'Entertainment',
  other: 'Other',
}

export const priorityColors: Record<string, string> = {
  low: '#10B981',
  medium: '#F59E0B',
  high: '#EF4444',
}

export const priorityNamesAr: Record<string, string> = {
  low: 'منخفض',
  medium: 'متوسط',
  high: 'مرتفع',
}

export const priorityNamesEn: Record<string, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
}
