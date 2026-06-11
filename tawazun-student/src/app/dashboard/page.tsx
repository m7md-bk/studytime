import { getCurrentUser } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { getGreeting, calculateLevel, calculateProgress } from '@/lib/utils'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { BookOpen, Clock, Wallet, Flame, TrendingUp, Plus } from 'lucide-react'
import Link from 'next/link'

export default async function DashboardPage() {
  const user = await getCurrentUser()
  
  if (!user) {
    return null
  }

  // Fetch user data
  const userData = await prisma.user.findUnique({
    where: { id: user.id },
    include: {
      subjects: true,
      assignments: {
        where: { completed: false },
        orderBy: { dueDate: 'asc' },
        take: 5,
      },
      exams: {
        orderBy: { date: 'asc' },
        take: 3,
      },
      budgets: {
        orderBy: { createdAt: 'desc' },
        take: 1,
        include: {
          expenses: true,
        },
      },
      studySessions: {
        where: {
          startTime: {
            gte: new Date(new Date().setHours(0, 0, 0, 0)),
          },
        },
      },
      achievements: {
        orderBy: { unlockedAt: 'desc' },
        take: 3,
      },
    },
  })

  // Calculate today's study hours
  const todayStudyMinutes = userData?.studySessions.reduce((acc, session) => {
    return acc + (session.duration || 0)
  }, 0) || 0
  
  const todayStudyHours = (todayStudyMinutes / 60).toFixed(1)

  // Calculate remaining budget
  const currentBudget = userData?.budgets[0]
  const totalExpenses = currentBudget?.expenses.reduce((acc, expense) => {
    return acc + expense.amount
  }, 0) || 0
  const remainingBudget = (currentBudget?.amount || 0) - totalExpenses

  const greeting = getGreeting()

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">{greeting}، {user.name || 'طالب'}</h1>
          <p className="text-muted-foreground mt-1">إليك ملخص أدائك اليوم</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-sm">
            <div className="font-medium">المستوى {user.level}</div>
            <div className="w-32 h-2 bg-muted rounded-full mt-1 overflow-hidden">
              <div 
                className="h-full bg-primary transition-all"
                style={{ width: `${calculateProgress(user.xp)}%` }}
              />
            </div>
            <div className="text-xs text-muted-foreground mt-1">{user.xp} XP</div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">ساعات الدراسة اليوم</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todayStudyHours}</div>
            <p className="text-xs text-muted-foreground">ساعة من التركيز</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">المهام المتبقية</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userData?.assignments.length || 0}</div>
            <p className="text-xs text-muted-foreground">واجب غير مكتمل</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">الميزانية المتبقية</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{remainingBudget.toFixed(0)}</div>
            <p className="text-xs text-muted-foreground">ريال سعودي</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">أيام الاستمرارية</CardTitle>
            <Flame className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{user.streak}</div>
            <p className="text-xs text-muted-foreground">يوم متتالي</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Upcoming Assignments */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>الواجبات القادمة</CardTitle>
              <Link href="/dashboard/schedule">
                <Button variant="ghost" size="sm">
                  <Plus className="h-4 w-4 ml-2" />
                  إضافة واجب
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {userData?.assignments && userData.assignments.length > 0 ? (
              <div className="space-y-4">
                {userData.assignments.map((assignment) => (
                  <div key={assignment.id} className="flex items-center justify-between p-3 rounded-lg border bg-card">
                    <div className="flex-1">
                      <div className="font-medium">{assignment.title}</div>
                      <div className="text-sm text-muted-foreground">
                        مستحق: {new Date(assignment.dueDate).toLocaleDateString('ar-SA')}
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs ${
                      assignment.priority === 'high' ? 'bg-red-100 text-red-800' :
                      assignment.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {assignment.priority === 'high' ? 'مرتفع' :
                       assignment.priority === 'medium' ? 'متوسط' : 'منخفض'}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                لا توجد واجبات قادمة
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Achievements */}
        <Card>
          <CardHeader>
            <CardTitle>الإنجازات الأخيرة</CardTitle>
          </CardHeader>
          <CardContent>
            {userData?.achievements && userData.achievements.length > 0 ? (
              <div className="space-y-4">
                {userData.achievements.map((achievement) => (
                  <div key={achievement.id} className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Trophy className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">{achievement.title}</div>
                      <div className="text-xs text-muted-foreground">{achievement.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                ابدأ دراستك لفتح الإنجازات
              </div>
            )}
          </CardContent>
        </Card>

        {/* Upcoming Exams */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>الاختبارات القادمة</CardTitle>
              <Link href="/dashboard/schedule">
                <Button variant="ghost" size="sm">عرض الكل</Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {userData?.exams && userData.exams.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-3">
                {userData.exams.map((exam) => (
                  <div key={exam.id} className="p-4 rounded-lg border bg-card">
                    <div className="font-medium mb-2">{exam.title}</div>
                    <div className="text-sm text-muted-foreground">
                      {new Date(exam.date).toLocaleDateString('ar-SA', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </div>
                    {exam.location && (
                      <div className="text-sm text-muted-foreground mt-1">
                        {exam.location}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                لا توجد اختبارات قادمة
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
