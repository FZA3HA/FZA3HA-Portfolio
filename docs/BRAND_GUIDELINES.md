# FZA3HA — Brand Guidelines

> الهوية البصرية v4.0: **Instrument** — جهاز إشارة داكن؛ فحم أوبسيديان، نص طبشوري، وإشارة جمرية واحدة. مستوحاة من الـPrototype المعتمد 0.1 (THE INSTRUMENT + افتتاحية THE STATION).
> المصدر الفعلي للألوان والخطوط: `src/styles/tokens.css`.

## 1. الأساس

| العنصر | القيمة |
| --- | --- |
| Brand Name | FZA3HA |
| Professional Title | SOFTWARE ENGINEER (مهندس برمجيات) |
| Identity | **Instrument** |
| Personality | Architectural + Editorial + Technical |
| Atmosphere | Obsidian console / chalk readouts / one ember signal |
| Typography | Space Grotesk + Reem Kufi (display) · IBM Plex Sans Arabic (body) · IBM Plex Mono (technical) |

## 2. الفكرة

FZA3HA = "فزاعة" — إشارة تقف في الحقل. في هوية Instrument الموقع نفسه بقى **جهاز إشارة**:

- **الحقل (Canvas):** شبكة خطية ثلاثية الأبعاد (إسقاط منظوري على Canvas 2D) بتدور وبتتموج؛ المؤشر بيضبط الطور والاتساع، وكل محطة ليها توقيع إشارة مختلف. الكانفاس مش خلفية متحركة — هو وسيلة التفاعل والمعنى.
- **القراءة (Readout):** التليمتري (FREQ / PHASE / AMP) مشتقة من نفس حالة الإشارة، مش أرقام مزخرفة.
- **المقياس (Dial):** التنقل بين المشاريع والتواصل عبر مقياس ترددات مرقّم (01–04 + 00) — مش Navbar تقليدي ولا كروت مشاريع.
- **الهندسة:** شبكة خطوط معمارية، حواف مستقيمة، Inye readouts، وترقيم صريح.

## 3. اللوجو

- **المصدر الرسمي:** `public/logo/emblem.webp` + `public/logo/emblem-256.webp`.
- **قاعدة:** لا تتغيّر هوية اللوجو (لا إعادة رسم، لا قص، لا تدوير، لا إعادة تلوين، لا تمطيط، لا تحويل لشكل بيضاوي).
- **العرض:** `object-fit: contain` دائمًا داخل فريم/مساحة حماية.
- **الاستخدام:** Instrument (بلاتة دائرية بحلقات)، Nav، Footer، Intro، 404، وOG image.

### Monogram & Favicon

- `public/favicon.svg` (خلفية `#070a09` + ring `#1b231e`) و`public/monogram.svg` (ring `#1b231e`/`#121915`).
- شكل المونوجرام الفضي محفوظ؛ الخلفية والحلقات على التوكنز الجديدة.
- للفافيكون والـplaceholder فقط.

### Social Preview

- `public/og.jpg` — 1200×630، كارت Instrument (Space Grotesk + Plex Mono + الإشارة الجمرية + الشعار + شبكة الإشارة).

## 4. الألوان

### الأسطح (Obsidian)

| Token | القيمة | الاستخدام |
| --- | --- | --- |
| `--void` | `#050706` | أعمق خلفية |
| `--ink` | `#070a09` | خلفية الصفحة |
| `--ink-2` | `#0c110f` | أسطح/كروت |
| `--ink-3` | `#121915` | أسطح مرتفعة/hover |
| `--ink-4` | `#1b231e` | حدود داخلية/عمق |
| `--paper` | `#050706` | خلفية إطارات الصور |

### النص (Chalk)

| Token | القيمة |
| --- | --- |
| `--chalk` | `#e8e4d8` |
| `--chalk-soft` | `#c3c0b3` |
| `--muted` | `#8f978e` |
| `--dim` | `#838b82` |

### الإشارة (واحدة فقط)

| Token | القيمة | الاستخدام |
| --- | --- | --- |
| `--beacon` | `#ff5c33` | الجمرة: الأرقام، الودجت النشط، الأزرار الأساسية، خطوط الإشارة |
| `--beacon-hover` | `#ff7a57` | hover |
| `--beacon-deep` | `#a6361a` | عمق |
| `--beacon-ink` | `#140a06` | النص فوق الإشارة |
| `--beacon-soft` | `rgba(255,92,51,.12)` | خلفيات خفيفة |
| `--beacon-faint` | `rgba(255,92,51,.05)` | لمحات |
| `--beacon-line` | `rgba(255,92,51,.45)` | حدود الإشارة |
| `--danger` | `#ff7a66` | أخطاء فقط |

الشفافيات من قنوات `--ink-rgb` · `--chalk-rgb` · `--beacon-rgb` · `--beacon-deep-rgb`.

### الشيت المدخّن (ONE DENTAL LAB فقط)

`--sheet #12150f` · `--sheet-2 #181c14` · `--sheet-3 #0d100a` · `--sheet-ink #e8e4d8` · `--sheet-text #c9c6b9` · `--sheet-muted #a3a798` · `--sheet-dim #8d9283` · `--sheet-beacon #ff6a44`.

### القواعد

- **Dark-first إلزامي:** كل الخلفيات الأساسية داكنة (أوبسيديان/فحم/أخضر داكن/عنابي/برونزي مدخّن) — ممنوع أي اتجاه فاتح.
- **إشارة واحدة فقط** لكل الموقع وكل الـCase Studies — مفيش accent لكل مشروع.
- ممنوع أصفر ليموني/نيون، بنفسجي/وردي AI-style، توهجات أو gradients زخرفية.
- ممنوع HEX/RGBA ملوّن خارج `tokens.css` (مسموح `rgba(0,0,0,…)` للظلال و`#000` في masks).
- أي نص ≥ AA على خلفيته (يُتحقق منه بـLighthouse).

## 5. الخطوط

| الدور | الخط |
| --- | --- |
| Latin Display | **Space Grotesk** (400–700) |
| Arabic Display | **Reem Kufi** (400–700) — عبر fallback في `--font-display` |
| Arabic/Latin Body | **IBM Plex Sans Arabic** (300–700) |
| Labels / Index / Meta / Code | **IBM Plex Mono** (400/500) |

- `--font-display: 'Space Grotesk', 'Reem Kufi', system-ui, sans-serif`
- `--font-body: 'IBM Plex Sans Arabic', system-ui, -apple-system, 'Segoe UI', sans-serif`
- `--font-mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, Consolas, monospace`
- العربي بلا `letter-spacing`، واللاتيني الكبير بتتبع سالب (`-0.03em` إلى `-0.055em`).
- `--leading-display`: 1.3 للعربي · 1.04 للإنجليزي.
- الميكرو-ليبلز المونو ≥ ~10px.

## 6. الأيقونات

- **أيقونات البراند الرسمية** من `react-icons/fa6` عبر `SocialIcon.tsx`: GitHub · Instagram · LinkedIn · X · YouTube · Telegram · WhatsApp · Envelope + fallback `FaLink`.
- **Lucide** للوظائف العامة فقط (أسهم، نسخ، ساعة، إرسال…).
- زخرفي: `aria-hidden="true"` + `focusable="false"`؛ زر أيقونة فقط له `aria-label`.

## 7. الحركة والعمق

- **Intro سينمائي:** ختم دائري بحلقة متقطعة وخط إشارة، كلمة FZA3HA بتتفكك وتتركب، boot log، شريط تقدّم، Skip وEnter. ≤ 2.5s (2.4s فعليًا)، مرة/جلسة، يتخطى مع Reduced Motion.
- **حقل الإشارة:** دوران بطيء، موجات، وميض خفيف للجزيئات، وتتبّع للمؤشر؛ يتوقف عند Reduced Motion أو تبويب مخفي.
- **Readout:** قفل النص عند تغيير المحطة (clip-path steps).
- **Dial:** خط إشارة يتمدد على الجزء النشط.
- مفيش مكتبة 3D ثقيلة: العمق عبر إسقاط 3D رياضي على Canvas 2D + CSS transforms.

## 8. الأسطح والحالات

- زوايا مقطوعة: `--r-xs 2` · `--r-sm 3` · `--r-md 4` · `--r-lg 6` · `--r-xl 10` · `--r-full 999px` للدوائر فقط.
- حدود 1px، إطارات مزدوجة للبلاتة، وعلامات ركن (corner ticks).
- الحالات: hover (إشارة/خلفية خفيفة)، focus-visible (outline جمرية 2px + offset 3px)، active، pending (dashed)، wip (نقطة مفرغة).
- أهداف اللمس ≥ 44×44px، والمنيو فول-سكرين مع Esc.
