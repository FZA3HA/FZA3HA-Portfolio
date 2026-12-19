# FZA3HA — Brand Guidelines

> الهوية البصرية v3.0: **Night Field** — محطة إشارة في حقل ليلي.
> فحم داكن دافئ، نص عظمي/طبشوري، وإشارة واحدة قرمزية محروقة (ember).
> هندسة معمارية (شبكة وأفق) + تحريري (فهرس وماستهد) + حدود حادة + حركة سينمائية.
> المصدر الفعلي للألوان والخطوط: `src/styles/tokens.css`.

## 1. الأساس

| العنصر | القيمة |
| --- | --- |
| Brand Name | FZA3HA |
| Professional Title | SOFTWARE ENGINEER (مهندس برمجيات) |
| Identity | **Night Field** |
| Personality | Architectural + Editorial + Technical |
| Atmosphere | Night ground / Chalk type / One ember signal |
| Typography | Syne + Reem Kufi (display) · IBM Plex Sans Arabic (body) · Space Mono (technical) |

## 2. الفكرة

FZA3HA = "فزاعة" — شكل بيقف في الحقل كإشارة. الموقع بيتعامل مع الهوية دي كمحطة إشارة ليلية:

- **الحقل:** خلفية داكنة فيها غبار نجوم إجرائي (canvas) بيتحرك بعمق وبطيء، وشبكة خطوط رأسية (4 أعمدة على الموبايل / 12 على الديسكتوب).
- **الإشارة:** لون واحد قرمزي محروق `--beacon` بيظهر في الأرقام، الحدود المحددة، الأزرار، والرموز الصغيرة — مش خلفية.
- **الفهرس:** كل قسم/مشروع له رقم، والميتا كلها بخط مونو.
- **الهيكل:** إطارات مستقيمة، زوايا شبه حادة، وحدود 1px — مفيش زجاج أو blur أو كروت مدوّرة.

## 3. اللوجو

- **المصدر الرسمي:** `public/logo/emblem.webp` + `public/logo/emblem-256.webp`.
- **قاعدة:** لا تتغيّر هوية اللوجو (لا إعادة رسم، لا قص، لا تدوير، لا إعادة تلوين، لا تمطيط، لا تحويل لشكل بيضاوي).
- **العرض:** `object-fit: contain` دائمًا داخل فريم/مساحة حماية.
- **الاستخدام:** Hero (بلاتة دائرية بإطارين + خط تقاطع)، Nav، Footer، Intro، 404، وOG image.
- **الاستبدال:** ممكن بنسخة أعلى جودة من نفس الهوية.

### Monogram & Favicon

- `public/favicon.svg` (خلفية `#0b0c0a` + ring `#23271f`) و`public/monogram.svg` (ring `#23271f`/`#191c17`).
- شكل المونوجرام الفضي محفوظ؛ الخلفية والحلقات فقط على التوكنز الجديدة.
- للفافيكون والـplaceholder للصور الناقصة فقط.

### Social Preview

- `public/og.jpg` — 1200×630، مولّدة من كارت HTML بالهوية الجديدة (Syne + Space Mono + الإشارة القرمزية + الشعار).

## 4. الألوان

### الأسطح

| Token | القيمة | الاستخدام |
| --- | --- | --- |
| `--void` | `#070806` | أعمق خلفية |
| `--ink` | `#0b0c0a` | خلفية الصفحة |
| `--ink-2` | `#121411` | أسطح/كروت |
| `--ink-3` | `#191c17` | أسطح مرتفعة/hover |
| `--ink-4` | `#23271f` | حدود داخلية/عمق |
| `--paper` | `#050604` | خلفية إطارات الصور |

### النص

| Token | القيمة | الاستخدام |
| --- | --- | --- |
| `--chalk` | `#ece8db` | النص الأساسي والعناوين |
| `--chalk-soft` | `#cfcabd` | نص ثانوي |
| `--muted` | `#a09b8c` | الفقرات |
| `--dim` | `#8a8577` | ليبلات وميتا |

### الإشارة (لون واحد فقط)

| Token | القيمة | الاستخدام |
| --- | --- | --- |
| `--beacon` | `#ff5c33` | الإشارة القرمزية: الأرقام، الأزرار، الحدود المختارة، الرموز |
| `--beacon-hover` | `#ff7a57` | hover |
| `--beacon-deep` | `#a6361a` | عمق |
| `--beacon-ink` | `#140a06` | النص فوق الإشارة |
| `--beacon-soft` | `rgba(255,92,51,.12)` | خلفيات خفيفة |
| `--beacon-faint` | `rgba(255,92,51,.05)` | لمحات |
| `--beacon-line` | `rgba(255,92,51,.45)` | حدود الإشارة |
| `--danger` | `#ff7a66` | حالات الخطأ فقط |

كل الشفافيات من قنوات `--ink-rgb`, `--chalk-rgb`, `--beacon-rgb`, `--beacon-deep-rgb`.

### الشيت المدخّن (ONE DENTAL LAB فقط)

سطح داكن مدخّن للشيت السريري — مفيش أي خلفية فاتحة كاتجاه أساسي:

`--sheet #16170f` · `--sheet-2 #1d1e15` · `--sheet-3 #101108` · `--sheet-ink #ece8db` · `--sheet-text #cfcabd` · `--sheet-muted #a8a394` · `--sheet-dim #918c7e` · `--sheet-beacon #ff6a44` (أدنى تباين نصي على السطح = 5.01:1).

### بيئات المشاريع الداكنة (Tonal environments)

كل Case يظل داكنًا لكنه يغيّر عائلة الأسطح لدرجة داكنة مختلفة، مع نفس النص العظمي ونفس الإشارة:

| الـCase | الأسطح |
| --- | --- |
| الرئيسية | فحم دافئ `--ink #0b0c0a` |
| skyV | أزرق ليلي `--ink-2 #0f1418` · `--ink-3 #141b20` |
| ONE DENTAL LAB | زيتوني مدخّن `--ink-2 #16170f` · `--ink-3 #1d1e15` |
| Wedding Invitation | عنابي داكن `--ink-2 #171112` · `--ink-3 #1e1517` |
| FZA3HA Imsakiyah | أخضر داكن `--ink-2 #0f1613` · `--ink-3 #141d19` |

### قواعد

- **Dark-first إلزامي:** كل الخلفيات الأساسية داكنة (فحم/أوبسيديان/أزرق ليلي/أخضر داكن/عنابي/برونزي مدخّن) — ممنوع أي خلفية فاتحة كاتجاه أساسي.
- **إشارة واحدة فقط** لكل الموقع وكل الـCase Studies. مفيش accent لكل مشروع/قسم.
- ممنوع أصفر ليموني/نيون، ممنوع بنفسجي/وردي AI-style، ممنوع توهجات أو gradients زخرفية.
- ممنوع HEX/RGBA ملوّن خارج `tokens.css` (مسموح `rgba(0,0,0,…)` للظلال و`#000` في masks).
- النص على الخلفية الداكنة ≥ AA في كل بيئة.

## 5. الخطوط

| الدور | الخط |
| --- | --- |
| Latin Display | **Syne** (400–800) |
| Arabic Display | **Reem Kufi** (400–700) — عبر fallback في `--font-display` |
| Body AR/Latin | **IBM Plex Sans Arabic** (300–700) |
| Labels / Index / Meta / Code | **Space Mono** (400/700, italic) |

- `--font-display: 'Syne', 'Reem Kufi', system-ui, sans-serif`
- `--font-body: 'IBM Plex Sans Arabic', system-ui, -apple-system, 'Segoe UI', sans-serif`
- `--font-mono: 'Space Mono', ui-monospace, SFMono-Regular, Consolas, monospace`
- العربي بلا `letter-spacing` (قاعدة `html[dir='rtl']`).
- العناوين اللاتينية الكبيرة بتتبع سالب (`-0.03em` إلى `-0.055em`).
- `--leading-display`: 1.32 للعربي · 1.02 للإنجليزي.
- الميكرو-ليبلز المونو ≥ ~10px.

## 6. الأيقونات

- **براند رسمي** من Font Awesome 6 عبر `react-icons/fa6` داخل `src/components/SocialIcon.tsx`: GitHub · Instagram · LinkedIn · X · YouTube · Telegram · WhatsApp · Envelope + fallback `FaLink`.
- **Lucide** للوظائف العامة فقط (أسهم، نسخ، إرسال، ساعة، تحميل…).
- أيقونات السوشيال الزخرفية: `aria-hidden="true"` + `focusable="false"`.
- ممنوع رسم أيقونات البراند يدويًا.

## 7. الحركة

- دخول تدريجي (fade + rise) للهيرو، Reveal خفيف للأقسام عبر Motion، Ticker مونو مستمر، دوران بطيء لحلقة الشعار (40s).
- Intro ≤ 2.5s (فعليًا 2.3s + 450ms خروج)، Skip، مرة/جلسة، يتخطى مع Reduced Motion.
- Hover: 2–4px + تغيير حدود/لون.
- كل الحركات تحترم `prefers-reduced-motion`؛ حقل الغبار يتوقف ويُرسم مرة واحدة.

## 8. الأسطح والاتجاه

- زوايا شبه حادة: `--r-xs 2` · `--r-sm 3` · `--r-md 4` · `--r-lg 6` · `--r-xl 10` · `--r-full 999px` (الدوائر فقط).
- حدود 1px + إطارات offset بدل الظلال الزجاجية.
- CSS منطقي للـRTL، والعربي افتراضي والإنجليزي عبر `/en`.
- أهداف اللمس ≥ 44×44px.
