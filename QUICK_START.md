# 🚀 ابدأ الآن - دليل سريع

## ⚡ 3 خطوات فقط:

### الخطوة 1: تنظيف (هام جداً)
نسخ والصق الأمر التالي في PowerShell/Terminal:

```powershell
cd f:\enliven-health-web-main
rmdir /s /q node_modules 2>nul
del package-lock.json 2>nul
npm cache clean --force --verbose
```

**أو على Mac/Linux:**
```bash
cd ~/enliven-health-web-main
rm -rf node_modules package-lock.json
npm cache clean --force
```

### الخطوة 2: التثبيت
```bash
npm install
```

**انتظر حتى ينتهي (قد يستغرق 2-5 دقائق)** ✋

### الخطوة 3: التشغيل
```bash
npm run dev
```

**سترى هذا:**
```
➜  Local:   http://localhost:5173/
➜  press h to show help
```

### الخطوة 4: افتح المتصفح
```
http://localhost:5173/
```

---

## 📦 الأوامر الأخرى:

```bash
npm run build      # بناء إنتاجي
npm run preview    # معاينة الإنتاج
npm run lint       # فحص الأخطاء
npm run format     # تنسيق الكود
```

---

## ❓ مشاكل شائعة:

| المشكلة | الحل |
|--------|------|
| `npm: command not found` | ثبّت Node.js من https://nodejs.org/ |
| معلق عند التثبيت | ألغِ العملية (Ctrl+C) وأعد المحاولة |
| منفذ مشغول | سيستخدم منفذ آخر تلقائياً |
| خطأ في npm cache | جرّب `npm cache clean --force` |

---

## ✅ تم إزالة Lovable بنجاح!

- ❌ لا Lovable
- ✅ كود نظيف
- ✅ أداء عالي
- ✅ جاهز للإنتاج

**اسأل إذا احتجت مساعدة!** 💬
