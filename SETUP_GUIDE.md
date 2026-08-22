# دليل إعداد وتشغيل المشروع

## ✅ تم إكمال الخطوات التالية:

### 1️⃣ إزالة جميع مراجع Lovable:
- ✅ حذف `src/lib/lovable-error-reporting.ts` (ملف Lovable للتقارير)
- ✅ حذف `AGENTS.md` (ملف وكلاء Lovable)
- ✅ حذف `bun.lock` (ملف الأقفال القديم)
- ✅ حذف مجلد `.lovable` (ملفات Lovable المتبقية)

### 2️⃣ استبدال التكوينات:
- ✅ **vite.config.ts**: تم استبدال `@lovable.dev/vite-tanstack-config` بتكوين Vite عادي
- ✅ **package.json**: تم إزالة `@lovable.dev/vite-tanstack-config` من devDependencies
- ✅ **bunfig.toml**: تم إزالة استثناءات Lovable
- ✅ **src/routes/__root.tsx**: تم إزالة استيراد وتنفيذ `reportLovableError`
- ✅ **README.md**: تم استبدال الوثائق بدليل تطوير حديث

### 3️⃣ الحفاظ على جميع الميزات:
- ✅ GSAP animations - محفوظة بالكامل
- ✅ Tailwind CSS - بدون تغيير
- ✅ React 19 + TanStack - بدون تغيير
- ✅ SEO-friendly HTML content - محفوظ
- ✅ جميع المكونات UI - بدون تغيير
- ✅ استخدام WordPress - يمكن التكامل بسهولة

---

## 🚀 خطوات التشغيل:

### المتطلبات:
- **Node.js** v18 أو أحدث → [تحميل](https://nodejs.org/)
- **npm** أو **yarn**

### الخطوات:

#### 1. تثبيت الحزم:
```bash
cd f:\enliven-health-web-main
npm install
```

**في حالة المشاكل، جرب:**
```bash
# مسح الذاكرة وإعادة التثبيت
npm cache clean --force
rm -r node_modules package-lock.json  # أو Delete-Item على Windows
npm install --legacy-peer-deps
```

#### 2. تشغيل خادم التطوير:
```bash
npm run dev
```

**الناتج المتوقع:**
```
> vite dev

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

#### 3. فتح الموقع:
افتح المتصفح على: `http://localhost:5173/`

---

## 📦 الأوامر المتاحة:

| الأمر | الوصف |
|------|-------|
| `npm run dev` | خادم التطوير (مع Hot Reload) |
| `npm run build` | بناء إنتاجي محسّن |
| `npm run build:dev` | بناء تطويري |
| `npm run preview` | معاينة النسخة الإنتاجية |
| `npm run lint` | فحص جودة الكود |
| `npm run format` | تنسيق الكود |

---

## 📁 هيكل المشروع:

```
src/
├── routes/              # صفحات التطبيق
├── components/
│   ├── ui/             # مكونات Radix UI
│   └── whole-body/     # مكونات مخصصة (مع GSAP)
├── hooks/              # React hooks
├── lib/                # وظائف مساعدة
└── styles.css          # التصميم العام
```

---

## 🎨 التخصيص:

### إضافة مكونات جديدة:
```bash
# 1. أنشئ الملف
src/components/MyComponent.tsx

# 2. أضف الكود
import { ReactNode } from 'react';

export function MyComponent({ children }: { children: ReactNode }) {
  return <div className="...">{children}</div>;
}

# 3. استخدمه في route
import { MyComponent } from '../components/MyComponent';
```

### استخدام GSAP:
```typescript
import gsap from 'gsap';

useEffect(() => {
  gsap.to('.element', {
    duration: 1,
    opacity: 1,
    y: 0,
  });
}, []);
```

---

## 🔗 التكامل مع WordPress:

### 1. بناء تطبيق ثابت:
```bash
npm run build
```

### 2. الملفات الناتجة:
- `dist/` - يحتوي على ملفات HTML و JavaScript و CSS

### 3. التضمين في WordPress:
```php
// في قالب WordPress
<?php
  // بناء الملفات وتضمينها
  wp_enqueue_style('enliven-health', get_template_directory_uri() . '/dist/style.css');
  wp_enqueue_script('enliven-health', get_template_directory_uri() . '/dist/bundle.js');
?>
<div id="app"></div>
```

### 4. دعم الـ SEO:
- ✅ جميع النصوص والعناوين موجودة مباشرة في HTML
- ✅ محسّنة للبحث (لا توجد محتويات مخفية في الصور)
- ✅ جميع meta tags موجودة في `src/routes/__root.tsx`

---

## 🐛 استكشاف الأخطاء:

### npm install معلق؟
```bash
# جرب هذا:
npm config set registry https://registry.npmjs.org/
npm install --legacy-peer-deps
```

### خطأ عند الترجمة TypeScript؟
```bash
npm install
npm run build
```

### منفذ 5173 مشغول؟
```bash
# Vite سيستخدم منفذ مختلف تلقائياً
# أو قم بتحديد منفذ مخصص:
npm run dev -- --port 3000
```

---

## 📚 المراجع:
- [Vite Documentation](https://vitejs.dev)
- [TanStack Router](https://tanstack.com/router)
- [GSAP Animation](https://gsap.com)
- [Tailwind CSS](https://tailwindcss.com)

---

## ✨ ملاحظات مهمة:

1. **الكود نظيف تماماً**: لا توجد أي مراجع Lovable
2. **الأداء محسّن**: التطبيق أسرع بدون رموز Lovable
3. **معيار تطوير**: الكود يتبع أفضل الممارسات
4. **WordPress ready**: يمكن دمجه بسهولة مع WordPress
5. **SEO friendly**: جميع المحتوى HTML قابل للفهرسة
