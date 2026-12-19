# FZA3HA Portfolio 2.0 — Project Spec

> آخر تحديث: 2026-12-19 · الإصدار: v2.0 (هوية Instrument بإشارة قرمزية واحدة + اختبار شامل) · المشروع: `D:\Projects\FZA3HA-Portfolio`
> نتائج الاختبارات والقياسات الفعلية: `reports/TEST_REPORT.md`.

## 1. الهدف

بناء Personal Brand احترافي لـ **FZA3HA — Software Engineer** يعرض:

1. الهوية المهنية واللوجو الرسمي داخل هوية بصرية مستقلة (Instrument).
2. المشاريع بصورة احترافية (قائمة فهرس + Case Study مستقلة لكل مشروع).
3. طريقة التفكير وبناء المنتجات.
4. وسيلة تواصل واضحة للعملاء والفرص (إيميل + تليجرام + سوشيال).
5. أساس قابل للتوسّع بإضافة مشاريع جديدة عبر OpenCode فقط.
6. انطباع قوي من أول ثانية.

**مهم:** الموقع القديم `E:\مواقع\1212` يفضل زي ما هو تمامًا. المشروع ده مستقل بالكامل ولا يعدّل/ينقل/يحذف أي حاجة فيه (للقراءة فقط).

## 2. النطاق

### داخل النطاق (v2.0)

- Homepage: Instrument / About / Work / Expertise / Contact / Footer (بدون قسم رحلة ولا بديل ليها).
- صفحة Case Study مستقلة لكل مشروع (4 تصاميم مختلفة + `GenericCase` fallback لأي مشروع جديد) — كلها بإشارة قرمزية واحدة.
- دعم عربي (افتراضي) + إنجليزي مع RTL/LTR كامل.
- Intro قصير (2.3s) قابل للتخطي، مرة/جلسة.
- Dark mode فقط.
- SEO Metadata + Social Sharing Preview (`og.jpg` 1200×630) + Favicon + 404 مخصصة + Sitemap + robots.
- Responsive + Accessibility + Performance + أهداف لمس ≥ 44×44.
- إضافة المشاريع مستقبلًا عبر OpenCode فقط (Skill `add-project` + `docs/ADD_PROJECT.md`).
- اختبارات وحدة + بناء إنتاج + تجهيز نشر GitHub Pages.

### خارج النطاق (v2.0)

- Admin Dashboard أو Backend أو قاعدة بيانات أو CMS.
- AI Agent أو Chatbot داخل الموقع.
- نظام رفع/تخزين ملفات أو برامج.
- Experiments/Lab page.
- Light mode (عدا شيت Dental داخل الـCase).
- نظام تعليقات أو مدونة.
- Custom Cursor.
- قسم رحلة أو أي قسم بديل يحكي الرحلة.

## 3. الجمهور

- العملاء المحتملون والمتعاقدون.
- أصحاب المشاريع اللي بيدوّروا على مطوّر.
- المطوّرون والمجتمع التقني اللي بيتابعوا المشاريع.

## 4. المسارات

| AR (default) | EN | الوصف |
| --- | --- | --- |
| `/` | `/en` | الصفحة الرئيسية |
| `/projects/:slug` | `/en/projects/:slug` | Case Study |
| أي مسار غير معروف | — | صفحة 404 |

- **Basename في الإنتاج:** `/FZA3HA-Portfolio/` (GitHub Pages تحت اسم الريبو).
- **404 على GitHub Pages:** الـworkflow بينسخ `dist/index.html` إلى `dist/404.html` عشان الـSPA يشتغل على أي مسار.

## 5. الأقسام

1. **Instrument:** ماستهد `FZA3HA` في قراءة كبيرة، حقل إشارة تفاعلي (Canvas 3D مُسقط) بيتضبط بالمؤشر، تليمتري حيّة (FREQ/PHASE/AMP)، ومقياس ترددات (01–04 + تواصل) هو تنقل المشاريع الوحيد. اختيار محطة يفتح Project Signal View (بيانات المشروع + دراسة الحالة) أو قناة التواصل.
2. **About (01):** النبذة (3 فقرات)، جدول حقائق (اللغة الأساسية / التركيز / التوفر)، وسوشيال GitHub + Instagram (بدون زر Telegram هنا).
3. **Work (02):** عدّاد المشاريع (يتحدّث تلقائيًا)، قائمة `.project-list` بصفوف مرقّمة (رقم + ميتا + عنوان + وصف + تاجات + CTA + فريم مصغّر).
4. **Expertise (03):** 3 مجموعات مهارات في `.stack-board` بدون مستويات غير مؤكدة.
5. **Contact (04):** الإيميل + زر نسخ، كارت قناة تليجرام (`@FZA3HA_contact_bot`) بأيقونة `FaTelegram` الرسمية، وسوشيال GitHub + Instagram، وفورم (اسم + إيميل اختياري + رسالة) يرسل لـTelegram مع mailto fallback.
6. **Footer:** الشعار الرسمي، نبذة، أعمدة روابط (الأقسام + التواصل)، سوشيال، كلمة `FZA3HA` الضخمة، Back to Top، الحقوق.

**ترقيم الروابط في الـNav:** 01 نبذة · 02 أعمال · 03 خبرات · 04 تواصل.

## 6. المتطلبات الوظيفية

| ID | المتطلب | الحالة |
| --- | --- | --- |
| FR-01 | التنقل بين الأقسام من الـNav + منيو موبايل (Esc يقفل) | ✅ |
| FR-02 | تبديل اللغة مع الحفاظ على نفس الصفحة (`/` ↔ `/en`, `/projects/x` ↔ `/en/projects/x`) | ✅ |
| FR-03 | صفحة Case Study مستقلة لكل مشروع | ✅ |
| FR-04 | قائمة المشاريع تتحدّث تلقائيًا من `projects.ts` (العدد + الترتيب + Prev/Next) | ✅ |
| FR-05 | Intro ≤ 2.5s، Skippable، مرة/جلسة، يتخطى مع Reduced Motion | ✅ |
| FR-06 | نسخ الإيميل + فورم تواصل يرسل لـTelegram + mailto fallback + رابط تليجرام مباشر | ✅ |
| FR-07 | Prev/Next بين المشاريع | ✅ |
| FR-08 | صفحة 404 مخصصة بالشعار الرسمي | ✅ |
| FR-09 | بيانات ناقصة تظهر كـ Pending بدل اختلاقها | ✅ |
| FR-10 | Back to Top | ✅ |
| FR-11 | إرسال فورم التواصل عبر Worker اختياري (`VITE_TG_ENDPOINT`) مع `mailto` fallback — بدون أي توكن في الواجهة | ✅ يعمل — يحتاج نشر الـWorker |
| FR-14 | محرك إشارة تفاعلي (Canvas 3D) + تليمتري مشتقة + مقياس محطات | ✅ |
| FR-15 | Reduced Motion فعلي (إعداد النظام أو `?motion=reduce`) | ✅ |
| FR-12 | 4 تصاميم Case مختلفة + GenericCase لأي مشروع جديد | ✅ |
| FR-13 | فريم مصغّر لكل مشروع (`projectFrame()` في `projectStyle.ts`) — بدون accent لوني لكل مشروع | ✅ |
| FR-14 | أيقونات البراند الرسمية من `react-icons/fa6` عبر `SocialIcon` | ✅ |

## 7. المتطلبات غير الوظيفية

| ID | المتطلب | الهدف | القياس |
| --- | --- | --- | --- |
| NFR-01 | Accessibility | WCAG AA | Lighthouse = 100 (راجع TEST_REPORT) |
| NFR-02 | SEO | Metadata كاملة + canonical + sitemap + robots | Lighthouse = 100 |
| NFR-03 | Best Practices | — | Lighthouse = 100 |
| NFR-04 | الأداء | فتح سريع، صور lazy، حزمة خفيفة | حجم البناء في TEST_REPORT |
| NFR-05 | Reduced Motion | كل الحركات تتوقف/تختصر | مدعوم في CSS + Intro |
| NFR-06 | Responsive | 320–430 موبايل · 768 · 1300+ بصفر overflow | فحص viewport فعلي (iframe harness) |
| NFR-07 | RTL/LTR | كامل بدون كسر | فحص يدوي في الاتجاهين |
| NFR-08 | أمان | روابط خارجية `rel="noopener noreferrer"` · نص الرسالة plain بدون `parse_mode` · honeypot · توكن التواصل العام موثّق ومحدود ببوت التواصل فقط | مراجعة كود + توثيق المخاطر |
| NFR-09 | الصدق | صفر بيانات مخترعة | مراجعة + اختبارات |
| NFR-10 | أهداف اللمس | ≥ 44×44px | قياس DOM على كل الصفحات (TEST_REPORT) |

## 8. القرارات المقفولة

| # | القرار |
| --- | --- |
| 1 | اللوجو الرسمي `public/logo/emblem.webp` — يُعرض `object-fit: contain` بدون قص/تمطيط/إعادة رسم — قابل للاستبدال بنسخة أعلى جودة |
| 2 | Monogram مشتق للفافيكون والـplaceholder فقط؛ النافبار والفوتر والهيرو و404 بيعرضوا الشعار الرسمي |
| 3 | المشاريع: skyV · ONE DENTAL LABORATORY · Wedding Invitation · FZA3HA Imsakiyah (Full + Lite كمشروع واحد) |
| 4 | Hybrid: Homepage + Case Study مستقلة لكل مشروع |
| 5 | Intro ≤ 2.5s · Skippable · مرة/جلسة |
| 6 | Dark mode فقط |
| 7 | العربية افتراضي + English Toggle + RTL/LTR |
| 8 | لا Experiments/Lab |
| 9 | Data files فقط — بدون Admin Dashboard |
| 10 | المشروع في `D:\Projects\FZA3HA-Portfolio` |
| 11 | SHADO مستبعد تمامًا بطلب صاحب المشروع |
| 12 | هوية v2.0: **Instrument** — فحمي دافئ `#070a09` + عظمي `#e8e4d8` + **إشارة قرمزية واحدة `#ff5c33`** لكل الموقع والـCase Studies (بدون accent لكل مشروع) |
| 13 | لا Custom Cursor — المؤشر الأصلي فقط |
| 14 | إضافة المشاريع مستقبلًا عبر OpenCode فقط — لا AI Agent/Chatbot/CMS/Backend ولا نظام تخزين |
| 15 | تليجرام: الرابط الرسمي المتحقق منه `https://t.me/FZA3HA_contact_bot` (`@FZA3HA_contact_bot`) |
| 16 | فورم التواصل: Worker اختياري عبر `VITE_TG_ENDPOINT` (التوكن يبقى Secret على السيرفر في `infra/telegram-worker`)، و`mailto` fallback. ممنوع أي Secret في `VITE_` أو كود الواجهة |
| 17 | لا كتابة على `C:` نهائيًا |
| 18 | قسم الرحلة محذوف نهائيًا ولا يوجد قسم بديل يحكيه |
| 19 | أيقونات البراند الرسمية من `react-icons/fa6` عبر `SocialIcon` — Lucide للوظائف العامة فقط |
| 20 | الشيت المدخّن (`--sheet`) خاص بـONE DENTAL LAB فقط ويستخدم توكنز `tokens.css` — وكل الـCases في بيئات داكنة متدرجة (أزرق ليلي/زيتوني/عنابي/أخضر داكن) بدون أي خلفية فاتحة كاتجاه أساسي |

## 9. نموذج البيانات

```ts
// src/data/site.ts
site {
  brand; role: Localized; tagline: Localized; bio: Localized[];
  availability: Localized; email; telegram: { handle; url };
  focus: string[]; facts: Fact[]; socials: Social[]; skills: SkillGroup[];
}

// src/data/projects.ts
Project {
  slug: string; name: string; kind: Localized; category: 'app'|'web'|'ai';
  year: string; status: 'live'|'wip'; summary: Localized; image: string;
  tags: string[]; links: ProjectLink[];
  caseStudy: {
    overview, goal, problem, solution, features, challenges: Localized[];
    technologies: string[]; screenshots: Screenshot[];
  }
}
```

- كل نص واجهة `{ ar, en }`.
- أي حقل غير مؤكد = مصفوفة/نص فاضي → يظهر بلوك "بيانات لسه محتاجة" (`Pending`) في الواجهة.
- `src/lib/projectStyle.ts` يحتوي `projectFrame(slug, category)` فقط (شكل الفريم المصغّر) — بدون أي ألوان.
- لا يوجد أي ملف بيحمل توكن/سر: الفورم يقرأ `VITE_TG_ENDPOINT` (رابط عام) فقط.

## 10. إضافة المشاريع

- عبر OpenCode فقط: Skill `.opencode/skills/add-project/SKILL.md` + الدليل `docs/ADD_PROJECT.md`.
- موقع: فحص الرابط والمحتوى والتصميم والوظائف → جدول معلومات بند بند → موافقة/رفض/تعديل → إضافة.
- برنامج/ديسكتوب: رابط تحميل رسمي → فحص سلامة (Hash/توقيع/فحص فيروسات) → موافقة صريحة → تجربة آمنة → استخراج المؤكد فقط → نفس نظام الموافقة → إضافة الرابط الرسمي فقط (بدون رفع أو تخزين ملفات).

## 11. النشر

- GitHub Pages عبر GitHub Actions (`.github/workflows/deploy.yml`).
- Repo المتوقع: `FZA3HA-Portfolio` → `https://fza3ha.github.io/FZA3HA-Portfolio/`.
- **لم يتم النشر** أثناء التنفيذ: مفيش صلاحيات/ريموت متاحة، والنشر قرار خارجي نهائي.
- لو اسم الريبو اتغيّر: تعديل `vite.config.ts` (base) + `index.html` (og:image/sitemap) + `sitemap.xml` + `robots.txt`.

## 12. تعريف الإنجاز (DoD) لـ v2.0

- [x] يبني بدون أخطاء Types.
- [x] اختبارات وحدة ناجحة.
- [x] كل الصفحات تفتح بدون Console errors.
- [x] العربي والإنجليزي والاتجاهين شغالين.
- [x] Responsive على 320/360/375/390/430 موبايل + 768 + ديسكتوب بصفر overflow.
- [x] هوية موحّدة بإشارة قرمزية واحدة + أيقونات براند رسمية + OG/favicon محدّثين.
- [x] Docs + Skills + Reports محدّثة بالهوية النهائية.
- [ ] نشر فعلي على GitHub Pages (محتاج ريبو وصلاحيات).
- [ ] بيانات المحتوى الناقصة (راجع `reports/PENDING_INFORMATION.md`).
- [ ] Worker لتليجرام (`VITE_TG_ENDPOINT`) + تدوير توكن بوت التواصل (راجع `PENDING_INFORMATION.md`).
