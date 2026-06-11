import type { Metadata } from "next"
import { Cairo } from "next/font/google"
import "./globals.css"

const cairo = Cairo({ 
  subsets: ["arabic", "latin"],
  variable: "--font-cairo"
})

export const metadata: Metadata = {
  title: "توازن الطالب - منصتك للدراسة والميزانية",
  description: "منصة إلكترونية تساعد طلاب المدارس والجامعات على تحسين أدائهم الأكاديمي من خلال إدارة الوقت ووضع ميزانية مناسبة",
  keywords: ["دراسة", "طلاب", "إدارة وقت", "ميزانية", "بومودورو", "تعليم"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cairo.className}>
        {children}
      </body>
    </html>
  )
}
