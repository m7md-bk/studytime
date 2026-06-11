import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting seed...')

  // Create demo user
  const hashedPassword = await bcrypt.hash('demo123', 12)
  
  const user = await prisma.user.upsert({
    where: { email: 'demo@talabun.com' },
    update: {},
    create: {
      email: 'demo@talabun.com',
      name: 'طالب تجريبي',
      password: hashedPassword,
      level: 5,
      xp: 2500,
      streak: 7,
      settings: {
        create: {
          theme: 'light',
          language: 'ar',
        }
      }
    },
  })

  console.log(`✅ Created user: ${user.email}`)

  // Create subjects
  const subjects = [
    { name: 'الرياضيات', color: '#3B82F6' },
    { name: 'الفيزياء', color: '#8B5CF6' },
    { name: 'الكيمياء', color: '#EF4444' },
    { name: 'اللغة العربية', color: '#10B981' },
    { name: 'اللغة الإنجليزية', color: '#F59E0B' },
    { name: 'التاريخ', color: '#EC4899' },
  ]

  for (const subject of subjects) {
    await prisma.subject.upsert({
      where: { id: subject.name },
      update: {},
      create: {
        id: subject.name,
        name: subject.name,
        color: subject.color,
        userId: user.id,
      },
    })
    console.log(`✅ Created subject: ${subject.name}`)
  }

  // Create sample assignments
  const now = new Date()
  const tomorrow = new Date(now)
  tomorrow.setDate(tomorrow.getDate() + 1)
  
  const nextWeek = new Date(now)
  nextWeek.setDate(nextWeek.getDate() + 7)

  await prisma.assignment.create({
    data: {
      title: 'حل تمارين الجبر',
      description: 'حل المسائل من 1 إلى 20 في الفصل الثالث',
      dueDate: tomorrow,
      subjectId: 'الرياضيات',
      userId: user.id,
    }
  })

  await prisma.assignment.create({
    data: {
      title: 'كتابة بحث عن الفيزياء الحديثة',
      description: 'بحث من 5 صفحات عن النسبية',
      dueDate: nextWeek,
      subjectId: 'الفيزياء',
      userId: user.id,
    }
  })

  console.log('✅ Created sample assignments')

  // Create current month budget
  const budget = await prisma.budget.upsert({
    where: {
      userId_month_year: {
        userId: user.id,
        month: now.getMonth() + 1,
        year: now.getFullYear(),
      }
    },
    update: {},
    create: {
      amount: 1000,
      month: now.getMonth() + 1,
      year: now.getFullYear(),
      userId: user.id,
    }
  })

  console.log('✅ Created monthly budget')

  // Create sample expenses
  const expenseCategories = ['food', 'transport', 'supplies', 'entertainment']
  
  for (let i = 0; i < 5; i++) {
    await prisma.expense.create({
      data: {
        amount: Math.floor(Math.random() * 100) + 20,
        category: expenseCategories[Math.floor(Math.random() * expenseCategories.length)],
        description: `مصروف تجريبي ${i + 1}`,
        budgetId: budget.id,
        userId: user.id,
      }
    })
  }

  console.log('✅ Created sample expenses')

  // Create achievements
  const achievements = [
    {
      type: 'milestone',
      title: 'بداية الرحلة',
      description: 'أكملت أول جلسة دراسة',
      icon: '🎯',
      points: 100,
    },
    {
      type: 'streak',
      title: 'أسبوع من الالتزام',
      description: 'حافظت على الاستمرارية لمدة 7 أيام',
      icon: '🔥',
      points: 500,
    },
    {
      type: 'badge',
      title: 'سيد البومودورو',
      description: 'أكملت 50 جلسة بومودورو',
      icon: '⏰',
      points: 1000,
    },
  ]

  for (const achievement of achievements) {
    await prisma.achievement.upsert({
      where: { id: achievement.title },
      update: {},
      create: {
        id: achievement.title,
        ...achievement,
        userId: user.id,
      }
    })
  }

  console.log('✅ Created sample achievements')

  console.log('🎉 Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
