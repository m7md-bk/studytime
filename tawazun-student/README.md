# توازن الطالب - Tawazun Student Platform

منصة إلكترونية متكاملة تساعد طلاب المدارس والجامعات على تحسين أدائهم الأكاديمي من خلال إدارة الوقت بطرق مدعومة بدراسات علمية موثوقة، وإدارة المصاريف الشخصية ووضع ميزانية مناسبة.

## 🌟 المميزات الرئيسية

### 1. نظام تسجيل المستخدمين
- إنشاء حساب جديد بالبريد الإلكتروني وكلمة المرور
- تسجيل الدخول باستخدام Google OAuth
- إدارة الجلسات بشكل آمن مع NextAuth

### 2. لوحة التحكم الرئيسية
- عرض ساعات الدراسة اليومية
- متابعة المهام والواجبات المطلوبة
- تتبع الميزانية الشهرية المتبقية
- نظام الاستمرارية (Streak) والتحفيز
- تقييم الأداء الأسبوعي

### 3. مخطط الدراسة الذكي
- إضافة المواد الدراسية مع ألوان مخصصة
- إدارة الواجبات ومواعيد الاستحقاق
- تسجيل مواعيد الاختبارات
- جدول دراسي أسبوعي تفاعلي

### 4. مؤقت الدراسة الذكي
- وضع البومودورو (25 دقيقة دراسة + 5 دقائق راحة)
- وضع التركيز العميق (50 دقيقة دراسة + 10 دقائق راحة)
- مؤقت مخصص حسب الرغبة
- تسجيل تلقائي لجلسات الدراسة
- إحصائيات تفصيلية للتركيز

### 5. قسم التحليلات والإحصائيات
- إجمالي ساعات الدراسة
- توزيع الوقت على المواد
- معدل الالتزام الأسبوعي والشهري
- رسوم بيانية تفاعلية (Recharts)
- مقارنة الأداء بين الفترات

### 6. إدارة المصاريف الشخصية
- تحديد الميزانية الشهرية
- تسجيل المصاريف اليومية مصنفة (طعام، مواصلات، مستلزمات دراسية، ترفيه، أخرى)
- متابعة المبلغ المتبقي
- رسوم بيانية لتوزيع الإنفاق
- تنبيهات عند الاقتراب من تجاوز الميزانية

### 7. المساعد الذكي
- اقتراح أفضل أوقات الدراسة بناءً على النشاط
- تنبيهات عند انخفاض معدل الدراسة
- نصائح لتحسين الجدول الدراسي
- تحذيرات عند زيادة الإنفاق
- نصائح للتوازن بين الدراسة والحياة الشخصية

### 8. نظام التحفيز والألعاب
- شارات إنجاز متنوعة
- نقاط خبرة (XP) ومستويات
- سجل الاستمرارية اليومية
- تحديات أسبوعية محفزة

### 9. الإشعارات والتنبيهات
- تذكير بمواعيد الاختبارات
- تنبيه بجلسات الدراسة المجدولة
- إشعارات تجاوز الميزانية
- إشعارات解锁 الإنجازات الجديدة

### 10. الإعدادات
- التبديل بين الوضع الفاتح والداكن
- دعم اللغة العربية والإنجليزية
- تصدير البيانات (CSV/PDF)
- تعديل بيانات الحساب

## 🛠️ التقنيات المستخدمة

### Frontend
- **Next.js 14** - إطار عمل React بأحدث إصدار
- **TypeScript** - كتابة كود آمن وقابل للصيانة
- **Tailwind CSS** - تصميم سريع ومتجاوب
- **shadcn/ui** - مكونات واجهة عصرية
- **Recharts** - رسوم بيانية تفاعلية
- **Zustand** - إدارة حالة خفيفة وسريعة
- **React Hook Form + Zod** - نماذج وتحقق صحيح

### Backend
- **Next.js API Routes** - واجهات برمجة التطبيقات
- **Prisma ORM** - التعامل مع قاعدة البيانات
- **PostgreSQL** - قاعدة بيانات علائقية
- **NextAuth.js** - مصادقة آمنة
- **bcryptjs** - تشفير كلمات المرور

### DevOps & Deployment
- **Vercel** - استضافة ونشر تلقائي
- **GitHub** - إدارة الإصدارات

## 📦 التثبيت المحلي

### المتطلبات المسبقة
- Node.js 18+ 
- npm أو pnpm
- PostgreSQL 14+
- Git

### خطوات التثبيت

1. **استنساخ المستودع**
```bash
git clone <repository-url>
cd tawazun-student
```

2. **تثبيت التبعيات**
```bash
npm install
```

3. **إعداد متغيرات البيئة**
```bash
cp .env.example .env
```

ثم قم بتعديل ملف `.env` بالقيم التالية:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/tawazun_student?schema=public"
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

4. **إنشاء مفتاح سري لـ NextAuth**
```bash
openssl rand -base64 32
```

5. **إعداد قاعدة البيانات**
```bash
# إنشاء قاعدة البيانات في PostgreSQL
createdb tawazun_student

# تشغيل Prisma migrations
npx prisma migrate dev

# تعبئة البيانات التجريبية
npm run db:seed
```

6. **تشغيل التطبيق**
```bash
npm run dev
```

افتح [http://localhost:3000](http://localhost:3000) في المتصفح

### حساب تجريبي
- **البريد:** demo@tawazun.com
- **كلمة المرور:** demo123

## 🚀 النشر على Vercel

### الخطوات

1. **ارفع المشروع إلى GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo>
git push -u origin main
```

2. **ربط Vercel بـ GitHub**
   - اذهب إلى [vercel.com](https://vercel.com)
   - سجل الدخول بحسابك
   - اضغط "New Project"
   - اختر مستودع GitHub الخاص بك

3. **إعداد متغيرات البيئة في Vercel**
   - DATABASE_URL: رابط قاعدة بيانات PostgreSQL (استخدم خدمة مثل Railway أو Supabase)
   - NEXTAUTH_SECRET: المفتاح السري
   - NEXTAUTH_URL: رابط موقعك على Vercel
   - GOOGLE_CLIENT_ID و GOOGLE_CLIENT_SECRET: إذا كنت تستخدم Google OAuth

4. **النشر**
   - اضغط "Deploy"
   - سيقوم Vercel ببناء ونشر تطبيقك تلقائياً

5. **إعداد قاعدة البيانات للإنتاج**
   - استخدم خدمة PostgreSQL مستضافة مثل:
     - [Supabase](https://supabase.com)
     - [Railway](https://railway.app)
     - [Neon](https://neon.tech)
   - انسخ رابط الاتصال وأضفه إلى متغيرات بيئة Vercel

6. **تشغيل Migrations**
```bash
npx prisma migrate deploy
```

## 📁 هيكل المشروع

```
tawazun-student/
├── prisma/
│   ├── schema.prisma          # مخطط قاعدة البيانات
│   └── seed.ts                # بيانات تجريبية
├── public/                    # الملفات الثابتة
├── src/
│   ├── app/
│   │   ├── api/              # API Routes
│   │   │   └── auth/         # NextAuth endpoints
│   │   ├── dashboard/        # صفحات لوحة التحكم
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx      # الصفحة الرئيسية
│   │   │   ├── schedule/     # جدول الدراسة
│   │   │   ├── timer/        # مؤقت الدراسة
│   │   │   ├── analytics/    # الإحصائيات
│   │   │   ├── expenses/     # المصاريف
│   │   │   ├── assistant/    # المساعد الذكي
│   │   │   ├── achievements/ # الإنجازات
│   │   │   └── settings/     # الإعدادات
│   │   ├── login/            # صفحة تسجيل الدخول
│   │   ├── register/         # صفحة التسجيل
│   │   ├── globals.css       # الأنماط العامة
│   │   ├── layout.tsx        # التخطيط الرئيسي
│   │   └── page.tsx          # الصفحة الرئيسية
│   ├── components/
│   │   ├── ui/               # مكونات UI أساسية
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   └── Label.tsx
│   │   ├── dashboard/        # مكونات لوحة التحكم
│   │   ├── study/            # مكونات الدراسة
│   │   ├── expenses/         # مكونات المصاريف
│   │   ├── analytics/        # مكونات التحليلات
│   │   └── shared/           # مكونات مشتركة
│   │       └── Sidebar.tsx
│   ├── hooks/                # React Hooks مخصصة
│   ├── lib/                  # دوال مساعدة
│   │   ├── prisma.ts
│   │   ├── auth.ts
│   │   └── utils.ts
│   ├── store/                # Zustand stores
│   │   └── useAppStore.ts
│   └── types/                # TypeScript types
│       ├── index.ts
│       └── next-auth.d.ts
├── .env.example              # مثال لمتغيرات البيئة
├── .eslintrc.json
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── tsconfig.json
```

## 🗄️ نموذج قاعدة البيانات

### الجداول الرئيسية

1. **User** - معلومات المستخدمين
2. **Subject** - المواد الدراسية
3. **StudySession** - جلسات الدراسة
4. **Assignment** - الواجبات
5. **Exam** - الاختبارات
6. **Budget** - الميزانيات
7. **Expense** - المصاريف
8. **Achievement** - الإنجازات
9. **Notification** - الإشعارات
10. **UserSettings** - إعدادات المستخدم

### العلاقات
- كل مستخدم لديه مواد دراسية متعددة
- كل مادة لها واجبات واختبارات متعددة
- كل مستخدم لديه ميزانية واحدة نشطة ومصروفات متعددة
- جلسات الدراسة مرتبطة بالمواد والمستخدمين

## 🎨 التصميم

تم تصميم التطبيق ليكون:
- **عصرياً وأنيقاً** - مستوحى من بساطة Notion
- **محفزاً** - مستوحى من نظام Duolingo التحفيزي
- **هادئاً** - مستوحى من هدوء Headspace
- **متجاوباً** - يعمل على جميع أحجام الشاشات
- **داعماً للعربية** - RTL كامل مع خط Cairo

## 🔐 الأمان

- تشفير كلمات المرور باستخدام bcrypt
- جلسات آمنة مع JWT
- حماية من هجمات CSRF
- تحقق من صحة المدخلات باستخدام Zod
- سياسات أمان HTTP Headers

## 📊 الأداء

- تحميل سريع مع Next.js SSR/SSG
- تحسين الصور تلقائياً
- تقسيم الكود (Code Splitting)
- تخزين مؤقت ذكي

## 🤝 المساهمة

المساهمات مرحب بها! يرجى اتباع الخطوات التالية:

1. Fork المشروع
2. إنشاء فرع للميزة (`git checkout -b feature/AmazingFeature`)
3. Commit التغييرات (`git commit -m 'Add some AmazingFeature'`)
4. Push للفرع (`git push origin feature/AmazingFeature`)
5. فتح Pull Request

## 📝 الرخصة

هذا المشروع مرخص تحت رخصة MIT - انظر ملف LICENSE للتفاصيل.

## 📞 الدعم

للأسئلة والمشاكل:
- افتح Issue في GitHub
- تواصل عبر البريد الإلكتروني: support@tawazun.com

## 🙏 شكر وتقدير

- Next.js Team
- Vercel Team
- Prisma Team
- shadcn/ui
- مجتمع المطورين العرب

---

**صنع بحب ❤️ للطلاب العرب**
