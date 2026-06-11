'use client'

import { SessionProvider } from 'next-auth/react'
import { useAppStore } from '@/store/useAppStore'
import { useEffect } from 'react'

export default function Providers({ children }: { children: React.ReactNode }) {
  const theme = useAppStore((state) => state.theme)
  
  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else if (theme === 'light') {
      root.classList.remove('dark')
    } else {
      // System preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      if (prefersDark) {
        root.classList.add('dark')
      } else {
        root.classList.remove('dark')
      }
    }
  }, [theme])

  return <SessionProvider>{children}</SessionProvider>
}
