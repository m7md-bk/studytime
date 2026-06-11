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
        subjects: {
          orderBy: { createdAt: 'desc' }
        }
      }
    })

    return NextResponse.json({ subjects: user?.subjects || [] })
  } catch (error) {
    console.error("Error fetching subjects:", error)
    return NextResponse.json(
      { error: "حدث خطأ أثناء جلب المواد" },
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
    const { name, color } = body

    const user = await prisma.user.findUnique({
      where: { email: session.user.email! }
    })

    const subject = await prisma.subject.create({
      data: {
        name,
        color: color || '#3B82F6',
        userId: user!.id
      }
    })

    return NextResponse.json(subject, { status: 201 })
  } catch (error) {
    console.error("Error creating subject:", error)
    return NextResponse.json(
      { error: "حدث خطأ أثناء إنشاء المادة" },
      { status: 500 }
    )
  }
}
