import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import prisma from "@/lib/prisma"

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession()
    
    if (!session?.user) {
      return NextResponse.json({ error: "غير مصرح" }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email! },
      include: {
        studySessions: {
          where: {
            startTime: {
              gte: new Date(new Date().setHours(0, 0, 0, 0))
            }
          }
        },
        assignments: {
          where: {
            completed: false,
            dueDate: {
              gte: new Date(new Date().setHours(0, 0, 0, 0))
            }
          }
        },
        budgets: {
          where: {
            month: new Date().getMonth() + 1,
            year: new Date().getFullYear()
          },
          include: {
            expenses: true
          }
        },
        subjects: true
      }
    })

    const todayStudyMinutes = user?.studySessions.reduce((acc, session) => {
      return acc + (session.duration || 0)
    }, 0) || 0

    const currentBudget = user?.budgets[0]
    const totalExpenses = currentBudget?.expenses.reduce((acc, expense) => {
      return acc + expense.amount
    }, 0) || 0
    const budgetRemaining = (currentBudget?.amount || 0) - totalExpenses

    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    
    const weeklySessions = await prisma.studySession.findMany({
      where: {
        userId: user!.id,
        startTime: { gte: weekAgo }
      }
    })

    const weeklyStudyMinutes = weeklySessions.reduce((acc, session) => {
      return acc + (session.duration || 0)
    }, 0)

    return NextResponse.json({
      todayStudyHours: (todayStudyMinutes / 60).toFixed(1),
      pendingAssignments: user?.assignments.length || 0,
      budgetRemaining,
      streak: user?.streak || 0,
      level: user?.level || 1,
      xp: user?.xp || 0,
      weeklyStudyMinutes,
      subjects: user?.subjects || [],
      achievements: user?.achievements?.slice(0, 5) || []
    })
  } catch (error) {
    console.error("Error fetching dashboard data:", error)
    return NextResponse.json(
      { error: "حدث خطأ أثناء جلب بيانات لوحة التحكم" },
      { status: 500 }
    )
  }
}
