# Pending Information — FZA3HA Portfolio 2.0

> معلومات ناقصة لا يمكن استنتاجها بأمان. لحد ما توصل، الموقع بيظهر بلوك "بيانات محتاجة" بدل التخمين.

## الهوية

- [ ] اللوجو الأصلي بجودة أعلى (PNG/SVG) — الحالي `emblem.webp` 512px تقريبًا.
- [ ] دومين مخصص (لو موجود) → تحديث OG/canonical/sitemap.

## المشاريع

| المشروع | الناقص |
| --- | --- |
| skyV | Challenges · لقطات شاشة إضافية |
| ONE DENTAL LABORATORY | Goal · Problem · Solution · Features · Challenges · صور أكبر |
| Wedding Invitation | Challenges · صور إضافية |
| FZA3HA Imsakiyah | Challenges · صور أوضح للنسختين |

- [ ] صور/لقطات شاشة إضافية لكل مشروع.
- [ ] روابط GitHub لباقي المشاريع اللي ليها repo (حاليًا skyV فقط).
- [ ] أي مشروع جديد يُضاف مستقبلًا عبر OpenCode (`add-project`) — أي معلومة غير مؤكدة تفضل Pending وتتسجل هنا.

## المهارات

- [ ] مراجعة قائمة المهارات الحالية.
- [ ] مستويات الخبرة الحقيقية (لو هتُعرض).

## التلجرام والأمان

- [x] اسم البوت والرابط الرسمي: `@FZA3HA_contact_bot` → `https://t.me/FZA3HA_contact_bot`.
- [x] **إزالة التوكن من الواجهة بالكامل:** `src/data/telegram.ts` اتحذف، والفورم بقى يرسل عبر Worker اختياري (`VITE_TG_ENDPOINT`) أو mailto. لا يوجد أي Secret في `VITE_` أو الـbundle.
- [x] **Worker جاهز في الكود:** `infra/telegram-worker/` (التوكن يُضبط كـSecret على السيرفر عبر `wrangler secret put`).
- [ ] **إبطال/تدوير التوكن القديم من BotFather** — لازم صاحب البوت يعملها؛ مفيش API لإبطال التوكن. التوكن القديم لسه موجود في تاريخ Git والحزمة المنشورة سابقًا، فالتدوير ضروري.
- [ ] نشر الـWorker فعليًا (يحتاج حساب Cloudflare) ثم `VITE_TG_ENDPOINT` في `.env` وإعادة البناء.

## الملف الشخصي

- [ ] صياغة موسّعة للاهتمامات والفلسفة والرؤية.
- [ ] روابط LinkedIn / X / YouTube / WhatsApp (فاضية حاليًا).
- [ ] الموقع الجغرافي (اختياري).

## النشر

- [x] الريبو: `https://github.com/FZA3HA/FZA3HA-Portfolio` (public).
- [x] GitHub Pages منشور: `https://fza3ha.github.io/FZA3HA-Portfolio/`.
- [ ] تجربة Social Preview بعد أي دومين نهائي.

## ملاحظات

- **SHADO** مستبعد بالكامل بطلب صاحب المشروع.
