import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Hash password for demo user
  const hashedPassword = await bcrypt.hash('demo123', 10)

  // Create demo user
  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@tawazun.com' },
    update: {},
    create: {
      email: 'demo@tawazun.com',
      name: 'طالب تجريبي',
      password: hashedPassword,
      xp: 150,
      level: 2,
      streak: 5,
      subjects: {
        create: [
          {
            name: 'الرياضيات',
            color: '#3B82F6',
            studyHours: 10.5,
          },
          {
            name: 'الفيزياء',
            color: '#10B981',
            studyHours: 8.0,
          },
          {
            name: 'اللغة العربية',
            color: '#F59E0B',
            studyHours: 6.5,
          },
          {
            name: 'اللغة الإنجليزية',
            color: '#8B5CF6',
            studyHours: 12.0,
          },
          {
            name: 'الكيمياء',
            color: '#EF4444',
            studyHours: 7.5,
          },
        ],
      },
      assignments: {
        create: [
          {
            title: 'حل تمارين الفصل الثالث',
            description: 'حل جميع التمارين في الصفحة 45-50',
            dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
            priority: 'high',
            completed: false,
          },
          {
            title: 'كتابة تقرير معملي',
            description: 'تقرير تجربة المعامل الكيميائية',
            dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
            priority: 'medium',
            completed: false,
          },
          {
            title: 'مراجعة الدرس الخامس',
            description: 'مراجعة شاملة للدرس الخامس',
            dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // 1 day from now
            priority: 'high',
            completed: false,
          },
        ],
      },
      exams: {
        create: [
          {
            title: 'امتحان الرياضيات النصفي',
            date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
            location: 'قاعة المحاضرات 1',
            notes: 'مراجعة الفصول 1-5',
          },
          {
            title: 'اختبار الفيزياء الأسبوعي',
            date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
            location: 'المدرج الرئيسي',
          },
        ],
      },
      budgets: {
        create: {
          amount: 1000,
          period: 'monthly',
          startDate: new Date(),
          endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          expenses: {
            create: [
              {
                amount: 150,
                category: 'food',
                description: 'وجبات أسبوع',
                date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
              },
              {
                amount: 50,
                category: 'transport',
                description: 'مواصلات',
                date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
              },
              {
                amount: 200,
                category: 'supplies',
                description: 'كتب وأدوات دراسية',
                date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
              },
              {
                amount: 80,
                category: 'entertainment',
                description: 'خروج مع الأصدقاء',
                date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
              },
              {
                amount: 30,
                category: 'other',
                description: 'مصروفات متنوعة',
                date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
              },
            ],
          },
        },
      },
      achievements: {
        create: [
          {
            type: 'study_hours',
            title: 'بداية الرحلة',
            description: 'أكملت أول ساعة دراسة',
            points: 10,
          },
          {
            type: 'streak',
            title: 'المثابر',
            description: 'حافظت على استمرارية 5 أيام',
            points: 25,
          },
        ],
      },
      notifications: {
        create: [
          {
            title: 'مرحباً بك في توازن!',
            message: 'نتمنى لك رحلة دراسية موفقة. ابدأ بتنظيم وقتك ومصاريفك الآن.',
            type: 'info',
          },
          {
            title: 'تذكير بالدراسة',
            message: 'لديك امتحان الرياضيات بعد 10 أيام. هل بدأت بالمراجعة؟',
            type: 'reminder',
          },
        ],
      },
      userSettings: {
        create: {
          theme: 'light',
          language: 'ar',
          notifications: true,
          pomodoroWork: 25,
          pomodoroBreak: 5,
          deepFocusWork: 50,
          deepFocusBreak: 10,
        },
      },
    },
  })

  // Create study sessions for the demo user
  const subjects = await prisma.subject.findMany({
    where: { userId: demoUser.id },
  })

  if (subjects.length > 0) {
    await prisma.studySession.createMany({
      data: [
        {
          userId: demoUser.id,
          subjectId: subjects[0]?.id,
          startTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
          endTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 25 * 60 * 1000),
          duration: 25,
          mode: 'pomodoro',
          completed: true,
        },
        {
          userId: demoUser.id,
          subjectId: subjects[1]?.id,
          startTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
          endTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 50 * 60 * 1000),
          duration: 50,
          mode: 'deepFocus',
          completed: true,
        },
        {
          userId: demoUser.id,
          subjectId: subjects[2]?.id,
          startTime: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
          endTime: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000 + 25 * 60 * 1000),
          duration: 25,
          mode: 'pomodoro',
          completed: true,
        },
      ],
    })
  }

  console.log('✅ Seeding completed successfully!')
  console.log(`📧 Demo user: demo@tawazun.com`)
  console.log(`🔑 Demo password: demo123`)
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
