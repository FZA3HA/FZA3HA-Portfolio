# FZA3HA Portfolio 2.0 — Design System

> الهوية: **Signal Index** (إشارة نحاسية واحدة) · المصدر الفعلي للحقيقة: `src/styles/tokens.css` → `base.css` → `layout.css` → `sections.css` → `pages.css`.

## 1. المبادئ

1. **إشارة واحدة على فحم:** خلفية فحمية دافئة + نص عظمي + **نحاسي واحد** (`--signal`) للإشارة والحركة والترقيم — لكل الموقع وكل الـCase Studies بدون accent لكل مشروع.
2. **فهرسة صريحة (Indexed):** كل قسم له رقم (01–04)، كل مشروع له رقم في القائمة، وكل Case Study أقسامه مرقّمة — والميتا دايمًا بخط المونو.
3. **إطارات صلبة (Hard-edged):** حدود 1px بلون عظمي شفاف، إطارات offset نحاسية (slip)، شريط Ticker — بدون زجاج/blur أو كروم فضي.
4. **صدق المحتوى:** أي حقل ناقص يظهر بلوك `Pending` (dashed) — مش بيتخمّن ولا بيتزيف.

## 2. Tokens (`src/styles/tokens.css`)

### الألوان

| المجموعة | Tokens |
| --- | --- |
| الأسطح | `--ink #0f0e0c` · `--ink-2 #161512` · `--ink-3 #1d1b17` · `--ink-4 #2a2721` · `--paper #090806` |
| النص | `--bone #f2eee3` · `--bone-soft #d8d2c3` · `--muted #ada89b` · `--dim #8b8679` |
| القنوات | `--ink-rgb 15,14,12` · `--bone-rgb 242,238,227` · `--signal-rgb 211,161,108` · `--signal-deep-rgb 133,86,45` |
| الحدود | `--line` · `--line-strong` · `--line-soft` (مبنية على `--bone-rgb`) |
| الغسلات | `--wash` · `--wash-strong` |
| الإشارة (الوحيدة) | `--signal #d3a16c` · `--signal-hover #e2b683` · `--signal-deep #85562d` · `--signal-ink #14110d` · `--signal-soft` · `--signal-faint` · `--signal-line` |
| دلالي | `--danger #e28f7c` (أخطاء فقط) |
| شيت ONE DENTAL LAB | `--sheet #f2eee3` · `--sheet-2 #e8e2d6` · `--sheet-3 #faf8f2` · `--sheet-ink #14130f` · `--sheet-text #35322b` · `--sheet-muted #5e594f` · `--sheet-dim #666155` · `--sheet-line` · `--sheet-line-strong` · `--sheet-signal-soft` |

- **لا يوجد متغيّر لوني مخصّص لكل مشروع.** `src/lib/projectStyle.ts` يحتوي `projectFrame` فقط.
- `color-scheme: dark` — Dark mode فقط.

### Typography

| Token | القيمة |
| --- | --- |
| `--font-display` | `'Alexandria', 'IBM Plex Sans Arabic', system-ui, sans-serif` (وعلى `html[lang='ar']`: `'Caveat'` أولًا) |
| `--font-body` | `'IBM Plex Sans Arabic', system-ui, -apple-system, 'Segoe UI', sans-serif` (وعلى `html[lang='ar']`/`[lang='en']`: `'Caveat'` أولًا) |
| `--font-latin` | `'Space Grotesk', 'IBM Plex Sans Arabic', system-ui, sans-serif` |
| `--font-mono` | `'JetBrains Mono', ui-monospace, SFMono-Regular, Consolas, monospace` (وعلى `html[lang='ar']`: `'Caveat'` أولًا) |
| `--leading-display` | 1.34 للعربي (`html[lang='ar']`) · 1.06 للإنجليزي |
| `--text-xs` … `--text-4xl` | 0.75rem · 0.875rem · 1rem · 1.125rem · `clamp(1.25rem, 1.05rem + 0.7vw, 1.6rem)` · `clamp(1.6rem, 1.25rem + 1.5vw, 2.3rem)` · `clamp(2.05rem, 1.35rem + 3vw, 3.5rem)` · `clamp(2.5rem, 1.4rem + 4.6vw, 5rem)` |
| `--text-hero` | `clamp(3.5rem, 1.3rem + 11.2vw, 10.2rem)` |
| عنوان الهيرو (`.hero__title`) | `clamp(3.2rem, 8.6vw, 8.8rem)` — Caveat (خط يد، الأوزان المتاحة 400–700)، تتبع `-0.045em`، سطر 0.88 (مع قواعد موبايل أصغر) |
| خط الـWedding Case | `Amiri` للعناوين فقط |

- قياسات فعلية لعنوان الرئيسية على الموبايل: 57.6px @320 · 58.1px @375 · 60.45px @390 · 66.65px @430.
- الميكرو-ليبلز المونو (أرقام الأقسام، الميتا، عناوين الفريمز المصغّرة) ≥ ~10px.

### Spacing (4px rhythm)

`--space-1 4` · `2: 8` · `3: 12` · `4: 16` · `5: 20` · `6: 24` · `8: 32` · `10: 40` · `12: 48` · `16: 64` · `20: 80` · `24: 96` · `30: 120`

### Radius

`--r-xs 3px` · `--r-sm 6px` · `--r-md 10px` · `--r-lg 16px` · `--r-xl 24px` · `--r-full 999px`

### Layout

- `--container: 1240px`
- `--gutter: clamp(20px, 5vw, 48px)`
- `--nav-h: 76px`
- `--section-pad: clamp(72px, 9vw, 128px)`
- `scroll-padding-top`: `nav-h + 24px` للـanchors.

### Motion

| Token | القيمة |
| --- | --- |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` |
| `--dur-fast` | 160ms |
| `--dur-mid` | 300ms |
| `--dur-slow` | 640ms |

## 3. المكوّنات

| المكوّن | الملف | ملاحظات |
| --- | --- | --- |
| Nav + Mobile menu | `components/Nav.tsx` | ثابت أعلى الصفحة، خلفية `--ink`، روابط مرقّمة 01–04 (نبذة · أعمال · خبرات · تواصل) + زر اللغة + زر منيو 44×44 + قائمة موبايل معتمة بإغلاق Esc |
| Footer | `components/Footer.tsx` | براند + نبذة + عمود أقسام + عمود تواصل + سوشيال + كلمة FZA3HA الضخمة (CSS `::before` داخل حاوية `aria-hidden`) + Back to Top |
| Intro | `components/Intro.tsx` | بلاتة اللوجو + `FZA3HA.` + شريط تقدّم + Skip — 2.3s، مرة/جلسة، يتخطى تلقائيًا مع Reduced Motion |
| Reveal | `components/Reveal.tsx` | Motion fade+rise عند الدخول للـviewport، يحترم Reduced Motion |
| Background | `components/Background.tsx` | `.bg-canvas` — شبكة/نقاط خفيفة على الحبر |
| Hero | `sections/Hero.tsx` | حالة التوفر + `FZA3HA.` + الدور + التاجلاين + زرّين + focus chips + بلاتة الشعار الرسمي مع slip نحاسي + شريط Ticker نحاسي |
| About | `sections/About.tsx` | عنوان + نبذة (3 فقرات) + ledger الحقائق + سوشيال (GitHub · Instagram فقط) |
| Work | `sections/Work.tsx` | عنوان + عدّاد المشاريع 04 (محسوب تلقائيًا) + قائمة `.project-list` بصفوف مرقّمة |
| ProjectCard | `components/ProjectCard.tsx` | صف مشروع: رقم + ميتا + عنوان + وصف + تاجات + CTA + فريم مصغّر (`ProjectFrame`) — بدون أي inline accent |
| ProjectFrame | داخل `ProjectCard.tsx` | 4 أشكال: `app` (نوافذ تطبيق) · `browser` · `phone` · `dual` — حسب `projectFrame()` |
| Expertise | `sections/Expertise.tsx` | `.stack-board` — صفوف مجموعات (رقم + مجموعة + عناصر) بدون مستويات غير مؤكدة |
| Contact | `sections/Contact.tsx` | قنوات: إيميل + زر نسخ، كارت تليجرام بأيقونة `FaTelegram`، سوشيال؛ فورم يرسل لـTelegram (مباشر أو عبر `VITE_TG_ENDPOINT`) مع mailto fallback |
| SocialIcon | `components/SocialIcon.tsx` | أيقونات البراند الرسمية من `react-icons/fa6` + fallback `FaLink` |
| Pending | `components/Pending.tsx` | بلوك "بيانات لسه محتاجة" dashed بأيقونة ساعة |
| Seo | `components/Seo.tsx` | Title/Description/OG/Twitter/Canonical لكل صفحة |
| Home | `pages/Home.tsx` | Hero · About · Work · Expertise · Contact + Footer من الـLayout |
| ProjectPage | `pages/ProjectPage.tsx` | يختار الـCase View حسب الـslug (وإلا `GenericCase`)، رابط رجوع، Prev/Next، NotFound لو مش موجود — بدون تمرير accent |
| Case Views | `pages/cases/*` | `SkyvCase` · `DentalCase` · `WeddingCase` · `ImsakiyahCase` · `GenericCase` + `parts.tsx` |
| NotFound | `pages/NotFound.tsx` | شعار رسمي + كود 404 + رسالة + زر رجوع |

### تصاميم الـCase Studies (4 تصاميم + fallback — كلها بالنحاسي الواحد)

| المشروع | الكلاس | الفكرة | الفريم المصغّر |
| --- | --- | --- | --- |
| skyV | `.sky` | شيت إصدار/موديول: نافذة `skyV.exe` + بلوكات مرقّمة + rail جانبي للتقنيات/الروابط/الصورة | `app` |
| ONE DENTAL LABORATORY | `.dental` | شيت عيادة على ورقة عظمية (توكنز `--sheet`) + فهرس جانبي بنقاط ready/pending + 9 مداخل | `browser` |
| Wedding Invitation | `.wedding` | كارت دعوة مركزي بخط اليد (Caveat/Alexandria) + صورة + فصول وأسباب مرقّمة (بدون gradients/توهجات) | `phone` |
| FZA3HA Imsakiyah | `.ims` | ليل رمضان بهوية النحاسي: هلال داكن + بطاقتين Full/Lite + قصة + بانل جانبي | `dual` |
| أي مشروع جديد | `.generic` | 9 أقسام مرقّمة: نظرة عامة → هدف → مشكلة → حل → مميزات → تقنيات → لقطات → تحديات → روابط | حسب `category` |

> `.case-page--<slug>` لم يعد يضبط أي accent، و`ProjectPage` لا يمرر أي متغيّر لوني.

## 4. الحالات (States)

- **Hover:** رفع بسيط `translateY(-2/-4px)` + حدود/لون نحاسي.
- **Focus-visible:** outline 2px بلون `--signal` (`rgb(211,161,108)`) + offset 3px — مقاس فعليًا على `.project-row`.
- **Active:** بدون تكبير يكسر الـlayout.
- **Empty / Pending:** بلوك dashed + أيقونة ساعة + عنوان "بيانات لسه محتاجة".
- **WIP:** شارة "قيد التطوير" بنقطة.
- **Sending / Sent / Error:** حالات فورم التواصل (`--danger` للخطأ فقط).
- **Loading:** لا يوجد طلب شبكة لمحتوى الموقع؛ الـIntro هو لحظة الدخول.

## 5. RTL / LTR

- CSS منطقي فقط: `margin-inline`, `padding-inline`, `inset-inline-start`, `border-inline`.
- `document.documentElement.dir` و`lang` بيتغيروا حسب المسار (`/` عربي rtl، `/en` إنجليزي ltr).
- الأسهم بتتعكس (`scale: -1 1`) في RTL.
- العربي بلا `letter-spacing` (قواعد `html[dir='rtl']` و`html[lang='ar']`).
- الأرقام اللاتينية والهاندلز بتفضل `dir="ltr"` (`@FZA3HA_contact_bot`، الإيميل، عناوين النوافذ).
- اختبر الاتجاهين قبل أي تسليم.

## 6. Accessibility

- تباين النص ≥ AA على الخلفية الداكنة (والشيت الفاتح في Dental).
- Skip link أول عنصر في الصفحة.
- كل زر أيقونة له `aria-label`، والزخارف `aria-hidden="true"`، والصور لها alt وصفي.
- أيقونات السوشيال الرسمية `aria-hidden="true"` + `focusable="false"` لأنها مرافقة لنص ظاهر.
- رابط البراند في الـNav بدون `aria-label` مخالف (الاسم الظاهر = الاسم الموصول) وكلمة الفوتر الضخمة تُرسم بـCSS داخل حاوية `aria-hidden`.
- المنيو: `aria-expanded` + إغلاق بـEsc + إعادة التركيز.
- الفورم: labels حقيقية، `required` للاسم والرسالة، `aria-live` لحالة النسخ/الإرسال، honeypot `company` مخفي عن قارئ الشاشة.
- **أهداف اللمس ≥ 44×44px:** `.menu-btn 44×44` · `.lang-toggle` ارتفاع 44 · `.to-top 107×44` · `.project-back 97×44` · `.contact__email` و`.copy-btn` ارتفاع 44 · `.social-btn` 44 · روابط الفوتر 44×44 على الأقل · حقول الفورم 50px.
- **أصغر خط:** لا يوجد نص < 9.5px على الموبايل (أصغر عنصر ≈ 10.2px في عناوين الفريمز المصغّرة).
- `prefers-reduced-motion` بيوقف كل الحركة (Ticker/Reveal/Intro).
- المؤشر الأصلي ظاهر دائمًا (لا Custom Cursor).
- Lighthouse Accessibility/Best Practices/SEO = 100 على الرئيسية AR/EN وصفحة Case.

## 7. Responsive (نقاط الكسر الفعلية)

| Breakpoint | التغيير |
| --- | --- |
| ≤ 1020px | Hero عمود واحد (الشعار تحت النص)، About والـExpertise head والـContact عمود واحد |
| ≤ 980px | Case pages: sky/ims story عمود واحد، hero columns تتحول لعمود |
| ≤ 920px | روابط الـNav تختفي → زر المنيو والـmobile menu، Footer عمودين |
| ≤ 860px | صفوف المشاريع: الرقم + المحتوى عمود، الفريم تحت المحتوى، عدّاد المشاريع يختفي، dental sheet عمود واحد، project-nav عمود واحد |
| ≤ 680px | شبكات المميزات/الصور/الـbuilds عمود واحد |
| ≤ 600px | Footer عمود واحد، إخفاء `.brand__sub` |
| ≤ 560px | Hero أصغر، أزرار بعرض كامل، ticker أصغر |
| ≤ 480px | عناوين الـCase Studies أصغر، dental sheet بعرض العمود |

**نتائج قياس فعلية للموبايل (iframe بعرض 320/360/375/390/430):** صفر overflow أفقي وصفر عناصر متجاوزة على الرئيسية AR/EN، الـ4 Case Studies، و404. الأعمدة: dental sheet 270px @320 و325px @375.

## 8. Motion

- Hero: دخول متدرّج (fade + rise 18px، 0.7s، تأخير 40–340ms للعناصر).
- Reveal: `opacity 0→1` + `y 18→0`، مدة 0.6s، مرة واحدة.
- Ticker: تحريك مستمر ببطء (يوقف مع Reduced Motion).
- Hover: 160–300ms.
- Intro: 2.3s + خروج 450ms.
- المبدأ: الحركة تخدم التراتب والقراءة، مش العكس. أي حركة 2D/3D خفيفة تفضل ضمن CSS/transform بدون مكتبات تقيلة.
