# WordPress Integration

نعم، يمكن دمج القسم في WordPress. الكود مناسب لذلك لأن النصوص موجودة في HTML
وليست داخل صورة أو فيديو، والحركة تعمل في المتصفح باستخدام GSAP.

## أسرع طريقة: iframe

شغّل نسخة الإنتاج على دومين أو subdomain، ثم ضع هذا العنصر في Gutenberg أو
Elementor عبر Custom HTML:

```html
<iframe
  src="https://example.com/whole-body-health/"
  title="Oral Health Is Whole Body Health"
  loading="lazy"
  style="display:block;width:100%;min-height:1500px;border:0;"
></iframe>
```

هذه الطريقة تحافظ على GSAP والصورة والخطوط والعناصر المتحركة بدون تعارض مع
القالب أو إضافات WordPress.

## تضمين مباشر داخل القالب

1. نفّذ `npm run build`.
2. ارفع محتويات `dist/client` إلى مجلد مثل
   `wp-content/themes/your-theme/enliven/`، مع الحفاظ على مجلد `assets`.
3. اجعل WordPress يستضيف صفحة التطبيق من نفس المسار أو استخدم iframe إذا كان
   الموقع يعتمد على صفحات WordPress المعتادة.

أسماء ملفات JavaScript وCSS تحتوي على hash وتتغير مع كل build، لذلك لا تكتب
أسماء مثل `script.js` أو `style.css` يدويًا. استخدم أسماء الملفات الموجودة
داخل `dist/client/assets` بعد كل build، أو اترك Vite/TanStack Start يستضيف
التطبيق واستخدم iframe.

## ملاحظات مهمة

- لا تحذف محتوى النصوص من HTML حتى تظل قابلة للفهرسة والقراءة بواسطة Google.
- يجب أن تسمح سياسة CSP بتحميل Google Fonts إذا كانت الخطوط الخارجية مفعّلة.
- الكود متجاوب للموبايل والديسكتوب، ويحترم `prefers-reduced-motion` لأسباب
  تتعلق بإمكانية الوصول؛ لذلك قد يوقف الحركة تلقائيًا لبعض المستخدمين.
