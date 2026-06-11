'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Timer } from '@/components/study/Timer'
import { 
  BookOpen, 
  Clock, 
  DollarSign, 
  Trophy, 
  TrendingUp,
  Calendar,
  Bell,
  Settings,
  Menu,
  GraduationCap
} from 'lucide-react'

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  
  // Mock data - will be fetched from API in production
  const dashboardData = {
    todayStudyHours: '2.5',
    pendingAssignments: 3,
    budgetRemaining: 450,
    streak: 7,
    level: 5,
    xp: 2500,
  }

  const navItems = [
    { icon: Clock, label: 'المؤقت', href: '/study' },
    { icon: BookOpen, label: 'المواد', href: '/subjects' },
    { icon: Calendar, label: 'الجدول', href: '/schedule' },
    { icon: DollarSign, label: 'الميزانية', href: '/budget' },
    { icon: TrendingUp, label: 'التحليلات', href: '/analytics' },
    { icon: Trophy, label: 'الإنجازات', href: '/achievements' },
    { icon: Bell, label: 'الإشعارات', href: '/notifications' },
    { icon: Settings, label: 'الإعدادات', href: '/settings' },
  ]

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="md:hidden"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <GraduationCap className="h-8 w-8 text-primary" />
              <h1 className="text-xl font-bold">توازن الطالب</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10">
              <Trophy className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">مستوى {dashboardData.level}</span>
            </div>
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`fixed right-0 top-16 z-40 h-[calc(100vh-4rem)] w-64 border-l bg-background transition-transform ${
          isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
        } md:translate-x-0`}>
          <nav className="p-4 space-y-2">
            {navItems.map((item) => (
              <Button
                key={item.label}
                variant="ghost"
                className="w-full justify-start gap-3"
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className={`flex-1 p-6 transition-all ${
          isSidebarOpen ? 'md:mr-64' : ''
        }`}>
          <div className="space-y-6">
            {/* Welcome Section */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">مرحباً بك 👋</h2>
                <p className="text-muted-foreground">لنبدأ يومًا منتجًا جديدًا!</p>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">ساعات الدراسة اليوم</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{dashboardData.todayStudyHours}</div>
                  <p className="text-xs text-muted-foreground">+20% من الأمس</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">الواجبات المتبقية</CardTitle>
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{dashboardData.pendingAssignments}</div>
                  <p className="text-xs text-muted-foreground">موعد التسليم قريب</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">المتبقي من الميزانية</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{dashboardData.budgetRemaining} ر.س</div>
                  <p className="text-xs text-muted-foreground">من أصل 1000 ر.س</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">أيام الاستمرارية</CardTitle>
                  <Trophy className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{dashboardData.streak} أيام</div>
                  <p className="text-xs text-muted-foreground">استمر في التقدم!</p>
                </CardContent>
              </Card>
            </div>

            {/* Timer Section */}
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>مؤقت الدراسة</CardTitle>
                  <CardDescription>اختر وضع الدراسة المناسب وابدأ التركيز</CardDescription>
                </CardHeader>
                <CardContent>
                  <Timer />
                </CardContent>
              </Card>

              {/* Quick Tasks */}
              <Card>
                <CardHeader>
                  <CardTitle>المهام السريعة</CardTitle>
                  <CardDescription>أهم المهام المطلوبة اليوم</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { title: 'حل تمارين الرياضيات', due: 'اليوم', priority: 'high' },
                      { title: 'قراءة الفصل 5 من التاريخ', due: 'غداً', priority: 'medium' },
                      { title: 'تحضير عرض التقديمي', due: 'الأربعاء', priority: 'high' },
                    ].map((task, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-lg border">
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${
                            task.priority === 'high' ? 'bg-red-500' : 'bg-yellow-500'
                          }`} />
                          <span>{task.title}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">{task.due}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
