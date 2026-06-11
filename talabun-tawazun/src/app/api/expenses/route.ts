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
        expenses: {
          orderBy: { date: 'desc' },
          include: { budget: true }
        }
      }
    })

    return NextResponse.json({ expenses: user?.expenses || [] })
  } catch (error) {
    console.error("Error fetching expenses:", error)
    return NextResponse.json(
      { error: "حدث خطأ أثناء جلب المصاريف" },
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
    const { amount, category, description, budgetId } = body

    const user = await prisma.user.findUnique({
      where: { email: session.user.email! }
    })

    // Get current month's budget if not provided
    let budgetIdToUse = budgetId
    if (!budgetIdToUse) {
      const now = new Date()
      const currentBudget = await prisma.budget.findFirst({
        where: {
          userId: user!.id,
          month: now.getMonth() + 1,
          year: now.getFullYear()
        }
      })
      
      if (!currentBudget) {
        return NextResponse.json(
          { error: "لا توجد ميزانية لهذا الشهر" },
          { status: 400 }
        )
      }
      budgetIdToUse = currentBudget.id
    }

    const expense = await prisma.expense.create({
      data: {
        amount,
        category,
        description: description || null,
        budgetId: budgetIdToUse,
        userId: user!.id
      }
    })

    return NextResponse.json(expense, { status: 201 })
  } catch (error) {
    console.error("Error creating expense:", error)
    return NextResponse.json(
      { error: "حدث خطأ أثناء تسجيل المصروف" },
      { status: 500 }
    )
  }
}
