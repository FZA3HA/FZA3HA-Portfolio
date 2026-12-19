# FZA3HA Portfolio 2.0 — Implementation Plan

> الحالة: v2.0 منفّذ ومُختبر محليًا (هوية Signal Index بإشارة نحاسية واحدة + اختبار شامل). آخر تحديث: 2026-12-19.

## 1. المعمارية

SPA ثابت (Static) بدون Backend:

```
URL ──▶ React Router (basename = BASE_URL)
          │
          └── LangProvider (ar/en + dir من المسار)
                │
                └── SiteLayout ── Skip link / Nav / Mobile menu / Intro / Background / Footer
                      └── Routes
                            ├── Home (/) + (/en)
                            │     Hero · About · Work · Expertise · Contact
                            ├── ProjectPage (/projects/:slug) + (/en/projects/:slug)
                            │     ├── SkyvCase      (.sky)
                            │     ├── DentalCase    (.dental)
                            │     ├── WeddingCase   (.wedding)
                            │     ├── ImsakiyahCase (.ims)
                            │     └── GenericCase   (fallback لأي مشروع جديد)
                            └── * → NotFound
```

- كل النصوص في طبقة بيانات واحدة (`src/data/`) + قاموس واجهة (`src/lib/i18n.ts`).
- مفيش طلبات شبكة لمحتوى الموقع → لا Loading states معقدة.
- الصور من `public/` عبر `asset()` (تحل مسار الـbase).
- الفورم يتصل بـTelegram Bot API (مباشرة أو عبر Worker اختياري) — بدون Backend خاص.

## 2. Stack (المثبّت فعليًا في `package.json`)

| التقنية | الإصدار | الوظيفة |
| --- | --- | --- |
| React | ^19.3.1 | الواجهة |
| React DOM | ^19.3.1 | Render |
| React Router DOM | ^7.18.8 | Routing |
| Motion | ^15.0.3 | حركة الـReveal |
| Lucide React | ^1.94.0 | الأيقونات الوظيفية العامة |
| React Icons | ^5.7.0 | أيقونات البراند الرسمية (`fa6` + `FaLink` fallback) |
| Vite | ^8.4.4 | Build + Dev Server |
| TypeScript | ^7.1.2 | الأنواع |
| Vitest | ^5.1.2 | الاختبارات |

## 3. هيكل الملفات

```
FZA3HA-Portfolio/
├── docs/                     PROJECT_SPEC · BRAND_GUIDELINES · DESIGN_SYSTEM · CONTENT_PLAN · IMPLEMENTATION_PLAN · ADD_PROJECT
├── reports/                  TEST_REPORT · DECISIONS_LOG · PENDING_INFORMATION
├── public/                   logo/emblem.webp · monogram.svg · favicon.svg · og.jpg · projects/ · robots.txt · sitemap.xml
├── src/
│   ├── components/           Nav · Footer · Intro · Reveal · Background · ProjectCard · Pending · Seo · SocialIcon · ScrollManager
│   ├── data/                 site.ts · projects.ts · telegram.ts · types.ts · projects.test.ts
│   ├── hooks/                useLang.tsx
│   ├── layouts/              SiteLayout.tsx
│   ├── lib/                  i18n.ts · i18n.test.ts · assets.ts · routes.ts · projectStyle.ts
│   ├── pages/                Home.tsx · ProjectPage.tsx · NotFound.tsx
│   │   └── cases/            parts.tsx · SkyvCase · DentalCase · WeddingCase · ImsakiyahCase · GenericCase
│   ├── sections/             Hero · About · Work · Expertise · Contact
│   ├── styles/               tokens · base · layout · sections · pages
│   ├── App.tsx               Router + Routes
│   └── main.tsx              Entry + CSS imports
├── .github/workflows/        deploy.yml
├── .opencode/skills/         fza3ha-portfolio/SKILL.md · add-project/SKILL.md
├── index.html
├── vite.config.ts
├── .env.example
└── package.json
```

## 4. القرارات التقنية

| القرار | السبب |
| --- | --- |
| `base: '/FZA3HA-Portfolio/'` في الإنتاج فقط | GitHub Pages يخدم المشروع تحت مسار اسم الريبو؛ التطوير يفضل على `/` |
| `BrowserRouter basename = BASE_URL` | نفس منطق المسار في Vite والراوتر |
| `404.html` = نسخة `index.html` (محليًا وفي الـworkflow) | GitHub Pages مفيهاش SPA fallback |
| اللغة من الـURL مش من localStorage | روابط قابلة للمشاركة + SEO مستقل لكل لغة |
| قاموس i18n خاص Type-safe بدل مكتبة | المحتاج بسيط، والمكتبات هتضيف وزن بدون فايدة |
| الداتا TypeScript مش JSON | تحقق أثناء البناء + autocomplete |
| `asset()` تحل مسارات public مع الـbase | عشان الصور تفتح تحت الـsub-path |
| بلوكات Pending للمحتوى الناقص | احترام قاعدة عدم اختراع المعلومات |
| هوية Signal Index: توكنز فحمي/عظمي/نحاسي واحد (`tokens.css`) | هوية مستقلة موحّدة: Warm Charcoal / Bone / Single Copper Signal |
| نظام خطوط مطابق للموقع القديم: Caveat (خط اليد للاتيني) + Alexandria (عربي Display) + IBM Plex Sans Arabic (نص) + Space Grotesk / JetBrains Mono (احتياطي تقني) | طلب المستخدم: نفس شكل الخط بتاع الموقع القديم؛ الخط المكسور للاتيني والعربي واضح للعربي |
| `projectStyle.ts` = `projectFrame` فقط (app/browser/phone/dual) | التمييز بين المشاريع بالتايبوغرافي والتكوين والفريم — بدون accent لوني لكل مشروع |
| 4 تصاميم Case مستقلة + `GenericCase` fallback — كلها بالنحاسي الواحد | كل مشروع بتجربة تناسب عالمه وتلتزم بنفس الهوية؛ أي مشروع جديد يشتغل فورًا |
| أيقونات البراند من `react-icons/fa6` عبر `SocialIcon` | شعارات رسمية بدل الرسم اليدوي؛ Lucide للوظائف العامة فقط |
| حذف الـCustom Cursor | المؤشر الأصلي فقط — أبسط وأأمن |
| حذف قسم الرحلة نهائيًا | قرار المستخدم — مفيش قسم بديل يحكيها |
| Intro في `sessionStorage` (2.3s) وبيتخطى مع Reduced Motion | مرة واحدة لكل جلسة + احترام تفضيل المستخدم |
| فورم التواصل: إرسال مباشر لـTelegram Bot API ببيانات `src/data/telegram.ts` + Worker اختياري `VITE_TG_ENDPOINT` + mailto fallback | يشتغل out-of-the-box على استضافة ثابتة؛ الـWorker أفضل أمنيًا (التوكن بره الـbundle) |
| نص Telegram plain بدون `parse_mode` + honeypot `company` + حدود 80/120/2000 | المحتوى المدخل يفضل خامل + تقليل السبام |
| `og.jpg` 1200×630 مولّدة بكارت HTML بالهوية النحاسية + `favicon.svg`/`monogram.svg` محدّثين | Social preview وفافيكون مطابقين للهوية |
| إضافة المشاريع عبر OpenCode فقط (Skill + Docs) | مفيش Backend/CMS/AI Agent؛ الموافقة بند بند قبل أي إضافة |
| المشروع في `D:\Projects\FZA3HA-Portfolio` | استقلال عن الموقع القديم والتزامًا بقاعدة عدم الكتابة على `C:` |

## 5. الاختبار

| النوع | الأداة | الملف / الطريقة |
| --- | --- | --- |
| Unit: بيانات المشاريع | Vitest | `src/data/projects.test.ts` |
| Unit: i18n | Vitest | `src/lib/i18n.test.ts` |
| Types | `tsc --noEmit` | `npm run typecheck` |
| Build | `vite build` | `npm run build` |
| Browser QA (Desktop/Mobile) | Browser MCP + iframe harness مؤقت لـ320–430 | النتائج في `reports/TEST_REPORT.md` |
| Lighthouse | أدوات المتصفح Lighthouse | الرئيسية AR/EN + Case — النتائج في `reports/TEST_REPORT.md` |

## 6. النشر

`.github/workflows/deploy.yml` (GitHub Actions → GitHub Pages):

1. `npm ci`
2. `npm test`
3. `npm run build`
4. `cp dist/index.html dist/404.html`
5. Upload artifact → Deploy على GitHub Pages.

**لم يتم أي push أو نشر أثناء التنفيذ** (مفيش ريموت/صلاحيات، والنشر قرار خارجي نهائي).

## 7. المراحل

| # | المرحلة | الحالة |
| --- | --- | --- |
| 1 | Setup & Docs | ✅ |
| 2 | Design System (Signal Index) | ✅ |
| 3 | Core Layout (Nav/Footer/Intro/Background) | ✅ |
| 4 | Main Sections (Hero/About/Work/Expertise/Contact) | ✅ |
| 5 | Case Studies (4 تصاميم + GenericCase) | ✅ |
| 6 | Motion & Interaction | ✅ |
| 7 | Responsive & Quality | ✅ |
| 8 | Content Integration (المؤكد فقط) | ✅ |
| 9 | Add-project Skill & Docs | ✅ |
| 10 | OG Image + Docs Cleanup | ✅ |
| 11 | توحيد الهوية: إشارة نحاسية واحدة + أيقونات براند رسمية + تنظيف الألوان القديمة | ✅ |
| 12 | Mobile QA 320–430 + أهداف اللمس 44×44 + Lighthouse 100 | ✅ |
| 13 | Deployment | ⏳ جاهز، غير منشور |
| 14 | Final Review | ✅ تقرير نهائي |

## 8. تطويرات لاحقة

- استبدال اللوجو بنسخة أعلى جودة (لو متاحة).
- بيانات Case Studies الحقيقية + لقطات شاشة إضافية.
- Worker لتليجرام (`VITE_TG_ENDPOINT`) + تدوير توكن بوت التواصل وإزالته من الـbundle.
- مستويات المهارات (لو المستخدم اعتمدها).
- روابط سوشيال إضافية مؤكدة.
- دومين مخصص → تحديث OG/canonical/sitemap.
- إضافة مشاريع جديدة عبر OpenCode باستخدام Skill `add-project`.
