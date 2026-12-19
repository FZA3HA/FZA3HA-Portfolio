# Telegram relay (server-side secrets)

الفورم في الموقع بيبعت رسائل تليجرام عبر Worker صغير بدل ما يبقى التوكن جوه الـJS bundle.

## ليه؟

أي متغير بيبدأ بـ`VITE_` أو أي كود JavaScript في الموقع العام **يعتبر عام**. التوكن القديم كان ظاهرًا في الحزمة وفي تاريخ الريبو، فالتصرف الصحيح هو:

1. **إبطال/تدوير التوكن** من BotFather (لازم صاحب البوت يعملها بنفسه — مفيش API لإبطال التوكن).
2. تشغيل الـWorker ده بالتوكن الجديد كـ**Secret على السيرفر**.
3. وضع رابط الـWorker في `VITE_TG_ENDPOINT` وقت البناء (الرابط نفسه مش سر).

## التشغيل

```bash
npm install -g wrangler     # أو npx wrangler
wrangler login
wrangler deploy            # من المجلد ده
wrangler secret put BOT_TOKEN
wrangler secret put CHAT_ID
wrangler secret put ALLOWED_ORIGIN   # https://fza3ha.github.io
```

بعد النشر، ضع الرابط في `.env` بالمشروع:

```
VITE_TG_ENDPOINT=https://fza3ha-telegram-relay.<account>.workers.dev
```

وبعدها `npm run build` → الفورم هيبعت عبر الـWorker. من غير الرابط، الفورم يرجع لـ`mailto` (فتح برنامج البريد) بشكل آمن.

## العقد (Contract)

`POST` JSON: `{ "name": "...", "email": "...", "message": "..." }`

- نجاح: `200 { "ok": true }`
- خطأ إدخال: `400 { "ok": false, "error": "required" | "json" }`
- فشل تليجرام: `502 { "ok": false, "error": "telegram" }`

الرسالة تُرسل نصًا عاديًا (بدون `parse_mode`) عشان أي محتوى يدخله الزائر يفضل خامل، وفي حدود 80/120/2000 حرف.
