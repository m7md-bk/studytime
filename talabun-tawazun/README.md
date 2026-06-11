# توازن الطالب - Talabun Tawazun

منصة إلكترونية متكاملة تساعد طلاب المدارس والجامعات على تحسين أدائهم الأكاديمي من خلال إدارة الوقت بطرق مدعومة بدراسات علمية، وإدارة المصاريف الشخصية.

## ✨ المميزات الرئيسية

### 📚 إدارة الدراسة
- مؤقت بومودورو ذكي (25 دقيقة دراسة + 5 دقائق راحة)
- وضع التركيز العميق (50 دقيقة دراسة + 10 دقائق راحة)
- تتبع جلسات الدراسة تلقائياً
- جدول دراسي أسبوعي
- إدارة المواد والواجبات والاختبارات

### 💰 إدارة الميزانية
- تحديد ميزانية شهرية
- تسجيل المصاريف اليومية
- تصنيف المصاريف (طعام، مواصلات، مستلزمات دراسية، ترفيه)
- رسوم بيانية لتوزيع الإنفاق
- تنبيهات عند الاقتراب من تجاوز الميزانية

### 🏆 نظام التحفيز
- نقاط خبرة (XP) ومستويات
- شارات للإنجازات
- سجل الاستمرارية اليومية
- تحديات أسبوعية

### 📊 التحليلات
- إجمالي ساعات الدراسة
- أكثر المواد دراسة
- معدل الالتزام الأسبوعي والشهري
- مقارنة الأداء

## 🛠 التقنيات المستخدمة

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui, Radix UI
- **State Management**: Zustand
- **Charts**: Recharts
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: NextAuth (Email & Google)
- **Validation**: Zod, React Hook Form

## 🚀 البدء السريع

### المتطلبات المسبقة
- Node.js 18+ 
- PostgreSQL
- npm أو pnpm

### التثبيت

1. استنساخ المشروع:
```bash
git clone <repository-url>
cd talabun-tawazun
```

2. تثبيت الاعتماديات:
```bash
npm install
```

3. إعداد متغيرات البيئة:
```bash
cp .env.example .env
```

4. تعديل ملف `.env` بإضافة بيانات قاعدة البيانات:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/talabun_tawazun"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
```

5. إنشاء قاعدة البيانات:
```bash
npx prisma db push
```

6. تشغيل التطوير:
```bash
npm run dev
```

7. فتح المتصفح على `http://localhost:3000`

## 📁 هيكل المشروع

```
talabun-tawazun/
├── prisma/
│   └── schema.prisma          # مخطط قاعدة البيانات
├── src/
│   ├── app/
│   │   ├── api/               # واجهات برمجة التطبيقات
│   │   ├── auth/              # صفحات المصادقة
│   │   ├── globals.css        # التنسيقات العامة
│   │   ├── layout.tsx         # التخطيط الرئيسي
│   │   └── page.tsx           # الصفحة الرئيسية
│   ├── components/
│   │   ├── ui/                # مكونات الواجهة
│   │   ├── dashboard/         # مكونات لوحة التحكم
│   │   ├── study/             # مكونات الدراسة
│   │   ├── expenses/          # مكونات المصاريف
│   │   └── analytics/         # مكونات التحليلات
│   ├── lib/
│   │   ├── prisma.ts          # إعداد Prisma
│   │   └── utils.ts           # دوال مساعدة
│   ├── store/
│   │   └── useStore.ts        # حالة Zustand
│   └── types/                 # تعريفات TypeScript
├── tailwind.config.ts         # إعداد Tailwind
├── tsconfig.json              # إعداد TypeScript
└── package.json
```

## 🗄️ نماذج قاعدة البيانات

- Users (المستخدمون)
- Subjects (المواد الدراسية)
- Study Sessions (جلسات الدراسة)
- Assignments (الواجبات)
- Exams (الاختبارات)
- Budgets (الميزانيات)
- Expenses (المصاريف)
- Achievements (الإنجازات)
- Notifications (الإشعارات)
- User Settings (إعدادات المستخدم)

## 🔐 المصادقة

يدعم المشروع طريقتين للمصادقة:
1. البريد الإلكتروني وكلمة المرور
2. تسجيل الدخول عبر Google

## 🎨 التصميم

- تصميم عصري وجذاب للطلاب
- دعم كامل للغة العربية (RTL)
- متجاوب مع جميع أحجام الشاشات
- وضع داكن وفاتح
- رسوم متحركة خفيفة

## 📤 النشر على Vercel

1. اربط مستودع GitHub بـ Vercel
2. أضف متغيرات البيئة في إعدادات Vercel:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL`
   - `GOOGLE_CLIENT_ID` (اختياري)
   - `GOOGLE_CLIENT_SECRET` (اختياري)

3. قم بتشغيل أمر البناء:
```bash
npx prisma generate
npm run build
```

4. انشر المشروع!

## 📝 الترخيص

MIT License

## 👨‍💻 المساهمة

المساهمات مرحب بها! يرجى قراءة دليل المساهمة قبل البدء.

---

صُنع بحب ❤️ للطلاب العرب
