# FZA3HA Portfolio 2.0 — Content Plan

> القاعدة: **مفيش معلومة مخترعة.** المؤكد فقط يدخل الموقع، والناقص يظهر كـPending ويتسجل في `reports/PENDING_INFORMATION.md`.

## 1. مصادر المحتوى

| المصدر | الاستخدام |
| --- | --- |
| `E:\مواقع\1212\src\data-plain\site.json` (قراءة فقط) | الاسم، المسمى، التاجلاين، النبذة، الإيميل، المهارات، السوشيال، الحقائق |
| `...\programs.json` (قراءة فقط) | skyV |
| `...\sites.json` (قراءة فقط) | ONE DENTAL LAB · Wedding · Imsakiyah (Full/Lite) |
| `...\links.json` (قراءة فقط) | روابط السوشيال |
| `E:\مواقع\1212\public\*` (قراءة فقط) | اللوجو، الأيقونات، صور المشاريع |
| `E:\مواقع\1212\infra\telegram-worker\README.md` + صفحة t.me الحقيقية | رابط بوت التواصل المتحقق منه |
| قرارات المستخدم في المحادثة | هوية Signal Index، المشاريع المعروضة، استبعاد SHADO، القواعد الثابتة |

## 2. توزيع المحتوى على الأقسام

### Hero

- Brand: **FZA3HA**
- Role: **Software Engineer** (مهندس برمجيات)
- Tagline: مؤكد من `site.json`
- Availability: "متاح لمشاريع جديدة"
- Role tech: "أدوات · أتمتة · ويب"
- Focus chips: Python · Automation · Web · Bots · Data · CLI
- Ticker نحاسي: تجميع `focus` + المهارات (أول 14 عنصر فريد)
- بلاتة الشعار: `public/logo/emblem.webp` + كابشن "الشعار الرسمي".

### About (01)

- النبذة الحالية (3 فقرات) من `site.json`.
- Facts: اللغة الأساسية (Python) / التركيز (أدوات، أتمتة، ويب) / التوفر (مفتوح للتعاون).
- سوشيال: GitHub · Instagram فقط (زر Telegram محذوف من About؛ قناة تليجرام موجودة في Contact والفوتر).
- ⏳ ناقص: صياغة موسّعة للاهتمامات، طريقة التفكير، الفلسفة، الرؤية المستقبلية (تُكتب مع صاحب المشروع).

### Work (02) — 4 مشاريع

| # | Project | Slug | Kind | Year | الحالة | الفريم | المؤكد | الناقص |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | skyV | `skyv` | Windows Application | 2026 | live | `app` | overview/problem/goal/solution/features/tech/links من الداتا القديمة | Challenges · لقطات إضافية |
| 02 | ONE DENTAL LABORATORY | `one-dental-lab` | Business Website | 2026 | live | `browser` | الوصف + الرابط + صورتين (لقطة + شعار) | Goal / Problem / Solution / Features / Challenges · صور أكبر |
| 03 | Wedding Invitation | `wedding-invitation` | Interactive Website | 2027 | live | `phone` | overview/goal/problem/solution/features/tech/link | Challenges · صور إضافية |
| 04 | FZA3HA Imsakiyah | `imsakiyah` | Web Application | 2026 | live | `dual` | Full + Lite كنسختين، problem/goal/solution/overview/features/tech/links + صورتين | Challenges · صور أوضح |

- كل المشاريع بنفس الإشارة النحاسية الواحدة — التمييز بالتايبوغرافي/التكوين/الفريم فقط.
- **SHADO** مستبعد تمامًا بطلب صاحب المشروع ومش ضمن القائمة ولا البيانات.

### Expertise (03)

3 مجموعات بدون مستويات:

- **لغات:** Python · JavaScript · TypeScript · SQL · HTML · CSS
- **أدوات ومكتبات:** FastAPI · Django · Flask · Pandas · Selenium · Playwright · Pillow · Requests
- **بيئة العمل:** Git · GitHub Actions · Linux · Docker · VS Code · Figma

⏳ ناقص: مستويات الخبرة الحقيقية (لو المستخدم قرر يعرضها — حاليًا مش معروضة نهائيًا).

### Contact (04)

- Email: `fza3ha10@gmail.com` (مع زر نسخ)
- Telegram: `@FZA3HA_contact_bot` → `https://t.me/FZA3HA_contact_bot` (متحقق منه من README الـWorker القديم + صفحة t.me) — كارت قناة بأيقونة `FaTelegram` الرسمية.
- GitHub: `https://github.com/FZA3HA`
- Instagram: `https://www.instagram.com/fza_3_ha/`
- فورم: اسم (مطلوب، حد 80) + إيميل (اختياري، حد 120) + رسالة (مطلوبة، حد 2000) → يرسل لـTelegram Bot API مباشرة ببيانات بوت التواصل في `src/data/telegram.ts` (نص عادي)؛ لو غابت الإعدادات كلها يرجع `mailto`. عند إعداد Worker عبر `VITE_TG_ENDPOINT` يستخدمه بدل الإرسال المباشر.
- LinkedIn / X / YouTube / WhatsApp: بدون روابط مؤكدة → مش معروضة.

## 3. الحالة الاجتماعية المعروضة

| Social | URL | معروض؟ |
| --- | --- | --- |
| GitHub | github.com/FZA3HA | ✅ (About / Contact / Footer) |
| Instagram | instagram.com/fza_3_ha | ✅ (About / Contact / Footer) |
| Telegram | t.me/FZA3HA_contact_bot | ✅ ككارت قناة في Contact + رابط في Footer (ليس ضمن أزرار السوشيال) |
| LinkedIn / X / YouTube / WhatsApp | فاضي في الداتا | ❌ |

## 4. هوية 2.0

- الاسم والمسمى: FZA3HA / Software Engineer.
- الهوية البصرية: **Signal Index** بإشارة نحاسية واحدة (`docs/BRAND_GUIDELINES.md` · `docs/DESIGN_SYSTEM.md`).
- أيقونات البراند الرسمية من `react-icons/fa6` عبر `SocialIcon` + Lucide للوظائف العامة.
- كل نصوص الواجهة (Nav، Buttons، Labels، Case sections، Pending) في `src/lib/i18n.ts` بلغتين.
- كل مشروع له صفحة Case Study مستقلة بتصميم يناسب طبيعته (4 تصاميم) + `GenericCase` لأي مشروع جديد.

## 5. قواعد التحرير

1. العربي مصري بسيط، مهني.
2. الجمل قصيرة ومحددة.
3. أي رقم أو ادعاء لازم يكون مصدره مؤكد.
4. المشروع غير المكتمل يتكتب "قيد التطوير" صراحة.
5. الصور: صور حقيقية فقط، مع alt وصفي ثنائي اللغة.
6. أي معلومة غير مؤكدة تتسجل في `PENDING_INFORMATION.md` وتظهر Pending في الواجهة.

## 6. أولويات التجميع التالية

1. صور/لقطات شاشة إضافية بجودة أعلى لكل مشروع.
2. تفاصيل الـCase Studies الناقصة (Challenges للجميع، Goal/Problem/Solution/Features للـDental).
3. مراجعة قائمة المهارات ومستوياتها (لو هتُعرض).
4. روابط السوشيال الناقصة (LinkedIn / X / YouTube / WhatsApp) لو موجودة.
5. صياغة موسّعة للنَبذة (الاهتمامات/الفلسفة/الرؤية).
6. Worker لتليجرام (`VITE_TG_ENDPOINT`) + تدوير توكن بوت التواصل.
