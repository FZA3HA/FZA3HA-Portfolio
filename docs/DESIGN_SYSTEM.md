# FZA3HA Portfolio 2.0 — Design System

> الهوية: **Night Field** (إشارة قرمزية واحدة) · المصدر الفعلي للحقيقة: `src/styles/tokens.css` → `base.css` → `layout.css` → `sections.css` → `pages.css`.

## 1. المبادئ

1. **إشارة على حقل ليلي:** خلفية فحمية داكنة + نص عظمي + قرمزي محروق واحد (`--beacon`) للأرقام والحدود المختارة والأزرار — مش خلفيات.
2. **هندسة معمارية:** شبكة خطوط عمودية (4 أعمدة موبايل / 12 ديسكتوب)، خط أفق، فريمات مستقيمة، وحدود 1px.
3. **تحريري ورقمي:** ماستهد ضخم، فهرس مرقّم (01–04 للأقسام، 01–04 للمشاريع، 01–09 لأقسام الـCase)، وميتا كلها Space Mono.
4. **حدود حادة (Brutalist refined):** زوايا شبه صفر، بدون زجاج/blur، بدون كروت مدوّرة متكررة.
5. **صدق المحتوى:** أي حقل ناقص يظهر بلوك `Pending` (dashed) — مش بيتخمّن.

## 2. Tokens (`src/styles/tokens.css`)

### الألوان

| المجموعة | Tokens |
| --- | --- |
| الأسطح | `--void #070806` · `--ink #0b0c0a` · `--ink-2 #121411` · `--ink-3 #191c17` · `--ink-4 #23271f` · `--paper #050604` |
| النص | `--chalk #ece8db` · `--chalk-soft #cfcabd` · `--muted #a09b8c` · `--dim #8a8577` |
| القنوات | `--ink-rgb 11,12,10` · `--chalk-rgb 236,232,219` · `--beacon-rgb 255,92,51` · `--beacon-deep-rgb 166,54,26` |
| الحدود | `--line` · `--line-strong` · `--line-soft` (من `--chalk-rgb`) |
| الغسلات | `--wash` · `--wash-strong` |
| الإشارة | `--beacon #ff5c33` · `--beacon-hover #ff7a57` · `--beacon-deep #a6361a` · `--beacon-ink #140a06` · `--beacon-soft` · `--beacon-faint` · `--beacon-line` |
| دلالي | `--danger #ff7a66` |
| شيت Dental | `--sheet #16170f` · `--sheet-2 #1d1e15` · `--sheet-3 #101108` · `--sheet-ink #ece8db` · `--sheet-text #cfcabd` · `--sheet-muted #a8a394` · `--sheet-dim #918c7e` · `--sheet-line` · `--sheet-line-strong` · `--sheet-beacon #ff6a44` · `--sheet-beacon-rgb` · `--sheet-beacon-soft` |

- `color-scheme: dark` — Dark mode فقط (عدا شيت Dental داخل الـCase).
- **لا يوجد accent لكل مشروع:** `src/lib/projectStyle.ts` فيه `projectFrame` فقط.

### Typography

| Token | القيمة |
| --- | --- |
| `--font-display` | `'Syne', 'Reem Kufi', system-ui, sans-serif` |
| `--font-body` | `'IBM Plex Sans Arabic', system-ui, -apple-system, 'Segoe UI', sans-serif` |
| `--font-mono` | `'Space Mono', ui-monospace, SFMono-Regular, Consolas, monospace` |
| `--leading-display` | 1.32 للعربي (`html[lang='ar']`) · 1.02 للإنجليزي |
| `--text-xs` … `--text-4xl` | 0.72 · 0.85 · 1 · 1.15 · `clamp(1.3rem, 1.05rem + 0.9vw, 1.75rem)` · `clamp(1.7rem, 1.2rem + 1.9vw, 2.6rem)` · `clamp(2.2rem, 1.3rem + 3.6vw, 4rem)` · `clamp(2.8rem, 1.2rem + 6vw, 6rem)` |
| `--text-hero` | `clamp(2.2rem, 11.2vw, 10.4rem)` — عنوان FZA3HA بعرض الحاوية بالكامل |
| خط الـWedding Case | نفس نظام الموقع (مفيش خط خاص) |

- عنوان الهيرو `.hero__title`: Syne 800، تتبع `-0.055em`، سطر 0.88، `white-space: nowrap` مع قياس يضمن عدم الخروج عن الحاوية (تم التحقق من 320 حتى 1496+).
- العربي في العناوين يرجع لـReem Kufi تلقائيًا.

### Spacing (4px rhythm)

`--space-1 4` · `2: 8` · `3: 12` · `4: 16` · `5: 20` · `6: 24` · `8: 32` · `10: 40` · `12: 48` · `16: 64` · `20: 80` · `24: 96` · `30: 120`

### Radius

`--r-xs 2px` · `--r-sm 3px` · `--r-md 4px` · `--r-lg 6px` · `--r-xl 10px` · `--r-full 999px`

### Layout

- `--container: 1320px`
- `--gutter: clamp(18px, 4.5vw, 56px)`
- `--nav-h: 72px`
- `--section-pad: clamp(80px, 10vw, 150px)`
- `scroll-padding-top`: `nav-h + 24px`.

### Motion

| Token | القيمة |
| --- | --- |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` |
| `--ease-signal` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| `--dur-fast` | 160ms |
| `--dur-mid` | 300ms |
| `--dur-slow` | 640ms |

## 3. المكوّنات

| المكوّن | الملف | ملاحظات |
| --- | --- | --- |
| Background | `components/Background.tsx` | حقل غبار إجرائي Canvas 2D بعمق (parallax مع scroll والمؤشر)، + شبكة خطوط + grain. يتوقف مع Reduced Motion أو تاب مخفي، وينظّف الـlisteners والـRAF. |
| Nav + Mobile menu | `components/Nav.tsx` | شريط أدوات علوي: براند + روابط مرقّمة 01–04 + حالة التوفر (ديسكتوب) + زر لغة + زر منيو 44×44. المنيو فول-سكرين مع Esc. |
| Intro | `components/Intro.tsx` | بلاتة دائرية بحلقة متقطعة وخط إشارة + `FZA3HA.` + شريط تقدم + Meta + Skip — 2.3s، مرة/جلسة، يتخطى مع Reduced Motion. |
| Reveal | `components/Reveal.tsx` | Motion fade+rise عند الدخول، يحترم Reduced Motion. |
| Hero | `sections/Hero.tsx` | ماستهد `FZA3HA.` بعرض الصفحة + صف سفلي (دور/تاجلاين/أزرار/focus/scroll) + بلاتة الشعار + Ticker. |
| About | `sections/About.tsx` | عنوان لاصق (sticky) + نبذة + ledger حقائق + سوشيال. |
| Work | `sections/Work.tsx` | هيدر بعدّاد 04 + قائمة صفوف كبيرة (plate) لكل مشروع. |
| ProjectCard | `components/ProjectCard.tsx` | رقم outline ضخم + ميتا + عنوان + وصف + تاجات + CTA + فريم مصغّر. |
| ProjectFrame | داخل `ProjectCard.tsx` | `app` · `browser` · `phone` · `dual` حسب `projectFrame()`. |
| Expertise | `sections/Expertise.tsx` | صفوف `NN / مجموعة / عناصر` بفواصل مائلة. |
| Contact | `sections/Contact.tsx` | إيميل كبير + نسخ، كارت قناة تليجرام، سوشيال، فورم (اسم/إيميل اختياري/رسالة) يرسل لـTelegram أو mailto. |
| SocialIcon | `components/SocialIcon.tsx` | أيقونات براند `react-icons/fa6` + fallback `FaLink`. |
| Pending | `components/Pending.tsx` | "بيانات لسه محتاجة" dashed بإشارة قرمزية. |
| Seo | `components/Seo.tsx` | Title/Description/OG/Twitter/Canonical لكل صفحة. |
| ProjectPage | `pages/ProjectPage.tsx` | يختار الـCase حسب الـslug، رجوع، Prev/Next، 404. |
| Case Views | `pages/cases/*` | `SkyvCase` · `DentalCase` · `WeddingCase` · `ImsakiyahCase` · `GenericCase` + `parts.tsx`. |
| NotFound | `pages/NotFound.tsx` | كود 404 outline + مونوجرام + رسالة + رجوع. |

### تصاميم الـCase Studies (4 تصاميم + fallback — كلها بالإشارة الواحدة)

| المشروع | الكلاس | الفكرة | الفريم المصغّر |
| --- | --- | --- | --- |
| skyV | `.sky` | شيت إصدار/موديول: نافذة `skyV.exe` + rail للتقنيات/الروابط + بلوكات مرقّمة | `app` |
| ONE DENTAL LABORATORY | `.dental` | شيت عيادة على سطح داكن مدخّن (`--sheet`) + فهرس ready/pending + مداخل مرقّمة | `browser` |
| Wedding Invitation | `.wedding` | كارت دعوة بخط العرض + صورة داخل قوس + فصول وأسباب | `phone` |
| FZA3HA Imsakiyah | `.ims` | هلال داكن + بطاقتين Full/Lite + قصة + بانل | `dual` |
| أي مشروع جديد | `.generic` | 9 أقسام مرقّمة: نظرة عامة → هدف → مشكلة → حل → مميزات → تقنيات → لقطات → تحديات → روابط | حسب `category` |

## 4. الحالات

- **Hover:** رفع 2–4px + حدود/لون إشارة، أو tilt خفيف للفريم (ديسكتوب فقط).
- **Focus-visible:** outline 2px `--beacon` + offset 3px.
- **Active:** بدون تكبير يكسر الـlayout.
- **Empty / Pending:** بلوك dashed + أيقونة ساعة + عنوان.
- **WIP:** شارة بنقطة مفرغة.
- **Sending / Sent / Error:** حالات فورم التواصل (`--danger` للخطأ).

## 5. RTL / LTR

- CSS منطقي فقط: `margin-inline`, `padding-inline`, `inset-inline-start`, `border-inline`.
- `dir` و`lang` بيتغيروا حسب المسار (`/` عربي rtl، `/en` إنجليزي ltr).
- الأسهم بتتعكس (`scale: -1 1`) في RTL.
- العربي بلا `letter-spacing`.
- التيكر والمحتوى اللاتيني بـ`direction: ltr` معزول.
- الأرقام والهاندلز والإيميل `dir="ltr"`/`unicode-bidi: isolate`.

## 6. Accessibility

- تباين AA في كل بيئة داكنة (أدنى قيمة نصية على الشيت المدخّن `--sheet-muted` على `--sheet-2` = 6.67:1؛ `--sheet-dim` = 5.01:1).
- Skip link أول عنصر.
- كل زر أيقونة له `aria-label`، الزخارف `aria-hidden`، الصور alt وصفي.
- المنيو: `aria-expanded` + Esc.
- الفورم: labels، `required`، `aria-live`، honeypot مخفي.
- أهداف اللمس ≥ 44×44px (المنيو، اللغة، الإيميل، النسخ، السوشيال، الفوتر، حقول الفورم).
- لا نص < 9.5px على الموبايل.
- Reduced Motion يوقف كل الحركة والحقل.
- المؤشر الأصلي فقط (لا Custom Cursor).
- Lighthouse Accessibility/Best Practices/SEO = 100 على الرئيسية AR/EN والـCases.

## 7. Responsive (نقاط الكسر)

| Breakpoint | التغيير |
| --- | --- |
| ≤ 1100px | إخفاء حالة التوفر في الـNav |
| ≤ 1020px | الهيرو صف واحد (نص ثم شعار)، About/Contact/Expertise عمود واحد، عنوان About يتوقف عن الـsticky |
| ≤ 980px | الـCase heroes تتحول لعمود واحد |
| ≤ 920px | روابط الـNav تختفي → منيو، 48px عنوان الهيرو → عمود واحد، Footer عمودين |
| ≤ 860px | صفوف المشاريع: رقم + محتوى، الفريم تحت النص، العدّاد يختفي، نوافذ dual تتكدس، dental sheet عمود واحد |
| ≤ 680px | شبكات المميزات/الصور/البناءات عمود واحد |
| ≤ 600px | Footer عمود واحد، براند مصغّر، زرار اللغة أيقونة فقط |
| ≤ 560px | بلاتة الهيرو أصغر، أزرار بعرض كامل، تيكر أصغر |
| ≤ 480px | عناوين الـCase أصغر (Dental ≤ 2.2rem) |

**نتائج القياس الفعلية (iframe بعرض 320/360/375/390/430):** صفر overflow وصفر عناصر متجاوزة لكل المسارات، أهداف اللمس سليمة، مفيش نص < 9.5px.

## 8. Motion

- Hero: دخول متدرّج (fade + rise، 0.7s).
- Reveal: `opacity 0→1` + `y 18→0`، 0.6s، مرة واحدة.
- Ticker: 46s مستمر (يتوقف مع Reduced Motion أو hover).
- حلقة الشعار: orbit 40s.
- خط الـscroll: نبض رأسي 2.4s.
- Intro: 2.3s + خروج 450ms.
- Hover: 160–300ms.
- المبدأ: الحركة تخدم التراتب، ومفيش أي مكتبة 3D ثقيلة — العمق عبر Canvas 2D + CSS transforms.
