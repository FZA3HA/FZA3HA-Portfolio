# FZA3HA Portfolio 2.0

الموقع الشخصي لـ **FZA3HA — Software Engineer**: هوية بصرية مستقلة **Night Field** (فحم داكن + نص عظمي + إشارة قرمزية محروقة واحدة، هندسة معمارية وتايبوغرافي تحريري)، مشاريع بدراسات حالة مستقلة، عربي + إنجليزي، وثيم داكن فقط.

- **Stack:** React 19 · TypeScript · Vite 8 · Motion · Lucide · React Icons (`fa6`) · Vitest
- **النشر:** GitHub Pages (Static، بدون Backend)
- **المحتوى:** ملفات TypeScript في `src/data/`

> هذا مشروع مستقل تمامًا عن الموقع القديم (`E:\مواقع\1212`). القديم لم يُعدّل.

---

## التشغيل محليًا

```powershell
# Node/npm في D:\Tools\node على الجهاز ده
$env:PATH = "D:\Tools\node;$env:PATH"
npm install
npm run dev        # http://localhost:5173
```

## الأوامر

| الأمر | الوظيفة |
| --- | --- |
| `npm run dev` | سيرفر التطوير |
| `npm run build` | Type-check + بناء الإنتاج في `dist/` |
| `npm run preview` | معاينة نسخة الإنتاج |
| `npm run typecheck` | فحص الأنواع فقط |
| `npm test` | اختبارات الوحدة (Vitest) |

> بعد `npm run build` محليًا انسخ `dist\index.html` إلى `dist\404.html` لتجربة مسارات SPA (الـworkflow بيعملها تلقائيًا في CI).

## الهوية البصرية

- **Night Field** — محطة إشارة في حقل ليلي: فحم داكن، نص عظمي، وإشارة قرمزية محروقة واحدة. المصدر الوحيد للألوان: `src/styles/tokens.css`.
  - خلفيات الفحم: `--void #070806` · `--ink #0b0c0a` · `--ink-2 #121411` · `--ink-3 #191c17` · `--ink-4 #23271f` · `--paper #050604`.
  - نصوص عظمية/طبشورية: `--chalk #ece8db` · `--chalk-soft #cfcabd` · `--muted #a09b8c` · `--dim #8a8577`.
  - **إشارة واحدة فقط:** `--beacon #ff5c33` (hover `#ff7a57` · deep `#a6361a` · نص فوقها `#140a06`) — ممنوع accent لكل مشروع/قسم أو أصفر ليموني/نيون أو بنفسجي/وردي AI-style أو gradients مبالغة.
  - `--danger #ff7a66` للحالات الوظيفية فقط.
  - الشيت المدخّن (`--sheet`) خاص بـCase ONE DENTAL LAB فقط، وكل الـCases في بيئات داكنة متدرجة.
- **الخطوط:** Syne (Latin display) · Reem Kufi (Arabic display) · IBM Plex Sans Arabic (body) · Space Mono (technical labels).
- **أيقونات البراند الرسمية:** `react-icons/fa6` عبر `src/components/SocialIcon.tsx` (GitHub · Instagram · LinkedIn · X · YouTube · Telegram · WhatsApp · Envelope + fallback `FaLink`). Lucide للأيقونات الوظيفية العامة فقط.
- اللوجو الرسمي `public/logo/emblem.webp` يُعرض كما هو (`object-fit: contain`).
- `favicon.svg`/`monogram.svg` بخلفية/حلقات الهوية الحالية وشكل المونوجرام الفضي محفوظ · `og.jpg` 1200×630 بالهوية الحالية · `theme-color #0b0c0a`.

## البنية

```
src/
  components/   Nav · Footer · Intro · Reveal · Background · ProjectCard · Pending · Seo · SocialIcon · ScrollManager
  data/         site.ts · projects.ts · telegram.ts · types.ts  ← المحتوى هنا
  hooks/        useLang.tsx
  layouts/      SiteLayout.tsx
  lib/          i18n.ts · assets.ts · routes.ts · projectStyle.ts
  pages/        Home · ProjectPage · NotFound
    cases/      SkyvCase · DentalCase · WeddingCase · ImsakiyahCase · GenericCase + parts
  sections/     Hero · About · Work · Expertise · Contact
  styles/       tokens · base · layout · sections · pages
docs/           المواصفات + دليل إضافة المشاريع
reports/        تقارير الاختبارات والقرارات والمعلومات الناقصة
.opencode/      Skills المشروع (fza3ha-portfolio + add-project)
```

## المشاريع

| # | المشروع | Slug | تصميم الـCase | الفريم المصغّر |
| --- | --- | --- | --- | --- |
| 01 | skyV | `skyv` | `.sky` — شيت إصدار/موديول | `app` |
| 02 | ONE DENTAL LABORATORY | `one-dental-lab` | `.dental` — شيت عيادة على سطح داكن مدخّن | `browser` |
| 03 | Wedding Invitation | `wedding-invitation` | `.wedding` — كارت دعوة بخط العرض | `phone` |
| 04 | FZA3HA Imsakiyah | `imsakiyah` | `.ims` — هلال داكن ونسختين Full + Lite | `dual` |

كل المشاريع بنفس الإشارة القرمزية الواحدة — التمييز بالتايبوغرافي/التكوين/الفريم. أي مشروع جديد بدون تصميم مخصص بيستخدم `GenericCase` (9 أقسام مرقّمة).

## إضافة مشروع جديد

**عبر OpenCode فقط** (مفيش AI Agent/CMS/Backend جوه الموقع):

- الدليل البشري: [`docs/ADD_PROJECT.md`](docs/ADD_PROJECT.md)
- Skill التشغيل: [`.opencode/skills/add-project/SKILL.md`](.opencode/skills/add-project/SKILL.md)

الاختصار: اكتب لـOpenCode «أضف مشروع جديد: <الرابط>» — يفحص الموقع أو ملف البرنامج، يعرض كل معلومة على حدة (مؤكد/غير مؤكد + الدليل)، تستنى موافقتك/رفضك/تعديلك لكل بند، وبعدين يضيفه في `src/data/projects.ts` وصفحة الدراسة والقائمة ويختبره.

### إضافة يدوية سريعة (للمطوّر)

عدّل `src/data/projects.ts` وأضف عنصر:

```ts
{
  slug: 'my-project',
  name: 'My Project',
  kind: { ar: 'موقع أعمال', en: 'Business Website' },
  category: 'web',            // 'app' | 'web' | 'ai'
  year: '2026',               // '' لو غير مؤكد
  status: 'live',             // 'live' | 'wip'
  summary: { ar: '…', en: '…' },
  image: '/projects/my-project.jpg',   // الصورة في public/projects
  tags: ['TypeScript'],
  links: [{ label: { ar: 'زيارة الموقع', en: 'Visit site' }, url: 'https://…', kind: 'live' }],
  caseStudy: {
    overview: [{ ar: '…', en: '…' }],
    goal: [], problem: [], solution: [], features: [],
    technologies: [], screenshots: [], challenges: [],
  },
}
```

- أي حقل فاضي بيظهر كبلوك **"بيانات لسه محتاجة"** بدل ما نخترع محتوى.
- اختياري: ضيف شكل الفريم في `src/lib/projectStyle.ts` (`projectFrame` — app/browser/phone/dual فقط، بدون ألوان) + ضيف روابط المشروع في `public/sitemap.xml`.
- لتخصيص تصميم Case: أنشئ `src/pages/cases/<Name>Case.tsx` وسجّله في `caseViews` داخل `src/pages/ProjectPage.tsx` وأضف CSS في `src/styles/pages.css` باستخدام توكنز الهوية فقط (ممنوع accent جديد).

## النشر على GitHub Pages

1. اعمل ريبو باسم `FZA3HA-Portfolio` (أو عدّل `base` في `vite.config.ts` لو الاسم مختلف).
2. Settings → Pages → Source = **GitHub Actions**.
3. Push على `main` → `.github/workflows/deploy.yml` يبني وينشر.
4. الموقع: `https://fza3ha.github.io/FZA3HA-Portfolio/`

> الـWorkflow بيحوّل `index.html` إلى `404.html` عشان مسارات الـSPA تفتح مباشرة.

## التواصل والتلجرام

- الإيميل: `fza3ha10@gmail.com` · التلجرام الرسمي: [`@FZA3HA_contact_bot`](https://t.me/FZA3HA_contact_bot)
- الفورم (اسم + إيميل اختياري + رسالة) يرسل لـTelegram Bot API:
  - **الوضع المباشر (الافتراضي):** بيانات بوت التواصل في `src/data/telegram.ts` تُضمَّن في الـbundle العام — مصرّح بها لبوت التواصل فقط، وممنوع طباعة التوكن أو نشره في تقارير/وثائق. لو غابت الإعدادات كلها يرجع الفورم إلى `mailto`.
  - **الوضع المفضّل أمنيًا (Worker):** انشر Worker صغير يحمل التوكن في السيرفر واستقبل `POST` JSON `{ name, email, message }` ثم أعِد `{ ok: true }`، وحط رابطه في `.env`:
    `VITE_TG_ENDPOINT=https://...` — وقتها الـWorker يُستخدم بدل الإرسال المباشر.
  - Overrides اختيارية: `VITE_TG_BOT_TOKEN` و`VITE_TG_CHAT_ID` (راجع `.env.example`).
- الرسالة تُرسل نصًا عاديًا بدون `parse_mode` + حقل honeypot مخفي + حدود 80/120/2000 حرف.

## Docs & Reports

- `docs/PROJECT_SPEC.md`
- `docs/BRAND_GUIDELINES.md`
- `docs/DESIGN_SYSTEM.md`
- `docs/CONTENT_PLAN.md`
- `docs/IMPLEMENTATION_PLAN.md`
- `docs/ADD_PROJECT.md`
- `reports/TEST_REPORT.md`
- `reports/DECISIONS_LOG.md`
- `reports/PENDING_INFORMATION.md`
