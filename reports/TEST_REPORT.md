# Test Report — FZA3HA Portfolio 2.0

> التاريخ: 2026-12-19 · البيئة: Windows · Node v26.14.0 · npm 11.21.3
> المشروع: `D:\Projects\FZA3HA-Portfolio` · المعاينة المحلية: `http://127.0.0.1:4173/FZA3HA-Portfolio/`
> الموقع المنشور: **https://fza3ha.github.io/FZA3HA-Portfolio/**
> الهوية الحالية: **Night Field** (Dark-first · إشارة قرمزية واحدة).

## 1. ملخص سريع

| الفحص | النتيجة |
| --- | --- |
| `npm run typecheck` | ✅ exit 0 — بدون أخطاء |
| `npm test` | ✅ 2 ملفات / 10 اختبارات |
| `npm run build` | ✅ exit 0 — `dist/index.html` 2.70 kB (2,701 bytes) |
| `dist/404.html` = `dist/index.html` | ✅ متطابقان |
| Lighthouse: الرئيسية AR · EN · skyV · Dental · Wedding · Imsakiyah · 404 | ✅ **Accessibility 100 · Best Practices 100 · SEO 100** (بدون failures) |
| الموبايل 320/360/375/390/430 | ✅ overflow = 0 · offenders = 0 · أهداف لمس < 44 = 0 · نص < 9.5px = 0 · صور مكسورة = 0 |
| ألوان الهوية القديمة في الـDOM الحي | ✅ 0 إصابة في 1,068 عنصرًا (3 صفحات) |
| Console errors | ✅ 0 على الصفحات المفحوصة |
| OG / Favicon / Theme | ✅ OG 1200×630 (72,819 bytes) · theme-color `#0b0c0a` |
| النشر | ✅ GitHub Pages — run #3 ناجح |

## 2. Type checking · Unit tests · Build

```
$ npm run typecheck  →  tsc --noEmit                              (exit 0)
$ npm test           →  Test Files  2 passed (2)
                        Tests       10 passed (10)               (exit 0)
$ npm run build      →  tsc --noEmit && vite build                (exit 0, built in 653ms)
$ Copy-Item dist\index.html dist\404.html -Force                  (متطابقان SHA-256)
```

| الملف | التغطية |
| --- | --- |
| `src/data/projects.test.ts` | تفرد الـslugs · اكتمال الحقول ثنائية اللغة · روابط https · مسارات الصور · getProject/neighbours · صحة السنة |
| `src/lib/i18n.test.ts` | pick بلغتين · نصوص الواجهة غير فارغة · تغطية تصنيفات المشاريع |

### مخرجات البناء النهائي

| المخرج | الحجم | gzip |
| --- | --- | --- |
| `dist/index.html` (و`404.html`) | 2.70 kB (2,701 bytes) | 0.98 kB |
| `dist/assets/index-XPQgfxDH.css` | 62.49 kB (62,493 bytes) | 11.85 kB |
| `dist/assets/index-D6PhxKQs.js` (main) | 434.81 kB (434,810 bytes) | 140.34 kB |
| `rolldown-runtime-Dl_DZoUm.js` | 590 bytes | 0.35 kB |
| `measure-DS9NFE0_.js` | 2,833 bytes | 1.27 kB |
| `drag-measure-Co0lTU3F.js` | 14,813 bytes | 5.23 kB |
| `layout-fetched-BEV1tTNI.js` | 36,827 bytes | 11.71 kB |

> الـmain JS يشمل React + Router + Motion + Lucide المستخدمة + React Icons (`fa6`). مفيش أي مكتبة 3D/WebGL — العمق عبر Canvas 2D + CSS transforms.

## 3. الهوية الجديدة — ما تم تنفيذه

### 3.1 Night Field

- فكرة: محطة إشارة في حقل ليلي؛ فحم داكن، نص عظمي، وإشارة قرمزية محروقة واحدة.
- عناصر التكوين: ماستهد `FZA3HA.` بعرض الصفحة، شبكة خطوط معمارية (4 أعمدة موبايل / 12 ديسكتوب)، بلاتة شعار دائرية بإطارين وخط تقاطع، شريط Ticker مونو، وفوتر بكلمة `FZA3HA` outline.
- حالات المشاريع: صفوف كبيرة (plates) برقم outline ضخم، مع tilt خفيف للفريم عند الـhover على الديسكتوب.

### 3.2 الألوان (المصدر: `src/styles/tokens.css`)

| المجموعة | القيم |
| --- | --- |
| الأسطح | `--void #070806` · `--ink #0b0c0a` · `--ink-2 #121411` · `--ink-3 #191c17` · `--ink-4 #23271f` · `--paper #050604` |
| النص | `--chalk #ece8db` · `--chalk-soft #cfcabd` · `--muted #a09b8c` · `--dim #8a8577` |
| الإشارة (واحدة) | `--beacon #ff5c33` · hover `#ff7a57` · deep `#a6361a` · نص فوقها `#140a06` |
| دلالي | `--danger #ff7a66` |
| شيت Dental المدخّن | `--sheet #16170f` · `--sheet-2 #1d1e15` · `--sheet-3 #101108` · `--sheet-ink #ece8db` · `--sheet-text #cfcabd` · `--sheet-muted #a8a394` · `--sheet-dim #918c7e` · `--sheet-beacon #ff6a44` |

- **Dark-first:** مفيش أي خلفية فاتحة كاتجاه أساسي؛ شيت Dental بقى سطحًا داكنًا مدخّنًا أيضًا.
- **بيئات داكنة متدرجة لكل Case** (نفس الهوية، درجات مختلفة): skyV أزرق ليلي `#0f1418` · Dental زيتوني مدخّن `#16170f` · Wedding عنابي `#171112` · Imsakiyah أخضر داكن `#0f1613`.
- **إشارة واحدة فقط:** لا accent لكل مشروع؛ `src/lib/projectStyle.ts` فيه `projectFrame` فقط.
- أدنى تباين نصي على الشيت المدخّن: `--sheet-dim` على `--sheet-2` = **5.01:1** · `--sheet-beacon` = **5.92:1**.

### 3.3 الخطوط (تمت مقارنة عيّنات مرندرة فعلًا لعربي وإنجليزي قبل الاختيار)

| الدور | الخط |
| --- | --- |
| Latin Display | **Syne** (400–800) |
| Arabic Display | **Reem Kufi** (400–700) — عبر fallback في `--font-display` |
| Body AR/Latin | **IBM Plex Sans Arabic** (300–700) |
| Labels / Index / Meta / Code | **Space Mono** (400/700/italic) |

- تمت مقارنة 5 تركيبات مرندرة (Syne/Reem Kufi · Unbounded/Alexandria · Archivo Black/Noto Kufi · Instrument Serif/Rakkas · Fraunces/Amiri) واختيرت الأولى لتناسب الهوية المعمارية الكوفية.
- خطوط الهوية السابقة (Bricolage Grotesque · Kufam · IBM Plex Mono · Amiri · Caveat · Alexandria · JetBrains Mono) اتشالت من `index.html` والكود والوثائق.

### 3.4 الأيقونات

- أيقونات البراند الرسمية من `react-icons/fa6` عبر `src/components/SocialIcon.tsx` (GitHub · Instagram · LinkedIn · X · YouTube · Telegram · WhatsApp · Envelope + fallback `FaLink`).
- كارت قناة تليجرام في Contact بأيقونة `FaTelegram` الرسمية + `ArrowUpRight`.
- Lucide للوظائف العامة فقط (أسهم، نسخ، ساعة، إرسال…).

### 3.5 العمق والحركة (بدون مكتبات ثقيلة)

- `Background.tsx`: حقل غبار إجرائي على **Canvas 2D** (حد أقصى 150 جزيئة، DPR ≤ 1.5) بعمق وبارالاكس مع الـscroll والمؤشر، ويتوقف عند `prefers-reduced-motion` أو تبويب مخفي، وينظّف الـlisteners والـ`requestAnimationFrame` عند الإزالة.
- Intro ≤ 2.5s (2.3s + خروج 450ms) بمربع شعار دائري وحلقة متقطعة وخط إشارة وشريط تقدم وزر Skip، مرة/جلسة، ويتخطى مع Reduced Motion.
- Reveal خفيف بـMotion، حلقة الشعار تدور 40s، خط scroll نابض، ticker مونو 46s يتوقف عند hover.
- كل الحركات تحترم `prefers-reduced-motion` (لم تُختبر بتغيير إعداد النظام فعليًا).

## 4. متطلبات المحتوى والسلامة

| المتطلب | الحالة |
| --- | --- |
| اللوجو الرسمي `emblem.webp` كما هو (`object-fit: contain`) | ✅ مستخدم في Hero/Nav/Footer/Intro/404، بدون قص/تمطيط/إعادة رسم |
| المشاريع: skyV · ONE DENTAL LABORATORY · Wedding Invitation · FZA3HA Imsakiyah (Full + Lite مشروع واحد) | ✅ 4 مشاريع، Imsakiyah نسختان في Case واحد |
| SHADO | ✅ مستبعد كما في القرارات السابقة (لا بيانات ولا عرض) |
| بيانات ناقصة → Pending بدون اختراع | ✅ skyV 1 · Dental 5 · Wedding 1 · Imsakiyah 1 (Challenges وغيرها) — مسجلة في `PENDING_INFORMATION.md` |
| العربي افتراضي RTL + English `/en` LTR | ✅ مسارات متوازنة، نفس التصميم والاتجاهات مدعومة |
| قسم الرحلة | ✅ محذوف نهائيًا (`0` نتائج في `src/` لـJourney/رحلة) |
| بدون AI Agent / Chatbot / CMS / Backend / رفع ملفات | ✅ Static SPA فقط |
| إضافة المشاريع عبر OpenCode فقط | ✅ Skill `add-project` + `docs/ADD_PROJECT.md` محدّثين للهوية الجديدة |

## 5. QA في المتصفح

### 5.1 Desktop (viewport 1496×932)

- الصفحة الرئيسية AR: Hero + Ticker + About + Work + Expertise + Contact + Footer — لقطات فعلية، لا كسر ولا تراكب.
- الرئيسية EN: نفس التكوين LTR، Nav إنجليزي، الخطوط Syne/Reem Kufi محمّلة.
- الـ4 Case Studies AR + 404: كلها بالهوية الجديدة وبيئاتها الداكنة المتدرجة.
- `focus-visible` (Tab على الرئيسية): `.nav-link` عليه `outline: rgb(255, 92, 51) solid 2px` · `outline-offset: 3px` · `:focus-visible = true`.
- Console errors = 0.

### 5.2 Mobile (iframe harness مؤقت بعرض 320/360/375/390/430 ثم حُذف)

| الصفحة @ العرض | dir | overflow | offenders | أهداف < 44 | نص < 9.5px | صور مكسورة |
| --- | --- | --- | --- | --- | --- | --- |
| `/` @320 / @375 / @430 | rtl | 0 | 0 | 0 | 0 | 0 |
| `/en` @320 / @430 | ltr | 0 | 0 | 0 | 0 | 0 |
| `/projects/skyv` @320 | rtl | 0 | 0 | 0 | 0 | 0 |
| `/projects/one-dental-lab` @320 / @375 | rtl | 0 | 0 | 0 | 0 | 0 |
| `/projects/wedding-invitation` @375 | rtl | 0 | 0 | 0 | 0 | 0 |
| `/projects/imsakiyah` @320 / @375 | rtl | 0 | 0 | 0 | 0 | 0 |
| `/projects/unknown` @320 | rtl | 0 | 0 | 0 | 0 | 0 |

- عنوان الهيرو: عرض الحاوية بالكامل (1320px @1496) بدون خروج، وقياس فعلي `titleW = 1320`.
- عنوان Imsakiyah على 320: 27.52px داخل `28..302` (fits = true).
- عنوان Dental على 320/375/430: 23.68 / 27.75 / 31.82px وكلها داخل الشاشة (fits = true).
- منيو الموبايل (فتح فعلي): `aria-expanded="true"`، 4 روابط 325×79، بدون overflow.

### 5.3 حالات الفورم

- الحقول: اسم (required · max 80) · إيميل اختياري (max 120 · dir=ltr) · رسالة (required · max 2000) · زر إرسال 44+.
- الحالات `sending / sent / error` موجودة مع `aria-live`، و`mailto` fallback عند فشل الإرسال.
- الإرسال المباشر لـTelegram: تم التحقق (read-only) من أن البوت صالح: `getMe → ok (FZA3HA_contact_bot)` و`getChat → ok (private)`، بدون إرسال رسالة حقيقية وبدون طباعة التوكن.

## 6. Lighthouse

| الصفحة | Accessibility | Best Practices | SEO | Failures |
| --- | --- | --- | --- | --- |
| الرئيسية AR | **100** | **100** | **100** | [] |
| الرئيسية EN | **100** | **100** | **100** | [] |
| skyV | **100** | **100** | **100** | [] |
| ONE DENTAL LABORATORY | **100** | **100** | **100** | [] |
| Wedding Invitation | **100** | **100** | **100** | [] |
| FZA3HA Imsakiyah | **100** | **100** | **100** | [] |
| 404 | **100** | **100** | **100** | [] |

مشاكل رُصدت أثناء الجولة واتصلحت:

1. `color-contrast` — `.dental-index__no` والـentry numbers والتاجات كانت بـ`--beacon-deep` على سطح داكن (2.71–4.28). الحل: `--sheet-beacon #ff6a44` وقناة `--sheet-beacon-rgb` للشيت.
2. `label-content-name-mismatch` — `aria-label` مخالف على رابط البراند → اتشال.
3. `color-contrast` على كلمة الفوتر الضخمة → بقت زخرفة CSS (`::before`) داخل حاوية `aria-hidden`.

> أداة Lighthouse المتاحة أعادت الفئات الثلاث دي فقط، ولم تُرجع درجة Performance.

## 7. الأداء

- Navigation timing (localhost، قبل جولة الهوية): TTFB ≈ 5ms · DOMContentLoaded ≈ 40ms · load ≈ 41ms.
- Trace لتحميل الصفحة: 3,521 حدث · Long Tasks: 2 بإجمالي ≈ 184.5ms (أول تحميل، معظمها GC/Parse).
- حقل الغبار: Canvas 2D بحد أقصى 150 جزيئة وDPR ≤ 1.5، ويتوقف عند إخفاء التبويب أو Reduced Motion؛ تم التأكد أنه مرسوم فعليًا (بكسلات غير صفرية) وبدون أخطاء Console.
- مفيش مكتبة 3D/WebGL — حزمة JS الرئيسية 434.81 kB (gzip 140.34 kB).

## 8. المسارات والنشر

- كل المسارات ترجع التطبيق (GitHub Pages SPA fallback عبر `404.html`): `/`, `/en`, `/projects/<slug>`, `/en/projects/<slug>`، والمسار غير المعروف يعرض 404 المخصصة.
- ملاحظة: GitHub Pages يرجّع HTTP 404 للوثيقة على المسارات الداخلية مع محتوى التطبيق (SPA fallback) — ده سلوك المنصة المتوقع، والصفحة تفتح وتعمل.
- الريبو: `https://github.com/FZA3HA/FZA3HA-Portfolio` (public) · GitHub Actions run #3 نجح (build + deploy).
- الموقع الحي: **https://fza3ha.github.io/FZA3HA-Portfolio/**
- تحقق لايف في المتصفح: العنوان `FZA3HA | مهندس برمجيات` · 4 مشاريع · الأقسام `top/about/work/expertise/contact` · الخطوط المحمّلة `Syne · Reem Kufi · IBM Plex Sans Arabic · Space Mono` · `--ink #0b0c0a` · `--beacon #ff5c33` · 0 صور مكسورة · 0 overflow · 0 Console errors.

## 9. حدود الاختبار (Known limitations)

- **WebGL/Three.js/shader/3D حقيقي:** لم يُستخدم عمدًا؛ العمق عبر Canvas 2D + CSS transforms (قرار موثّق لتقليل التكلفة على الموبايل). مفيش مشهد 3D فضائي كامل.
- **Custom cursor:** مش مضاف (المؤشر الأصلي) — قرار سابق للوصولية والأمان.
- **Reduced Motion:** الكود مغطّى، لكن لم يُختبر بتغيير إعداد النظام فعليًا.
- **Screen reader فعلي (NVDA/VoiceOver):** لم يُنفّذ؛ التقييم عبر Lighthouse + focus-visible + قياسات DOM.
- **أجهزة موبايل حقيقية:** الاختبار عبر iframe بعروض 320–430 على نفس المتصفح.
- **Hover/tilt:** مغطّى بمراجعة CSS والتوكنز، مش بلقطة تفاعل منفصلة.
- **Social preview** على WhatsApp/Telegram الفعلي لم يُختبر (يحتاج دومين منشور نهائي) — تم التحقق من الملف 1200×630 ووسوم OG.
- **إرسال رسالة تليجرام حقيقية من الفورم:** لم تُرسل رسالة اختبار فعلية (تم التحقق من صحة البوت/الشات read-only ومن منطق الكود). يمكن إرسال واحدة بطلب المستخدم.
- **توكن بوت التواصل ظاهر في الـbundle العام** (بوت التواصل فقط) — يجب تدويره ونقله لـWorker عبر `VITE_TG_ENDPOINT` (راجع `PENDING_INFORMATION.md`).
- **Lighthouse Performance score:** غير متاح من الأداة المستخدمة.
- **بيانات المحتوى الناقصة** (Challenges وغيرها) لسه Pending حسب `PENDING_INFORMATION.md`.
- **دومين مخصص:** غير موجود حاليًا.
