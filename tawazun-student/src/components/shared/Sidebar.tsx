import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { 
  LayoutDashboard, 
  BookOpen, 
  Timer, 
  BarChart3, 
  Wallet, 
  Lightbulb, 
  Trophy,
  Settings,
  LogOut
} from 'lucide-react'
import { signOut } from 'next-auth/react'
import { Button } from './ui/Button'

const navigation = [
  { name: 'لوحة التحكم', href: '/dashboard', icon: LayoutDashboard },
  { name: 'جدول الدراسة', href: '/dashboard/schedule', icon: BookOpen },
  { name: 'مؤقت الدراسة', href: '/dashboard/timer', icon: Timer },
  { name: 'الإحصائيات', href: '/dashboard/analytics', icon: BarChart3 },
  { name: 'المصاريف', href: '/dashboard/expenses', icon: Wallet },
  { name: 'المساعد الذكي', href: '/dashboard/assistant', icon: Lightbulb },
  { name: 'الإنجازات', href: '/dashboard/achievements', icon: Trophy },
  { name: 'الإعدادات', href: '/dashboard/settings', icon: Settings },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full flex-col bg-card border-l">
      <div className="flex h-16 items-center px-6 border-b">
        <Link href="/dashboard" className="flex items-center gap-2 font-bold text-xl text-primary">
          <BookOpen className="h-6 w-6" />
          <span>توازن</span>
        </Link>
      </div>
      
      <nav className="flex-1 space-y-1 p-4 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={() => signOut({ callbackUrl: '/' })}
        >
          <LogOut className="h-5 w-5" />
          تسجيل الخروج
        </Button>
      </div>
    </div>
  )
}
