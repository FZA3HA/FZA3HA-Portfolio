# Test Report — FZA3HA Portfolio 2.0

> التاريخ: 2026-12-19 · البيئة: Windows · Node v26.14.0 · npm 11.21.3
> المشروع: `D:\Projects\FZA3HA-Portfolio` · المعاينة: `http://127.0.0.1:4173/FZA3HA-Portfolio/`
> الموقع المنشور: **https://fza3ha.github.io/FZA3HA-Portfolio/**
> الهوية الحالية: **Instrument** (جهاز إشارة داكن · إشارة جمرية واحدة).

## 1. ملخص سريع

| الفحص | النتيجة |
| --- | --- |
| `npm run typecheck` | ✅ exit 0 — بدون أخطاء |
| `npm test` | ✅ 2 ملفات / 10 اختبارات |
| `npm run build` | ✅ exit 0 — `dist/index.html` 2.70 kB (2,708 bytes) |
| `dist/404.html` = `dist/index.html` | ✅ متطابقان (SHA-256) |
| Lighthouse: الرئيسية AR · EN · skyV · Dental · Wedding · Imsakiyah · 404 | ✅ **Accessibility 100 · Best Practices 100 · SEO 100** |
| الموبايل 320/360/375/390/430 | ✅ overflow 0 · offenders 0 · أهداف لمس ناقصة 0 · نص < 9.5px 0 · صور مكسورة 0 |
| Reduced Motion (فعلي) | ✅ عبر `?motion=reduce` وإعداد النظام: الكانفاس ثابت، الحركات متوقفة، الـIntro يتخطى |
| فحص الأسرار في البناء | ✅ 0 توكن في `src/` و0 في `dist/` |
| Console errors | ✅ 0 |
| النشر | ✅ GitHub Pages |

## 2. Type checking · Unit tests · Build

```
$ npm run typecheck  →  tsc --noEmit                              (exit 0)
$ npm test           →  Test Files  2 passed (2)
                        Tests       10 passed (10)               (exit 0)
$ npm run build      →  tsc --noEmit && vite build                (exit 0, built in 594ms)
$ Copy-Item dist\index.html dist\404.html -Force                  (متطابقان)
```

| الملف | التغطية |
| --- | --- |
| `src/data/projects.test.ts` | تفرد الـslugs · الحقول ثنائية اللغة · روابط https · مسارات الصور · getProject/neighbours · السنة |
| `src/lib/i18n.test.ts` | pick بلغتين · النصوص غير فارغة · تغطية التصنيفات |

### مخرجات البناء النهائي

| المخرج | الحجم | gzip |
| --- | --- | --- |
| `dist/index.html` (و`404.html`) | 2.70 kB (2,708 bytes) | 0.96 kB |
| `dist/assets/index-Dq7Hvscp.css` | 63.74 kB (63,743 bytes) | 12.18 kB |
| `dist/assets/index-D4MSCvAZ.js` (main) | 444.30 kB (444,301 bytes) | 143.32 kB |
| `rolldown-runtime-Dl_DZoUm.js` | 590 bytes | 0.35 kB |
| `measure-Bb_VoXvK.js` | 2,833 bytes | 1.27 kB |
| `drag-measure-BXI2Qt5j.js` | 14,813 bytes | 5.23 kB |
| `layout-fetched-BZLqYKPD.js` | 36,827 bytes | 11.71 kB |

## 3. الهوية المنفّذة — Instrument

- المفهوم: جهاز إشارة داكن؛ الحقل (Canvas) جزء من التفاعل مش خلفية متحركة.
- الصفحة الرئيسية: `Instrument` = ماستهد `FZA3HA` بعرض الصفحة + حقل إشارة + تليمتري + مقياس ترددات (بدون Hero أو Navbar تقليدي أو كروت مشاريع).
- المحطات: 4 مشاريع + قناة تواصل؛ لكل محطة توقيع إشارة مجرد مختلف (`src/lib/signal.ts`).
- قراءة المحطة: بيانات مؤكدة فقط (نوع/سنة/حالة/وصف/وسوم) + زر دراسة الحالة، أو قنوات التواصل الحقيقية.
- التليمتري (FREQ/PHASE/AMP + البارات) مشتقة من نفس حالة محرك الإشارة.
- 4 Case Studies ببيئات داكنة متدرجة + `GenericCase` fallback.
- اللوجو الرسمي كما هو (`object-fit: contain`) في الجهاز والـNav والفوتر والـIntro و404.

### الألوان (المصدر `src/styles/tokens.css`)

| المجموعة | القيم |
| --- | --- |
| الأسطح | `--void #050706` · `--ink #070a09` · `--ink-2 #0c110f` · `--ink-3 #121915` · `--ink-4 #1b231e` · `--paper #050706` |
| النص | `--chalk #e8e4d8` · `--chalk-soft #c3c0b3` · `--muted #8f978e` · `--dim #838b82` |
| الإشارة (واحدة) | `--beacon #ff5c33` · hover `#ff7a57` · deep `#a6361a` · نص فوقها `#140a06` |
| دلالي | `--danger #ff7a66` |
| شيت Dental المدخّن | `--sheet #12150f` · `--sheet-2 #181c14` · `--sheet-3 #0d100a` · `--sheet-ink #e8e4d8` · `--sheet-text #c9c6b9` · `--sheet-muted #a3a798` · `--sheet-dim #8d9283` · `--sheet-beacon #ff6a44` |

- Dark-first فقط: كل الخلفيات داكنة، والشيت الفاتح القديم اتحوّل لسطح داكن مدخّن.
- إشارة واحدة: `projectStyle.ts` = `projectFrame` فقط.

### الخطوط

| الدور | الخط |
| --- | --- |
| Latin Display | **Space Grotesk** |
| Arabic Display | **Reem Kufi** (fallback داخل `--font-display`) |
| Body | **IBM Plex Sans Arabic** |
| Labels / Meta / Code | **IBM Plex Mono** |

- تمت المقارنة بعيّنات مرندرة فعلًا لعربي وإنجليزي قبل الاختيار (5 تركيبات مختلفة).

### محرك الإشارة

- `src/lib/signalEngine.ts`: شبكة على أسطوانة في 3D، إسقاط منظوري، تجميع الخطوط في 4 حزم عمق + مسار الجمرة، تلاشي فسفوري، تتبّع المؤشر، توقف عند `prefers-reduced-motion` أو تبويب مخفي، وتنظيف كامل للـRAF والـlisteners.
- `SignalField.tsx`: غلاف React رفيع (mount/destroy + setStation).
- `signal.ts`: التوقيعات (amp/freq/twist/speed/radius/ember) — بصرية مجردة، ليست ادعاءً عن المشروع.

## 4. الأمان

| الفحص | النتيجة |
| --- | --- |
| `src/data/telegram.ts` (التوكن المكشوف) | ✅ اتحذف بالكامل |
| `deliverDirect` / `api.telegram.org/bot<token>` في كود الواجهة | ✅ اتحذف |
| `VITE_TG_BOT_TOKEN` / `VITE_TG_CHAT_ID` | ✅ اتحذفوا من الكود و`.env.example` و`vite-env.d.ts`
| Worker سيرفر | ✅ `infra/telegram-worker/` (التوكن Secret عبر `wrangler secret put`) |
| فحص الأسرار في `src/` | ✅ 0 تطابق لتوكن/شات |
| فحص الأسرار في `dist/` | ✅ 0 تطابق (ولا حتى رابط API)
| التوكن في تاريخ Git | ⚠️ موجود من كوميتات سابقة — **لازم Revoke/تدوير من BotFather** (مفيش API لإبطاله)

- الفورم دلوقتي: Worker (`VITE_TG_ENDPOINT`) لو موجود، وإلا `mailto` — بدون أي سر في الواجهة.
- الرسالة عبر الـWorker: نص عادي بدون `parse_mode` + honeypot + حدود 80/120/2000.

## 5. QA في المتصفح

### 5.1 Desktop (viewport 1000×700 في الجلسة الحالية)

- الرئيسية AR/EN: شريط الحالة، الماستهد، التليمتري، المقياس، الفوتر — لقطات فعلية.
- اختيار محطة بضغطة حقيقية على زر المقياس `02 ONE DENTAL LABORATORY` → القراءة اتغيرت لبيانات المشروع، `LOCKED` في التليمتري، الزر `aria-pressed="true"`، ورابط دراسة الحالة `/FZA3HA-Portfolio/projects/one-dental-lab` صحيح.
- كل الـ4 Case Studies + 404: بالهوية الجديدة بدون كسر.
- Console errors = 0.

### 5.2 Mobile (iframe harness مؤقت بعرض 320/360/375/390/430 ثم حُذف)

| الصفحة @ العرض | overflow | offenders | أهداف < 44 | نص < 9.5px | صور مكسورة |
| --- | --- | --- | --- | --- | --- |
| `/` @320 / @375 / @430 | 0 | 0 | 0 | 0 | 0 |
| `/en` @320 / @430 | 0 | 0 | 0 | 0 | 0 |
| `/projects/skyv` @320 | 0 | 0 | 0 | 0 | 0 |
| `/projects/one-dental-lab` @375 | 0 | 0 | 0 | 0 | 0 |
| `/projects/wedding-invitation` @375 | 0 | 0 | 0 | 0 | 0 |
| `/projects/imsakiyah` @320 | 0 | 0 | 0 | 0 | 0 |
| `/projects/unknown` @320 | 0 | 0 | 0 | 0 | 0 |

- منيو الموبايل (375) اتفتح بضغطة: `aria-expanded="true"`، 4 روابط (333×77) بأرقام المحطات، بدون overflow، ويتقفل بـEsc.
- التليمتري والمقياس على الموبايل: بدون كسر، والمقياس أفقي قابل للتمرير.

### 5.3 Reduced Motion (فعلي)

- الرابط `?motion=reduce` بيضبط `html[data-motion='reduce']` (نفس قواعد إعداد النظام في CSS).
- computed animation/transition duration = `1e-05s` (0.01ms).
- الـIntro لا يظهر (`intro: false`، الجلسة مسجلة).
- بعد استقرار الصفحة: بصمات بكسلات الكانفاس متطابقة عبر 1.2 ثانية لكلا الكانفاسين (`changed: [false, false]`) → لا يوجد continuous animation.
- من غير الـoverride: الحقل بيتحرك ويتفاعل مع المؤشر.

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

> أداة Lighthouse المتاحة أعادت الفئات الثلاث فقط (Accessibility / Best Practices / SEO) ولم تُرجع درجة Performance.

## 7. الأداء

- بدون مكتبات 3D/WebGL: الحزمة الرئيسية 444.30 kB (gzip 143.32 kB) — تشمل React/Router/Motion/Lucide/React Icons.
- محرك الإشارة بيتوقف عند إخفاء التبويب، ويحدّ DPR عند 1.75، ويقلل عدد النقاط على الموبايل، ويجمع الخطوط في دفعات بدل آلاف الرسمات المنفصلة.
- الـTransition بين المحطات easing بسيط بدون إعادة إنشاء المحرك.
- `prefers-reduced-motion` بيتوقف فورًا بدون RAF.

## 8. النشر

- الريبو: `https://github.com/FZA3HA/FZA3HA-Portfolio` (public).
- GitHub Actions (`.github/workflows/deploy.yml`): `npm ci` → `npm test` → `npm run build` → `cp dist/index.html dist/404.html` → deploy-pages.
- الموقع: **https://fza3ha.github.io/FZA3HA-Portfolio/**
- ملاحظة: GitHub Pages يرجّع HTTP 404 للوثيقة على المسارات الداخلية مع محتوى التطبيق (SPA fallback عبر `404.html`) — سلوك المنصة المتوقع، والصفحة تفتح وتعمل.

## 9. حدود الاختبار (Known limitations)

- **الديدكتوب** اتراجع على 1000×700 في الجلسة الحالية + قياسات DOM بعروض 1024/1440؛ مش على شاشة 4K فعلية.
- **أجهزة موبايل حقيقية:** الاختبار عبر iframe بعروض 320–430 على نفس المتصفح.
- **Screen reader فعلي** (NVDA/VoiceOver): لم يُنفّذ؛ التقييم عبر Lighthouse + focus-visible + قياسات DOM.
- **Social preview** على WhatsApp/Telegram الفعلي: لم يُختبر (يحتاج دومين نهائي).
- **إرسال رسالة تليجرام حقيقية:** لم تُرسل رسالة اختبار في هذه الجولة.
- **تدوير التوكن القديم:** لازم صاحب البوت يعمله من BotFather؛ مفيش API.
- **Lighthouse Performance score:** غير متاح من الأداة.
- بيانات المحتوى الناقصة (Challenges وغيرها) لسه Pending حسب `PENDING_INFORMATION.md`.
- **دومين مخصص:** غير موجود حاليًا.
