# FZA3HA Portfolio 2.0 — Design System

> الهوية: **Instrument** (جهاز إشارة داكن بإشارة جمرية واحدة) · المصدر الفعلي للحقيقة: `src/styles/tokens.css` → `base.css` → `layout.css` → `sections.css` → `pages.css`.

## 1. المبادئ

1. **الحقل هو التفاعل:** الكانفاس شبكة 3D مُسقطة على Canvas 2D؛ المؤشر يضبط الطور والاتساع، وكل محطة لها توقيع مختلف. مفيش خلفية متحركة بلا معنى.
2. **الجهاز، مش الصفحة:** شريط حالة + قراءة كبيرة + مقياس ترددات + تليمتري حيّة — مفيش Hero تقليدي ولا Navbar تقليدي ولا كروت مشاريع.
3. **الفهرس المرقّم:** الأقسام 01–04، المحطات 01–04 + 00، وأقسام الـCase 01–09.
4. **الحدود الحادة:** مستقيمات وزوايا 2–6px، حدود 1px، وعلامات ركن — بدون زجاج أو blur.
5. **صدق المحتوى:** أي حقل ناقص يظهر `Pending` (dashed) ولا يُخترع.

## 2. Tokens (`src/styles/tokens.css`)

### الألوان

| المجموعة | Tokens |
| --- | --- |
| الأسطح | `--void #050706` · `--ink #070a09` · `--ink-2 #0c110f` · `--ink-3 #121915` · `--ink-4 #1b231e` · `--paper #050706` |
| النص | `--chalk #e8e4d8` · `--chalk-soft #c3c0b3` · `--muted #8f978e` · `--dim #838b82` |
| القنوات | `--ink-rgb 7,10,9` · `--chalk-rgb 232,228,216` · `--beacon-rgb 255,92,51` · `--beacon-deep-rgb 166,54,26` |
| الحدود | `--line` · `--line-strong` · `--line-soft` |
| الغسلات | `--wash` · `--wash-strong` |
| الإشارة (الوحيدة) | `--beacon #ff5c33` · `--beacon-hover #ff7a57` · `--beacon-deep #a6361a` · `--beacon-ink #140a06` · `--beacon-soft` · `--beacon-faint` · `--beacon-line` |
| دلالي | `--danger #ff7a66` |
| شيت Dental المدخّن | `--sheet #12150f` · `--sheet-2 #181c14` · `--sheet-3 #0d100a` · `--sheet-ink #e8e4d8` · `--sheet-text #c9c6b9` · `--sheet-muted #a3a798` · `--sheet-dim #8d9283` · `--sheet-beacon #ff6a44` · `--sheet-beacon-rgb` · `--sheet-beacon-soft` |

- **لا accent لكل مشروع:** `src/lib/projectStyle.ts` فيه `projectFrame` فقط.
- `color-scheme: dark` — كل البيئات داكنة (Dental شيت مدخّن كذلك).

### Typography

| Token | القيمة |
| --- | --- |
| `--font-display` | `'Space Grotesk', 'Reem Kufi', system-ui, sans-serif` |
| `--font-body` | `'IBM Plex Sans Arabic', system-ui, -apple-system, 'Segoe UI', sans-serif` |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, SFMono-Regular, Consolas, monospace` |
| `--leading-display` | 1.3 للعربي · 1.04 للإنجليزي |
| `--text-xs` … `--text-4xl` | 0.72 · 0.85 · 1 · 1.15 · `clamp(1.3rem, 1.05rem + 0.9vw, 1.75rem)` · `clamp(1.7rem, 1.2rem + 1.9vw, 2.6rem)` · `clamp(2.2rem, 1.3rem + 3.6vw, 4rem)` · `clamp(2.8rem, 1.2rem + 6vw, 6rem)` |
| `--text-hero` | `clamp(2.2rem, 11.2vw, 10.4rem)` |

- Readout name: `clamp(2.6rem, 7vw, 6.4rem)` (Space Grotesk 700 / Reem Kufi للعربي).
- الميكرو-ليبلز المونو ≥ ~10px (أصغر عنصر مقاس: `frame__title` 0.62rem).

### Spacing (4px rhythm)

`--space-1 4` · `2: 8` · `3: 12` · `4: 16` · `5: 20` · `6: 24` · `8: 32` · `10: 40` · `12: 48` · `16: 64` · `20: 80` · `24: 96` · `30: 120`

### Radius

`--r-xs 2px` · `--r-sm 3px` · `--r-md 4px` · `--r-lg 6px` · `--r-xl 10px` · `--r-full 999px`

### Layout

- `--container: 1320px`
- `--gutter: clamp(16px, 4vw, 48px)`
- `--nav-h: 66px`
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

## 3. المعمارية والمكوّنات

| المكوّن | الملف | ملاحظات |
| --- | --- | --- |
| Signal engine | `src/lib/signalEngine.ts` | محرك Canvas مستقل عن React: إسقاط 3D، تجميع الخطوط، تتبّع المؤشر، Reduced Motion، إيقاف عند إخفاء التبويب، وتنظيف كامل للـlisteners والـRAF. |
| Signatures | `src/lib/signal.ts` | توقيع لكل محطة (amp/freq/twist/speed/radius/ember) — بصري مجرد، ليس ادعاءً عن المشروع. |
| SignalField | `src/components/SignalField.tsx` | غلاف React رفيع (mount/destroy + setStation). |
| Stations | `src/lib/stations.ts` | المشاريع بالترتيب + قناة التواصل. |
| Instrument | `src/sections/Instrument.tsx` | الهوم هيرو: الحقل + القراءة + التليمتري + المقياس + اختصارات الكيبورد. |
| StationDial | `src/components/StationDial.tsx` | مقياس الترددات (أزرار حقيقية `aria-pressed`). |
| StationReadout | `src/components/StationReadout.tsx` | قراءة المحطة (هوية/مشروع/تواصل) — بيانات مؤكدة فقط. |
| Telemetry | `src/components/Telemetry.tsx` | FREQ/PHASE/AMP + بارات مشتقة من حالة الإشارة. |
| Status rail | `src/components/Nav.tsx` | براند + توفر + روابط مرقّمة + ساعة 12 ساعة + لغة + منيو. |
| Clock | `src/components/Clock.tsx` | وقت حقيقي بصيغة 12 ساعة (AM/PM). |
| Mobile index | داخل `Nav.tsx` | منيو فول-سكرين بأرقام المحطات + Esc. |
| Intro | `src/components/Intro.tsx` | افتتاحية سينمائية: ختم + كلمة بتتفكك + boot log + شريط + Skip/Enter، ≤2.5s، مرة/جلسة. |
| Background | `src/components/Background.tsx` | حقل غبار عمقي + شبكة + grain (CSS). |
| Footer | `src/components/Footer.tsx` | براند + نبذة + أعمدة + سوشيال + كلمة FZA3HA outline + Back to top. |
| ProjectCard | `src/components/ProjectCard.tsx` | صف مشروع: رقم outline + ميتا + عنوان + وصف + تاجات + CTA + فريم مصغّر. |
| ProjectFrame | داخل `ProjectCard.tsx` | `app` · `browser` · `phone` · `dual` حسب `projectFrame()`. |
| About / Expertise / Contact | `src/sections/*` | نبذة + مهارات + قنوات/فورم (التواصل عبر Worker أو mailto). |
| Case Views | `src/pages/cases/*` | `SkyvCase` · `DentalCase` · `WeddingCase` · `ImsakiyahCase` · `GenericCase`. |
| NotFound | `src/pages/NotFound.tsx` | كود 404 outline + مونوجرام + رسالة + رجوع. |

## 4. الحالات

- **Hover:** حدود/لون إشارة + حركة 2–4px.
- **Focus-visible:** outline 2px `--beacon` + offset 3px.
- **Active station:** `aria-pressed="true"` + خلفية `--beacon-soft` + خط إشارة.
- **Empty / Pending:** بلوك dashed + أيقونة ساعة + عنوان.
- **WIP:** شارة بنقطة مفرغة.
- **Sending / Sent / Error:** حالات فورم التواصل (`--danger` للخطأ).
- **Idle / Locked:** تليمتري بحالة واضحة.

## 5. RTL / LTR

- CSS منطقي فقط: `margin-inline`, `padding-inline`, `inset-inline-start`, `border-inline`.
- `dir` و`lang` بيتغيروا حسب المسار (`/` عربي rtl، `/en` إنجليزي ltr).
- الأسهم بتتعكس (`scale: -1 1`) في RTL.
- العربي بلا `letter-spacing`.
- التيكر/المحتوى اللاتيني معزول بـ`direction: ltr`.
- الأرقام والإيميل والهاندل `dir="ltr"`/`unicode-bidi: isolate`.

## 6. Accessibility

- تباين AA في كل البيئات (الشيت المدخّن: `--sheet-dim` على `--sheet-2` = 5.41:1).
- Skip link أول عنصر.
- كل زر أيقونة له `aria-label`، والزخارف `aria-hidden`، والصور alt وصفي.
- المنيو: `aria-expanded` + Esc.
- الفورم: labels، `required`، `aria-live`، honeypot مخفي.
- أهداف اللمس ≥ 44×44px.
- لا نص < 9.5px.
- Reduced Motion: يتوقف الحقل والـIntro، ويتحول لكل الحركات (مختبر فعليًا عبر `?motion=reduce` وبإعداد النظام).
- المؤشر الأصلي فقط (لا Custom Cursor).
- Lighthouse Accessibility/Best Practices/SEO = 100.

## 7. Responsive (نقاط الكسر)

| Breakpoint | التغيير |
| --- | --- |
| ≤ 1100px | إخفاء حالة التوفر في شريط الحالة |
| ≤ 1020px | About/Contact/Expertise عمود واحد، عنوان About يتوقف عن الـsticky |
| ≤ 920px | روابط شريط الحالة تختفي → منيو، Case heroes عمود واحد، Footer عمودين |
| ≤ 900px | التليمتري شريط أفقي، صفوف المشاريع عمودين |
| ≤ 720px | مقياس الترددات أفقي قابل للتمرير، إخفاء تلميح المؤشر |
| ≤ 640px | إخفاء الساعة وبراند-sub، Footer عمود واحد، Intro أصغر |
| ≤ 560px | Stack rows عمود واحد، حقول الـledger عمود واحد |

**قياس فعلي (320/360/375/390/430 + 768/1024/1440):** صفر overflow · صفر offenders · صفر أهداف لمس < 44 · صفر نص < 9.5px · صفر صور مكسورة.

## 8. Motion

- Intro: 2.4s + خروج 450ms.
- Signal field: مستمر، يتوقف مع Reduced Motion أو التبويب المخفي.
- Readout lock: clip-path steps 0.5s.
- Dial/hover: 160–300ms.
- Reveal: Motion fade+rise للأقسام.
- المبدأ: الحركة جزء من المعنى، والعمق بدون مكتبات ثقيلة.
