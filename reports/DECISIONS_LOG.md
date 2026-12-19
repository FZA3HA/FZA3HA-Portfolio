# Decisions Log — FZA3HA Portfolio 2.0

> كل قرار فرعي اتخذته أثناء التنفيذ، وسببه.

## قرارات المستخدم (مقفولة)

1. اللوجو الرسمي = `public/logo/emblem.webp` (منسوخ من القديم) — يُعرض كما هو بدون قص/تمطيط/إعادة رسم، وقابل للاستبدال بنسخة أعلى جودة.
2. Monogram مشتق للفافيكون والـplaceholder فقط؛ النافبار والفوتر والهيرو و404 يعرضون الشعار الرسمي.
3. المشاريع: skyV · ONE DENTAL LABORATORY · Wedding Invitation · FZA3HA Imsakiyah (Full + Lite كمشروع واحد).
4. Hybrid: Homepage + Case Study مستقلة لكل مشروع.
5. Intro ≤ 2.5s، Skippable، مرة/جلسة.
6. Dark mode فقط.
7. العربية افتراضي + English Toggle + RTL/LTR.
8. لا Experiments/Lab.
9. Data files فقط بدون Admin Dashboard.
10. المشروع في `D:\Projects\FZA3HA-Portfolio` والقديم `E:\مواقع\1212` للقراءة فقط.
11. **SHADO مستبعد بالكامل** بطلب المستخدم الصريح.
12. **هوية Signal Index** (فحمي داكن دافئ + عظمي + نحاسي، فهرسة وإطارات صلبة) — مستقلة تمامًا عن هوية v1.
13. **لا Custom Cursor** — المؤشر الأصلي فقط.
14. **إضافة المشاريع مستقبلًا عبر OpenCode فقط** — ممنوع AI Agent/Chatbot/CMS/Backend أو نظام تخزين ملفات.
15. **تليجرام:** الرابط الرسمي المتحقق منه فقط `https://t.me/FZA3HA_contact_bot` — ممنوع اختراع رابط أو إنشاء بوت جديد.
16. **ممنوع أي كتابة على `C:`** — كل الملفات على `D:`/`E:` فقط.
17. كل معلومة عن مشروع تُعرض بند بند للموافقة/الرفض/التعديل قبل إضافتها — وممنوع التخمين.
18. **نظام ألوان موحّد:** إشارة نحاسية واحدة `#d3a16c` لكل الموقع والـCase Studies — ممنوع accent لكل مشروع/قسم، وممنوع أصفر ليموني/نيون، وممنوع gradients/توهجات مبالغة.
19. **أيقونات البراند الرسمية** إلزامية (GitHub/Instagram/Telegram/…) بدل الرسم اليدوي أو أيقونات عامة.
20. **الموبايل أولوية:** اختبار 320/360/375/390/430 بدون overflow/تراكب/صور مشوهة/نصوص دقيقة، وأهداف لمس مناسبة.
21. **قسم الرحلة محذوف نهائيًا** ولا يوجد قسم بديل يحكيه.

## قرارات تقنية اتخذت أثناء التنفيذ

| القرار | السبب |
| --- | --- |
| `base: '/FZA3HA-Portfolio/'` في الإنتاج فقط | GitHub Pages يخدم المشروع تحت مسار اسم الريبو؛ التطوير يفضل على `/` |
| `BrowserRouter basename = BASE_URL` | نفس منطق المسار في Vite والراوتر |
| `404.html` = نسخة `index.html` (محليًا وفي الـworkflow) | GitHub Pages مفيهاش SPA fallback |
| اللغة من الـURL مش من localStorage | روابط قابلة للمشاركة + SEO مستقل لكل لغة |
| قاموس i18n خاص Type-safe بدل مكتبة | المحتاج بسيط، والمكتبات هتضيف وزن بدون فايدة |
| الداتا TypeScript مش JSON | تحقق أثناء البناء + autocomplete |
| `asset()` تحل مسارات public مع الـbase | عشان الصور تفتح تحت الـsub-path |
| بلوكات Pending للمحتوى الناقص | احترام قاعدة عدم اختراع المعلومات |
| توكنز Signal Index v2: `--ink #0f0e0c` · `--bone #f2eee3` · `--signal #d3a16c` + قنوات RGB للشفافيات | لوحة موحّدة دافئة منخفضة التشبّع؛ كل الشفافيات تُبنى من القنوات بدون HEX عشوائي |
| إلغاء متغيّرات الإشارة القديمة وأي accent لكل مشروع نهائيًا | إشارة واحدة فقط؛ التمييز بين المشاريع بالتايبوغرافي/التكوين/الفريم |
| `src/lib/projectStyle.ts` = `projectFrame` فقط (`app` / `browser` / `phone` / `dual`) | تبسيط: مفيش ألوان لكل مشروع، والفريم فقط هو المتغيّر |
| 4 تصاميم Case مستقلة (`.sky`, `.dental`, `.wedding`, `.ims`) + `GenericCase` — كلها بالنحاسي الواحد | كل مشروع بتجربة تناسب عالمه وتلتزم بنفس الهوية؛ أي مشروع جديد يشتغل تلقائيًا بـ9 أقسام مرقّمة |
| الشيت الفاتح `--sheet*` خاص بـDental فقط | تنويع بصري للـCase بدون كسر الهوية الداكنة؛ تحسين `--sheet-dim` لـ`#666155` (تباين 4.78:1) |
| تنظيف الجراديانت/التوهجات من تصاميم skyV/ims/wedding (زخرفة نحاسية صلبة) | تقليل الضجيج البصري والالتزام بقاعدة عدم المبالغة |
| أيقونات البراند الرسمية من `react-icons/fa6` عبر `SocialIcon.tsx` + fallback `FaLink` | الحصول على شعارات المنصات الرسمية بدل الرسم اليدوي؛ `aria-hidden` + `focusable="false"` |
| كارت قناة تليجرام في Contact بأيقونة `FaTelegram` | توحيد أيقونة القناة مع السوشيال الرسمية |
| حذف زر تليجرام من About وقصر السوشيال على GitHub + Instagram | تنظيف التكرار: التلجرام له كارت قناة واضح في Contact + رابط في الفوتر |
| `favicon.svg` (`#0f0e0c` + ring `#2a2721`) و`monogram.svg` (ring `#2a2721`/`#1d1b17`) | مطابقة الهوية الجديدة مع الحفاظ على شكل المونوجرام الفضي |
| `og.jpg` 1200×630 مولّدة من كارت HTML بالهوية النحاسية | Social preview مطابق للهوية |
| `theme-color #0f0e0c` في `index.html` | تطابق لون الخلفية الفعلي |
| نظام خطوط مطابق للموقع القديم: Caveat (خط اليد للاتيني) + Alexandria (عربي Display) + IBM Plex Sans Arabic (نص) + Space Grotesk / JetBrains Mono (احتياطي تقني) | طلب المستخدم: نفس شكل الخط بتاع الموقع القديم؛ الخط المكسور للاتيني والعربي واضح للعربي |
| رقم قسم/مشروع تلقائي من البيانات | `Work.tsx` يحسب `projects.length` والـ`ProjectCard` ياخد index + 1 |
| حذف الـCustom Cursor | المؤشر الأصلي فقط — أبسط وأأمن |
| Intro في `sessionStorage` (2.3s) وبيتخطى مع Reduced Motion | مرة واحدة لكل جلسة + احترام تفضيل المستخدم |
| Reveal خفيف بـMotion + CSS hover transitions | حركة تخدم التراتب وتوقف مع `prefers-reduced-motion` |
| Ticker نحاسي ببيانات مؤكدة فقط (`focus` + `skills`) | إشارة بصرية مميزة بدون أي ادعاءات مخترعة |
| النافبار/الفوتر/الهيرو/404 يعرضون `emblem.webp` مع `object-fit: contain` | الحفاظ على الشعار الرسمي كما هو |
| فورم التواصل: إرسال مباشر لـTelegram Bot API ببيانات `src/data/telegram.ts` + Worker اختياري `VITE_TG_ENDPOINT` + mailto fallback | يشتغل فورًا على استضافة ثابتة؛ الـWorker هو الخيار المفضّل أمنيًا (التوكن بره الـbundle) |
| Telegram plain text بدون `parse_mode` + honeypot `company` + حدود 80/120/2000 | المحتوى المدخل يفضل خامل + تقليل السبام |
| أيقونات كروت القنوات: GitHub/Instagram بـ`fa6` الرسمية والروابط تفتح خارجيًا بـ`rel="noopener noreferrer"` | أمان ووضوح |
| أهداف اللمس: `.menu-btn 44×44` · `.lang-toggle` 44 · `.to-top` 44 · `.project-back` 44 · `.contact__email`/`.copy-btn`/`.social-btn` 44 · `.footer-col a` 44×44 · `.dental-index a` 44 · `.ims-build__body a` 44 | تحقيق حد 44px على الموبايل |
| رفع الميكرو-تايبوغرافي: `frame__title 0.66rem`، عناوين نوافذ الفريم 0.64rem، ليبلات الحقول 0.72rem، `hero__caption` 0.68rem | إزالة أي نص أقل من 9.5px على الموبايل (أصغر عنصر ≈ 10.2px) |
| إصلاح Lighthouse: إزالة `aria-label` المخالف من رابط البراند + رسم كلمة الفوتر الضخمة بـCSS `::before` داخل حاوية `aria-hidden` | إزالة `label-content-name-mismatch` و`color-contrast` → Accessibility 100 |
| اختبار الموبايل عبر iframe harness مؤقت (320–430) + حذفه بعد الاختبار | فحص حقيقي للعروض الصغيرة بدون تغيير إعدادات المتصفح أو ترك ملفات مؤقتة |
| Lighthouse عبر أدوات المتصفح على Production preview | الرئيسية AR/EN + Case = 100 في Accessibility/Best Practices/SEO |
| Skill `add-project` + `docs/ADD_PROJECT.md` | إضافة المشاريع مستقبلًا باحتراف وموافقات بند بند وأمان كامل |
| `npm install` بـ`D:\Tools\node` على الـPATH | Node مش على PATH الافتراضي في الجهاز |
| موقع 2.0 منفصل في `D:\Projects\FZA3HA-Portfolio` | تطبيقًا لقاعدة التخزين وطلب عدم لمس القديم |
