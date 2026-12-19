# Decisions Log — FZA3HA Portfolio 2.0

> القرارات المقفولة والسبب وراها. الحالة النهائية للهوية: **Instrument**.

## قرارات المستخدم (مقفولة)

1. اللوجو الرسمي `public/logo/emblem.webp` — يُعرض كما هو بدون قص/تمطيط/إعادة رسم، وقابل للاستبدال بنسخة أعلى جودة.
2. Monogram مشتق للفافيكون والـplaceholder فقط؛ النافبار والفوتر والهيرو و404 يعرضون الشعار الرسمي.
3. المشاريع: skyV · ONE DENTAL LABORATORY · Wedding Invitation · FZA3HA Imsakiyah (Full + Lite كمشروع واحد).
4. Hybrid: Homepage + Case Study مستقلة لكل مشروع.
5. Intro ≤ 2.5s · Skippable · مرة/جلسة.
6. Dark mode فقط (Dark-first إلزامي ودائم).
7. العربية افتراضي + English Toggle + RTL/LTR.
8. لا Experiments/Lab.
9. Data files فقط بدون Admin Dashboard.
10. المشروع في `D:\Projects\FZA3HA-Portfolio` والقديم `E:\مواقع\1212` للقراءة فقط.
11. **SHADO مستبعد بالكامل**.
12. **ظهور Journey محذوف نهائيًا** ولا قسم بديل يحكيه.
13. **لا Custom Cursor** — المؤشر الأصلي.
14. **إضافة المشاريع عبر OpenCode فقط** — ممنوع AI Agent/Chatbot/CMS/Backend أو نظام تخزين ملفات.
15. **تليجرام:** الرابط الرسمي فقط `https://t.me/FZA3HA_contact_bot`.
16. **ممنوع أي كتابة على `C:`**.
17. الموافقات بند بند لأي مشروع جديد، وممنوع اختراع البيانات.
18. **الهوية البصرية النهائية: Instrument** (جهاز إشارة داكن) — اعتماد Prototype 0.1.
19. **إشارة واحدة فقط** لكل الموقع والـCase Studies، وممنوع accent لكل مشروع.
20. **أيقونات البراند الرسمية** إلزامية.
21. **الموبايل أولوية** (320–430) بأهداف لمس ≥44px.
22. **الأمان:** أي Token مكشوف يُلغى ويُستبدل، وممنوع أي Secret في `VITE_` أو كود الواجهة، وممنوع إرسال Token في المحادثة.

## قرارات تقنية (النهائية)

| القرار | السبب |
| --- | --- |
| `base: '/FZA3HA-Portfolio/'` في الإنتاج فقط | GitHub Pages تحت مسار الريبو؛ التطوير على `/` |
| `BrowserRouter basename = BASE_URL` | نفس منطق المسار |
| `404.html` = `index.html` | GitHub Pages بدون SPA fallback |
| اللغة من الـURL | مشاركة الروابط + SEO لكل لغة |
| i18n Type-safe محلي | بدون مكتبة زايدة |
| الداتا TypeScript | تحقق وقت البناء |
| `asset()` مع الـbase | مسارات الصور |
| بلوكات Pending | صدق المحتوى |
| **هوية Instrument:** أوبسيديان `#070a09` + طبشور `#e8e4d8` + جمرة `#ff5c33` | الهوية المعتمدة من الـPrototype: جهاز إشارة داكن بإشارة واحدة |
| **بيئات داكنة متدرجة لكل Case** | Dark-first مع تنوّع بصري بدون كسر الهوية |
| **الشيت المدخّن لـDental فقط** | تنويع داخل نفس الظلام؛ `--sheet-dim` 5.41:1 AA |
| **Space Grotesk + Reem Kufi + IBM Plex Sans Arabic + IBM Plex Mono** | عيّنات حقيقية قبل الاختيار وتوافق عربي/لاتيني |
| **محرك إشارة Canvas 2D بإسقاط 3D** (`signalEngine.ts`) | عمق حقيقي وأداء موبايل ممتاز بدون مكتبة 3D |
| **توقيع إشارة لكل محطة** (`signal.ts`) | تمييز المحطات بصريًا (مجرد، بلا ادعاءات) |
| **Dial = تنقل المشاريع الوحيد** | تطبيق مفهوم الجهاز بدون Navbar/كروت تقليدية |
| `projectStyle.ts` = `projectFrame` فقط | بدون ألوان لكل مشروع |
| 4 Case designs + `GenericCase` | تجربة خاصة لكل مشروع داخل نفس الهوية |
| **Telegram عبر Worker فقط** + mailto fallback | ممنوع Secret في الـbundle؛ Worker في `infra/telegram-worker` |
| حذف `src/data/telegram.ts` | إزالة التوكن المكشوف من الكود |
| `?motion=reduce` + إعداد النظام | اختبار Reduced Motion فعليًا |
| `react-icons/fa6` للبراند + Lucide للوظائف | شعارات رسمية |
| `og.jpg` 1200×630 + `favicon.svg`/`monogram.svg` بهوية Instrument | اتساق المشاركة |
| `add-project` Skill + Docs | إضافة المشاريع عبر OpenCode بموافقات بند بند |
| اختبار الموبايل عبر iframe harness مؤقت ثم حذفه | فحص 320–1440 فعلي بدون ملفات مؤقتة في التسليم |
| موقع مستقل في `D:\Projects\FZA3HA-Portfolio` | استقلال عن القديم + قاعدة التخزين |
