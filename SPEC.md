# Jeser - Micro-Internships Platform
## مواصفات المشروع التقنية

---

## 1. Concept & Vision

**Jeser** (جسر) هي منصة مايرو-إنترنشيب تربط طلاب الجامعات الطموحين بالشركات الناشئة. المنصة تجمع بين البساطة في الاستخدام والقوة في الأداء، مع تصميم عصري يعكس روح العمل الحر والابتكار.

**الشعار:** *"Jeser isn't just a platform; it's a career catalyst. We are building the future of work, one micro-task at a time."*

---

## 2. Design Language

### Aesthetic Direction
تصميم عصري نظيف مستوحى من Notion و Linear، مع لمسات شرق أوسطية تعكس الهوية العربية.

### Color Palette
```css
--primary:       #6366F1   /* Indigo - الأزرق الأساسي */
--primary-dark:  #4F46E5   /* Indigo Dark */
--secondary:     #10B981   /* Emerald - الأخضر */
--accent:        #F59E0B   /* Amber - البرتقالي */
--background:    #0F172A   /* Slate 900 - الخلفية الداكنة */
--surface:       #1E293B   /* Slate 800 - السطح */
--surface-light:#334155   /* Slate 700 */
--text-primary:  #F8FAFC   /* Slate 50 */
--text-secondary:#94A3B8  /* Slate 400 */
--error:         #EF4444   /* Red */
--success:       #22C55E   /* Green */
```

### Typography
- **العناوين:** Inter (700) - `font-family: 'Inter', sans-serif;`
- **النصوص:** Inter (400, 500) - للنص الإنجليزي
- **العربية:** IBM Plex Sans Arabic
- **الأرقام:** JetBrains Mono

### Spatial System
- Base unit: 4px
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96
- Border radius: 8px (small), 12px (medium), 16px (large), 9999px (pill)

### Motion Philosophy
- Transitions: 200ms ease-out (micro), 300ms ease-out (standard), 500ms ease-out (emphasis)
- Hover effects: scale(1.02), translateY(-2px)
- Loading states: skeleton shimmer animation
- Page transitions: fade + slide (20px)

---

## 3. Layout & Structure

### Page Architecture

#### Landing Page
1. **Hero Section** - عنوان رئيسي، وصف، CTA (تسجيل/استكشف)
2. **Stats Counter** - أرقام متحركة (طلاب، شركات، مهام مكتملة)
3. **Features Grid** - 6 ميزات رئيسية مع أيقونات
4. **How It Works** - 4 خطوات بخطوات مرقمة
5. **Matching Preview** - عرض خوارزمية المطابقة
6. **Testimonials** - شهادات المستخدمين
7. **CTA Section** - دعوة للتسجيل
8. **Footer** - روابط، تواصل، حقوق

#### Dashboards
- **Sidebar Navigation** (قابل للطي)
- **Header** (إشعارات، ملف شخصي، تبديل اللغة)
- **Main Content Area** (بطاقات، جداول)

---

## 4. Features & Interactions

### 4.1 نظام المصادقة
- تسجيل مع اختيار الدور (طالب / شركة)
- تسجيل دخول بـ Email + Password
- التحقق من قوة كلمة المرور
- رسائل خطأ واضحة
- حفظ الحالة (localStorage)

### 4.2 خوارزمية المطابقة الذكية
```
المدخلات:
- studentSkills: Array<String>  // مهارات الطالب
- requiredSkills: Array<String> // المهارات المطلوبة للمهمة
- minimumMatch: Number (70%)    // الحد الأدنى للتطابق

المنطق:
1. تحويل كل المهارات لـ lowercase
2. حساب عدد المهارات المتطابقة
3. حساب نسبة التطابق = (matched / required) * 100
4. إذا النسبة >= 70، الطالب مؤهل للمهمة

المخرجات:
- matchPercentage: Number
- matchedSkills: Array<String>
- unmatchedSkills: Array<String>
- isEligible: Boolean
```

### 4.3 Student Dashboard
- عرض المهام المتاحة (مرشحة حسب المطابقة)
- طلباتي (قيد التقدم، مكتملة، مرفوضة)
- شهاداتي الرقمية
- ملفي الشخصي
- إشعارات

### 4.4 Business Dashboard
- نشر مهمة جديدة
- مراجعة المتقدمين
- إدارة المهام النشطة
- التقييمات

### 4.5 Task Marketplace
- بحث وتصفية (المهارات، المدة، الأجر)
- عرض نسبة المطابقة لكل مهمة
- تفاصيل المهمة الكاملة

### 4.6 Work-Space
- تسليم الملفات (drag & drop)
- التواصل الداخلي
- حالة التسليم

---

## 5. Component Inventory

### Buttons
- **Primary:** خلفية indigo، نص أبيض، hover: scale + shadow
- **Secondary:** حدود indigo، خلفية شفافة
- **Ghost:** بدون حدود، hover: خلفية surface
- **States:** loading (spinner), disabled (opacity 50%)

### Cards
- خلفية surface، حدود subtle، border-radius 12px
- Hover: border-color primary، translateY(-2px)
- Shadow: 0 4px 6px -1px rgba(0,0,0,0.3)

### Form Inputs
- خلفية surface-light
- حدود: 1px solid surface-light
- Focus: حدود primary، ring effect
- Error: حدود red، رسالة تحت الحقل

### Badges/Tags
- Pill shape، ألوان حسب نوع المهارة
- Hover: tooltip للمزيد من المعلومات

### Modals
- Overlay: rgba(0,0,0,0.8)
- Card: surface، max-width 500px
- Animation: fade + scale(0.95 → 1)

### Navigation
- Sidebar: ثابت، قابل للطي (icons فقط)
- Mobile: hamburger menu + slide-out

---

## 6. Technical Approach

### Tech Stack
- **Frontend:** HTML5, CSS3 (Tailwind-inspired), Vanilla JavaScript
- **Backend Simulation:** Firebase Firestore (client-side demo)
- **Auth:** Firebase Auth
- **Storage:** Firebase Storage (لملفات التسليم)
- **State:** localStorage + sessionStorage

### Data Models

#### User (Student)
```javascript
{
  id: "uuid",
  type: "student",
  name: "أحمد علي",
  email: "ahmed@uni.edu",
  passwordHash: "bcrypt_hash",
  university: "الجامعة الأردنية",
  major: "علوم الحاسوب",
  graduationYear: 2026,
  skills: ["JavaScript", "React", "UI/UX", "Figma"],
  bio: "طالب متحمس للتعلم...",
  avatar: "url",
  rating: 4.8,
  reviewCount: 12,
  completedTasks: 8,
  certificates: ["cert_id_1", "cert_id_2"],
  createdAt: "2026-04-07T10:00:00Z"
}
```

#### User (Business)
```javascript
{
  id: "uuid",
  type: "business",
  name: "تك ورك",
  email: "info@techwork.com",
  passwordHash: "bcrypt_hash",
  industry: "تكنولوجيا المعلومات",
  website: "https://techwork.com",
  description: "شركة ناشئة متخصصة...",
  logo: "url",
  rating: 4.5,
  reviewCount: 25,
  postedTasks: 15,
  createdAt: "2026-04-07T10:00:00Z"
}
```

#### Task
```javascript
{
  id: "uuid",
  businessId: "business_uuid",
  businessName: "تك وورك",
  title: "تصميم واجهة تطبيق موبايل",
  description: "نحتاج تصميم واجهة مستخدم...",
  requiredSkills: ["UI/UX", "Figma", "Prototyping"],
  duration: "2 weeks",
  budget: 150,
  currency: "USD",
  status: "open", // open, in_progress, completed, cancelled
  applicants: ["student_id_1", "student_id_2"],
  assignedTo: "student_id",
  deliverables: [],
  createdAt: "2026-04-07T10:00:00Z"
}
```

#### Application
```javascript
{
  id: "uuid",
  taskId: "task_uuid",
  studentId: "student_uuid",
  coverLetter: "أود التقدم لهذه المهمة...",
  matchPercentage: 85,
  status: "pending", // pending, accepted, rejected
  appliedAt: "2026-04-07T10:00:00Z"
}
```

#### Review
```javascript
{
  id: "uuid",
  taskId: "task_uuid",
  fromUserId: "reviewer_id",
  toUserId: "reviewed_id",
  rating: 5,
  comment: "تعامل ممتاز...",
  createdAt: "2026-04-07T10:00:00Z"
}
```

#### Certificate
```javascript
{
  id: "uuid",
  studentId: "student_uuid",
  taskId: "task_uuid",
  businessName: "تك وورك",
  taskTitle: "تصميم واجهة تطبيق",
  skills: ["UI/UX", "Figma"],
  issueDate: "2026-04-07",
  verificationCode: "JESER-2026-XXXXX"
}
```

---

## 7. File Structure
```
jeser/
├── index.html                    # Landing Page
├── login.html                    # تسجيل الدخول/التسجيل
├── student-dashboard.html        # لوحة الطالب
├── business-dashboard.html       # لوحة الشركة
├── marketplace.html              # Task Marketplace
├── profile.html                  # User Profile
├── workspace.html                # Work-Space
├── about.html                    # About Us
│
├── shared/
│   ├── config.js                 # Firebase config
│   ├── firebase.js               # Firebase operations
│   ├── auth-handler.js           # Authentication logic
│   ├── matching-algorithm.js     # Smart matching algorithm
│   ├── ui.js                     # UI utilities
│   └── utils.js                  # Helper functions
│
├── css/
│   ├── styles.css                # Main styles
│   ├── components.css            # Component styles
│   ├── dashboard.css             # Dashboard specific
│   └── landing.css               # Landing page specific
│
└── js/
    ├── landing.js                # Landing page logic
    ├── login.js                  # Login page logic
    ├── student-dashboard.js      # Student dashboard
    ├── business-dashboard.js     # Business dashboard
    ├── marketplace.js            # Marketplace logic
    ├── profile.js                # Profile logic
    ├── workspace.js              # Workspace logic
    └── i18n.js                   # Internationalization
```

---

## 8. API Reference

### Authentication
- `AuthHandler.register(email, password, userData)` → Promise<User>
- `AuthHandler.login(email, password)` → Promise<User>
- `AuthHandler.logout()` → Promise<void>
- `AuthHandler.getCurrentUser()` → User | null
- `AuthHandler.onAuthStateChange(callback)` → Unsubscribe

### Matching Algorithm
```javascript
/**
 * حساب نسبة التطابق بين مهارات الطالب والمهارات المطلوبة
 * @param {string[]} studentSkills - مهارات الطالب
 * @param {string[]} requiredSkills - المهارات المطلوبة للمهمة
 * @param {number} minimumMatch - الحد الأدنى للتطابق (افتراضي: 70)
 * @returns {Object} نتيجة المطابقة
 */
function calculateMatch(studentSkills, requiredSkills, minimumMatch = 70) {
  // 1. Normalize skills (lowercase, trim)
  // 2. Find matched skills
  // 3. Calculate percentage: (matched / required) * 100
  // 4. Return eligibility based on minimumMatch
}
```

### Tasks
- `Tasks.create(taskData)` → Promise<Task>
- `Tasks.getAll(filters)` → Promise<Task[]>
- `Tasks.getById(id)` → Promise<Task>
- `Tasks.update(id, data)` → Promise<Task>
- `Tasks.apply(taskId, application)` → Promise<Application>
- `Tasks.acceptApplication(taskId, studentId)` → Promise<Task>

### Reviews & Certificates
- `Reviews.create(reviewData)` → Promise<Review>
- `Certificates.generate(taskId, studentId)` → Promise<Certificate>

---

## 9. Bilingual Support (AR/EN)

### Language Toggle
- Button في الهيدر
- تخزين التفضيل في localStorage
- Direction: RTL للعربية، LTR للإنجليزية

### Translation Keys
```javascript
const translations = {
  ar: {
    nav: {
      home: "الرئيسية",
      marketplace: "المهام",
      dashboard: "لوحة التحكم",
      about: "من نحن"
    },
    hero: {
      title: "جسر بين طموحك وسوق العمل",
      subtitle: "وظائف قصيرة، فرص حقيقية، تجربة مميزة"
    }
    // ... more keys
  },
  en: {
    nav: {
      home: "Home",
      marketplace: "Marketplace",
      dashboard: "Dashboard",
      about: "About Us"
    }
    // ... more keys
  }
}
```
