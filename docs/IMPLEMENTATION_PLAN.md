# FZA3HA Portfolio 2.0 — Implementation Plan

> الحالة: v2.0 منفّذ ومُختبر ومنشور (هوية **Instrument** + حقل إشارة تفاعلي + اختبار شامل). آخر تحديث: 2026-12-19.

## 1. المعمارية

SPA ثابت (Static) بدون Backend:

```
URL ──▶ React Router (basename = BASE_URL)
          │
          └── LangProvider (ar/en + dir من المسار)
                │
                └── SiteLayout ── Skip link / Background / Intro / Nav / Footer
                      └── main
                            ├── Home (/) + (/en)
                            │     Instrument · About · Work · Expertise · Contact
                            ├── ProjectPage (/projects/:slug) + (/en/projects/:slug)
                            │     ├── SkyvCase      (.sky)
                            │     ├── DentalCase    (.dental)
                            │     ├── WeddingCase   (.wedding)
                            │     ├── ImsakiyahCase (.ims)
                            │     └── GenericCase   (fallback لأي مشروع جديد)
                            └── * → NotFound
```

- كل النصوص في `src/data/` + قاموس `src/lib/i18n.ts`.
- محرك الإشارة `src/lib/signalEngine.ts` مستقل عن React، وتوقيعات المحطات في `src/lib/signal.ts`.
- الفورم يرسل لـWorker اختياري (`VITE_TG_ENDPOINT`) أو mailto — بدون أي سر في الواجهة.

## 2. Stack (المثبّت فعليًا في `package.json`)

| التقنية | الإصدار | الوظيفة |
| --- | --- | --- |
| React | ^19.3.1 | الواجهة |
| React DOM | ^19.3.1 | Render |
| React Router DOM | ^7.18.8 | Routing |
| Motion | ^15.0.3 | حركة الـReveal |
| Lucide React | ^1.94.0 | الأيقونات الوظيفية العامة |
| React Icons | ^5.7.0 | أيقونات البراند الرسمية (`fa6`) |
| Vite | ^8.4.4 | Build + Dev Server |
| TypeScript | ^7.1.2 | الأنواع |
| Vitest | ^5.1.2 | الاختبارات |

مفيش مكتبة 3D/WebGL: العمق عبر إسقاط منظوري رياضي على Canvas 2D + CSS transforms.

## 3. هيكل الملفات

```
FZA3HA-Portfolio/
├── docs/                     PROJECT_SPEC · BRAND_GUIDELINES · DESIGN_SYSTEM · CONTENT_PLAN · IMPLEMENTATION_PLAN · ADD_PROJECT
├── reports/                  TEST_REPORT · DECISIONS_LOG · PENDING_INFORMATION
├── infra/telegram-worker/    worker.js · wrangler.toml · README.md (توكن السيرفر فقط)
├── public/                   logo/ · monogram.svg · favicon.svg · og.jpg · projects/ · robots.txt · sitemap.xml
├── src/
│   ├── components/           Nav · Footer · Intro · Reveal · Background · ProjectCard · Pending · Seo · SocialIcon · Clock · SignalField · StationDial · StationReadout · Telemetry · ScrollManager
│   ├── data/                 site.ts · projects.ts · types.ts · projects.test.ts
│   ├── hooks/                useLang.tsx
│   ├── layouts/              SiteLayout.tsx
│   ├── lib/                  i18n.ts · assets.ts · routes.ts · projectStyle.ts · stations.ts · signal.ts · signalEngine.ts · motion.ts · i18n.test.ts
│   ├── pages/                Home.tsx · ProjectPage.tsx · NotFound.tsx
│   │   └── cases/            parts.tsx · SkyvCase · DentalCase · WeddingCase · ImsakiyahCase · GenericCase
│   ├── sections/             Instrument · About · Work · Expertise · Contact
│   ├── styles/               tokens · base · layout · sections · pages
│   ├── App.tsx               Router + Routes
│   └── main.tsx              Entry + CSS imports + motion override
├── .github/workflows/        deploy.yml
├── .opencode/skills/          fza3ha-portfolio/SKILL.md · add-project/SKILL.md
├── index.html · vite.config.ts · .env.example · package.json
```

## 4. القرارات التقنية

| القرار | السبب |
| --- | --- |
| `base: '/FZA3HA-Portfolio/'` في الإنتاج فقط | GitHub Pages يخدم المشروع تحت مسار اسم الريبو |
| `BrowserRouter basename = BASE_URL` | نفس منطق المسار في Vite والراوتر |
| `404.html` = نسخة `index.html` محليًا وفي الـworkflow | GitHub Pages مفيهاش SPA fallback |
| اللغة من الـURL مش من localStorage | روابط قابلة للمشاركة + SEO مستقل لكل لغة |
| قاموس i18n Type-safe خاص | المحتاج بسيط بدون مكتبة |
| الداتا TypeScript | تحقق أثناء البناء + autocomplete |
| `asset()` للحل مع الـbase | الصور تفتح تحت الـsub-path |
| بلوكات Pending للمحتوى الناقص | عدم اختراع المعلومات |
| **هوية Instrument:** توكنز أوبسيديان/طبشور/جمرة واحدة | الهوية المعتمدة من Prototype 0.1: جهاز إشارة داكن |
| Space Grotesk + Reem Kufi + IBM Plex Sans Arabic + IBM Plex Mono | عيّنات مرندرة فعلًا لعربي/إنجليزي قبل الاختيار |
| **محرك إشارة** Canvas 2D بإسقاط 3D حقيقي (`signalEngine.ts`) | عمق وتفاعل ومعنى بتكلفة أقل من WebGL، مع أداء موبايل ممتاز |
| توقيع بصري مجرد لكل مشروع (`signal.ts`) | تمييز المحطات بدون أي ادعاء عن مميزات المشروع |
| المقياس (Dial) هو تنقل المشاريع الوحيد | تطبيق المفهوم: بدون Navbar تقليدي أو كروت مشاريع |
| `projectStyle.ts` = `projectFrame` فقط | بدون accent لوني لكل مشروع |
| 4 تصاميم Case + `GenericCase` | كل مشروع بتجربته داخل نفس الهوية |
| **فورم التواصل عبر Worker فقط** (`VITE_TG_ENDPOINT`) + mailto fallback | ممنوع أي Secret في `VITE_` أو الـbundle؛ الـWorker في `infra/telegram-worker` |
| حذف `src/data/telegram.ts` بالكامل | التوكن كان مكشوفًا في الحزمة العامة |
| `?motion=reduce` + إعداد النظام | اختبار Reduced Motion فعليًا وقابلية فرض الوضع الهادئ |
| `react-icons/fa6` للبراند + Lucide للوظائف | شعارات رسمية بدل الرسم اليدوي |
| `og.jpg` 1200×630 و`favicon.svg`/`monogram.svg` بهوية Instrument | اتساق المشاركة والفافيكون |
| إضافة المشاريع عبر OpenCode فقط (Skill + Docs) | مفيش Backend/CMS/AI Agent |
| المشروع في `D:\Projects\FZA3HA-Portfolio` | استقلال عن القديم + قاعدة عدم الكتابة على `C:` |

## 5. الاختبار

| النوع | الأداة | الملف / الطريقة |
| --- | --- | --- |
| Unit: البيانات | Vitest | `src/data/projects.test.ts` |
| Unit: i18n | Vitest | `src/lib/i18n.test.ts` |
| Types | `tsc --noEmit` | `npm run typecheck` |
| Build | `vite build` | `npm run build` |
| Browser QA | Browser MCP + iframe harness مؤقت (320–1440) | النتائج في `reports/TEST_REPORT.md` |
| Lighthouse | أدوات المتصفح Lighthouse | كل الصفحات |
| Reduced Motion | `?motion=reduce` + إعداد النظام | فحص ثبات الكانفاس وتوقّف الحركة |

## 6. النشر

`.github/workflows/deploy.yml` (GitHub Actions → GitHub Pages):

1. `npm ci` → 2. `npm test` → 3. `npm run build` → 4. `cp dist/index.html dist/404.html` → 5. upload/deploy.

الموقع: **https://fza3ha.github.io/FZA3HA-Portfolio/** · الريبو: `https://github.com/FZA3HA/FZA3HA-Portfolio`.

## 7. المراحل

| # | المرحلة | الحالة |
| --- | --- | --- |
| 1 | Setup & Docs | ✅ |
| 2 | Design System (Instrument) | ✅ |
| 3 | Core Layout (Status rail/Footer/Intro/Background) | ✅ |
| 4 | Instrument console (Signal field + Readout + Telemetry + Dial) | ✅ |
| 5 | Sections (About/Work/Expertise/Contact) | ✅ |
| 6 | Case Studies (4 تصاميم + GenericCase) | ✅ |
| 7 | Motion & Interaction | ✅ |
| 8 | Responsive & Accessibility (320–1440, Lighthouse 100) | ✅ |
| 9 | Content Integration (المؤكد فقط) | ✅ |
| 10 | Add-project Skill & Docs | ✅ |
| 11 | Security: إزالة توكن التواصل + Worker + Motion override | ✅ |
| 12 | Deployment على GitHub Pages | ✅ |
| 13 | Final Review | ✅ `reports/TEST_REPORT.md` |

## 8. تطويرات لاحقة

- استبدال اللوجو بنسخة أعلى جودة (لو متاحة).
- بيانات Case Studies الحقيقية + لقطات إضافية.
- نشر Worker التلجرام وتدوير التوكن القديم (راجع `PENDING_INFORMATION.md`).
- مستويات المهارات (لو اعتمدها المستخدم).
- دومين مخصص → تحديث OG/canonical/sitemap.
- إضافة مشاريع جديدة عبر OpenCode (`add-project`).
