# 🚀 دليل النشر على GitHub + Cloudflare Pages

## 📋 الخطوات:

---

## 1️⃣ إنشاء GitHub Repository

### A. افتح GitHub
```
https://github.com/new
```

### B. إنشاء repo جديد:
- **Repository name:** niche-websites
- **Description:** شبكة مواقع النيش السعودية
- **Public** (مجاني)
- **Add README:** لا (عندنا واحد جاهز)
- **Create repository**

---

## 2️⃣ رفع الملفات

### افتح PowerShell في المجلد:
```
cd C:\Users\Nap\Downloads\niche-websites
```

### أوامر Git:
```bash
git init
git add .
git commit -m "Initial commit - 5 niche websites"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/niche-websites.git
git push -u origin main
```

---

## 3️⃣ Cloudflare Pages

### A. افتح Cloudflare:
```
https://dash.cloudflare.com/
```

### B. اذهب إلى:
```
Workers & Pages → Create → Pages → Connect to Git
```

### C. اختر GitHub:
- اختر repo: niche-websites
- Project name: niche-websites
- Production branch: main

### D. Build settings:
```
Framework preset: None
Build command: (اتركه فارغ)
Build output: /
```

### E. Save and Deploy

---

## 4️⃣ النتيجة

### بعد 2-3 دقائق:
```
https://niche-websites.pages.dev
```

### روابط المواقع:
```
https://niche-websites.pages.dev/qiyas/
https://niche-websites.pages.dev/wedding/
https://niche-websites.pages.dev/career/
https://niche-websites.pages.dev/recipes/
https://niche-websites.pages.dev/tech/
```

---

## 5️⃣ ربط دومين مخصص (اختياري)

### في Cloudflare:
1. Pages → niche-websites → Custom domains
2. Add domain: qiyas-platform.com
3. Update DNS

---

## ✅ ملفات جاهزة:

```
C:\Users\Nap\Downloads\niche-websites\
├── README.md
├── .gitignore
├── package.json
├── qiyas/          (منصة القدرات)
├── wedding/        (موسوعة الزفاف)
├── career/         (دليلك الوظيفي)
├── recipes/        (وصفات السعودية)
└── tech/           (مراجعات التقنية)
```

---

## 📊 بعد النشر:

| الموقع | الرابط |
|--------|--------|
| القدرات | site.pages.dev/qiyas/ |
| الزفاف | site.pages.dev/wedding/ |
| العمل | site.pages.dev/career/ |
| الطبخ | site.pages.dev/recipes/ |
| التقنية | site.pages.dev/tech/ |

---

**كل شي جاهز للنشر! 🎉**
