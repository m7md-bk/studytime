import { getCurrentUser } from '@/lib/auth'
import Sidebar from '@/components/shared/Sidebar'
import { redirect } from 'next/navigation'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await getCurrentUser()
  
  if (!user) {
    redirect('/login')
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <aside className="w-64 hidden md:block">
        <Sidebar />
      </aside>
      <main className="flex-1 overflow-y-auto">
        <div className="md:hidden p-4 border-b flex items-center justify-between">
          <span className="font-bold text-lg">توازن الطالب</span>
        </div>
        <div className="p-6 md:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
