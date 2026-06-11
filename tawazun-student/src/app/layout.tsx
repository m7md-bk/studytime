import type { Metadata } from 'next'
import { Cairo } from 'next/font/google'
import './globals.css'

const cairo = Cairo({ 
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
})

export const metadata: Metadata = {
  title: 'توازن الطالب - منصتك لإدارة الوقت والمال',
  description: 'منصة إلكترونية تساعد طلاب المدارس والجامعات على تحسين أدائهم الأكاديمي من خلال إدارة الوقت بطرق مدعومة بدراسات علمية موثوقة، وفي الوقت نفسه تساعدهم على إدارة مصاريفهم الشخصية ووضع ميزانية مناسبة.',
  keywords: ['طالب', 'دراسة', 'إدارة وقت', 'ميزانية', 'بومودورو', 'تحصيل دراسي'],
  authors: [{ name: 'توازن الطالب' }],
  manifest: '/manifest.json',
  themeColor: '#3B82F6',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={cairo.className}>{children}</body>
    </html>
  )
}
