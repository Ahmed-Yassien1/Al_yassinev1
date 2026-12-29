# آل ياسين — الموسوعة الإسلامية

موقع وتطبيق إسلامي يضم القرآن الكريم، القراء، الأذكار، مواقيت الصلاة، الزكاة، وحفظ القرآن.

## التقنيات

- React + TanStack Start / Router
- Vite + Nitro
- نشر Full-stack على Vercel

## التشغيل المحلي

يتطلب Node.js 22 أو أحدث.

```bash
npm install
cp .env.example .env.local
npm run dev
```

## فحص المشروع

```bash
npm run lint
npm run typecheck
npm run build
```

## النشر على GitHub وVercel

1. أنشئ Repository جديداً على GitHub باسم `al-yaseen` واجعله Public أو Private حسب رغبتك.
2. فك ضغط ملفات المشروع ثم ارفع محتويات مجلد المشروع إلى جذر المستودع (يجب أن يكون `package.json` في الجذر).
3. في Vercel اختر **Add New → Project** ثم اربط GitHub واستورد مستودع `al-yaseen`.
4. تأكد من أن Framework Preset هو **TanStack Start**، واترك Root Directory على `./`.
5. اترك إعدادات Build وOutput على القيم التي يكتشفها Vercel تلقائياً.
6. أضف متغير البيئة `OPENAI_API_KEY` إذا أردت تشغيل المساعد الذكي. لا تضعه في GitHub أو في متغير يبدأ بـ `VITE_`.
7. اضغط Deploy. كل Push لاحق إلى الفرع الرئيسي سينشر تحديثاً تلقائياً.

## متغيرات البيئة

- `OPENAI_API_KEY`: مفتاح سري على الخادم لتشغيل المساعد الذكي.
- `VITE_SITE_URL`: عنوان الموقع الكامل، مثال `https://al-yaseen.vercel.app`؛ اضبطه بعد معرفة رابط Vercel لتحسين canonical وsitemap.

أضف المتغيرات من Vercel → Project → Settings → Environment Variables، ثم أعد النشر بعد تعديلها.

## ملاحظات

- المشروع Full-stack ويحتوي على API routes؛ لذلك GitHub Pages وحده لا يكفي لتشغيله. يستخدم Vercel Functions عبر Nitro.
- لا ترفع ملفات `.env` أو مفاتيح API إلى GitHub.
