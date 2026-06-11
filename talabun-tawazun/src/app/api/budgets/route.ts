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
        budgets: {
          orderBy: [{ year: 'desc' }, { month: 'desc' }],
          include: { expenses: true }
        }
      }
    })

    return NextResponse.json({ budgets: user?.budgets || [] })
  } catch (error) {
    console.error("Error fetching budgets:", error)
    return NextResponse.json(
      { error: "حدث خطأ أثناء جلب الميزانيات" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession()
    
    if (!session?.user) {
      return NextResponse.json({ error: "غير مصرح" }, { status: 401 })
    }

    const body = await request.json()
    const { amount, month, year } = body

    const user = await prisma.user.findUnique({
      where: { email: session.user.email! }
    })

    // Check if budget exists for this month
    const existingBudget = await prisma.budget.findUnique({
      where: {
        userId_month_year: {
          userId: user!.id,
          month,
          year
        }
      }
    })

    let budget
    if (existingBudget) {
      budget = await prisma.budget.update({
        where: { id: existingBudget.id },
        data: { amount }
      })
    } else {
      budget = await prisma.budget.create({
        data: {
          amount,
          month,
          year,
          userId: user!.id
        }
      })
    }

    return NextResponse.json(budget, { status: 201 })
  } catch (error) {
    console.error("Error creating budget:", error)
    return NextResponse.json(
      { error: "حدث خطأ أثناء إنشاء الميزانية" },
      { status: 500 }
    )
  }
}
