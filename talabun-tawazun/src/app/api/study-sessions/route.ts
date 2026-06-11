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
          orderBy: { createdAt: 'desc' },
          include: { subject: true }
        }
      }
    })

    return NextResponse.json({ sessions: user?.studySessions || [] })
  } catch (error) {
    console.error("Error fetching study sessions:", error)
    return NextResponse.json(
      { error: "حدث خطأ أثناء جلب الجلسات" },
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
    const { startTime, endTime, duration, mode, subjectId } = body

    const user = await prisma.user.findUnique({
      where: { email: session.user.email! }
    })

    const studySession = await prisma.studySession.create({
      data: {
        startTime: new Date(startTime),
        endTime: endTime ? new Date(endTime) : null,
        duration: duration || 0,
        mode: mode || 'pomodoro',
        subjectId: subjectId || null,
        userId: user!.id
      },
      include: { subject: true }
    })

    // Update user XP and streak
    const xpEarned = Math.floor(duration / 5) * 10
    await prisma.user.update({
      where: { id: user!.id },
      data: {
        xp: { increment: xpEarned },
        lastActive: new Date()
      }
    })

    return NextResponse.json(studySession, { status: 201 })
  } catch (error) {
    console.error("Error creating study session:", error)
    return NextResponse.json(
      { error: "حدث خطأ أثناء إنشاء الجلسة" },
      { status: 500 }
    )
  }
}
