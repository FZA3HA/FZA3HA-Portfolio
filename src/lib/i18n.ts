import type { Lang, Localized, ProjectCategory } from '../data/types';

/**
 * UI strings. One flat dictionary, typed by key, so a missing
 * translation is a TypeScript error instead of a runtime gap.
 */
const strings = {
  'nav.about': { ar: 'نبذة', en: 'About' },
  'nav.work': { ar: 'أعمال', en: 'Work' },
  'nav.expertise': { ar: 'خبرات', en: 'Expertise' },
  'nav.contact': { ar: 'تواصل', en: 'Contact' },
  'nav.menu': { ar: 'القائمة', en: 'Menu' },
  'nav.close': { ar: 'اقفل', en: 'Close' },

  'a11y.skip': { ar: 'تخطّي للمحتوى', en: 'Skip to content' },

  'hero.ctaWork': { ar: 'اتفرج على شغلي', en: 'Explore my work' },
  'hero.ctaContact': { ar: 'كلّمني', en: 'Contact' },
  'hero.scroll': { ar: 'انزل تحت', en: 'Scroll' },
  'hero.emblemCaption': { ar: 'الشعار الرسمي', en: 'Official emblem' },
  'hero.roleTech': { ar: 'أدوات · أتمتة · ويب', en: 'Tools · Automation · Web' },

  'instrument.stations': { ar: 'محطات الإشارة', en: 'Signal stations' },
  'instrument.standby': { ar: 'استعداد', en: 'Standby' },
  'instrument.standbySummary': {
    ar: 'جهاز الإشارة جاهز. اختر ترددًا من المقياس بالأسفل عشان تضبط المحطة، أو حرّك المؤشر جوه الحقل.',
    en: 'The signal instrument is ready. Tune a station on the scale below, or move the pointer inside the field.',
  },
  'instrument.dialHint': { ar: '1–4 تردد · C تواصل · ESC استعداد', en: '1–4 TUNE · C CONTACT · ESC STANDBY' },
  'instrument.live': { ar: 'حقل حي', en: 'Live field' },
  'instrument.tuneOut': { ar: 'خروج من التردد', en: 'Tune out' },
  'instrument.pointerHint': { ar: 'حرّك المؤشر لضبط الحقل', en: 'Move the pointer to tune the field' },

  'about.eyebrow': { ar: 'من أنا', en: 'About me' },
  'about.title': { ar: 'مطوّر بيبني أدوات بتوفّر وقت', en: 'A developer who builds time-saving tools' },

  'work.eyebrow': { ar: 'أعمالي', en: 'Selected work' },
  'work.title': { ar: 'مشاريع بنيتها وحلّت مشكلة', en: 'Projects I built to solve something' },
  'work.lead': {
    ar: 'كل مشروع وراه مشكلة حقيقية — افتح دراسة الحالة تشوف المشكلة والحل والتقنيات.',
    en: 'Every project starts from a real problem — open a case study for the problem, the solution and the stack.',
  },
  'work.cat.app': { ar: 'تطبيقات', en: 'Apps' },
  'work.cat.web': { ar: 'مواقع ويب', en: 'Web' },
  'work.cat.ai': { ar: 'ذكاء اصطناعي', en: 'AI' },
  'work.caseStudy': { ar: 'دراسة الحالة', en: 'Case study' },
  'work.status.live': { ar: 'منشور', en: 'Live' },
  'work.status.wip': { ar: 'قيد التطوير', en: 'In development' },
  'work.count': { ar: 'مشاريع', en: 'projects' },

  'expertise.eyebrow': { ar: 'الخبرات', en: 'Expertise' },
  'expertise.title': { ar: 'الأدوات اللي بشتغل بيها', en: 'The tools I work with' },
  'expertise.lead': {
    ar: 'المهارات مجمّعة حسب المجال. مفيش مستويات معروضة لحد ما تتأكد.',
    en: 'Skills grouped by area. No proficiency levels are shown until they are confirmed.',
  },

  'contact.eyebrow': { ar: 'تواصل', en: 'Contact' },
  'contact.title': { ar: 'عندك فكرة أو مشروع؟', en: 'Got an idea or a project?' },
  'contact.lead': {
    ar: 'ابعتلي رسالة على تليجرام أو بالإيميل، وهرد عليك في أقرب وقت.',
    en: 'Message me on Telegram or by email and I will get back to you as soon as I can.',
  },
  'contact.email': { ar: 'الإيميل', en: 'Email' },
  'contact.telegram': { ar: 'تليجرام (الأسرع)', en: 'Telegram (fastest)' },
  'contact.copy': { ar: 'انسخ الإيميل', en: 'Copy email' },
  'contact.copied': { ar: 'اتنسخ', en: 'Copied' },
  'contact.formTitle': { ar: 'أو ابعت رسالة من هنا', en: 'Or send a message from here' },
  'contact.formName': { ar: 'اسمك', en: 'Your name' },
  'contact.formEmail': { ar: 'إيميلك (اختياري)', en: 'Your email (optional)' },
  'contact.formMessage': { ar: 'رسالتك', en: 'Your message' },
  'contact.formSend': { ar: 'ابعت الرسالة', en: 'Send message' },
  'contact.sending': { ar: 'بيتبعت…', en: 'Sending…' },
  'contact.sent': {
    ar: 'وصلت الرسالة — هرد عليك في أقرب وقت.',
    en: 'Message sent — I will get back to you soon.',
  },
  'contact.error': {
    ar: 'مقدرتش أبعت الرسالة. جرّب تاني أو ابعتني على الإيميل.',
    en: "Couldn't send the message. Try again or email me.",
  },
  'contact.mailtoInstead': { ar: 'أو ابعت بالإيميل', en: 'Or send by email' },
  'contact.formHint': {
    ar: 'الرسالة بتوصلني على تليجرام على طول.',
    en: 'Your message goes straight to my Telegram.',
  },
  'contact.formHintMail': {
    ar: 'الفورم بيفتح برنامج البريد عندك والرسالة جاهزة.',
    en: 'The form opens your email app with the message ready.',
  },
  'contact.socials': { ar: 'السوشيال', en: 'Socials' },

  'footer.rights': { ar: 'كل الحقوق محفوظة', en: 'All rights reserved' },
  'footer.backToTop': { ar: 'ارجع لفوق', en: 'Back to top' },
  'footer.nav': { ar: 'الأقسام', en: 'Sections' },
  'footer.contact': { ar: 'تواصل', en: 'Contact' },

  'project.back': { ar: 'كل المشاريع', en: 'All projects' },
  'project.open': { ar: 'افتح', en: 'Open' },
  'project.overview': { ar: 'نظرة عامة', en: 'Overview' },
  'project.goal': { ar: 'هدف المشروع', en: 'Project goal' },
  'project.problem': { ar: 'المشكلة', en: 'Problem' },
  'project.solution': { ar: 'الحل', en: 'Solution' },
  'project.features': { ar: 'المميزات', en: 'Features' },
  'project.technologies': { ar: 'التقنيات', en: 'Technologies' },
  'project.screenshots': { ar: 'صور من المشروع', en: 'Screenshots' },
  'project.challenges': { ar: 'التحديات', en: 'Challenges' },
  'project.links': { ar: 'روابط', en: 'Links' },
  'project.pendingTitle': { ar: 'بيانات لسه محتاجة', en: 'Pending data' },
  'project.pendingBody': {
    ar: 'المعلومة دي مش مؤكدة بعد، فمش هتتكتب تخمين.',
    en: 'This information is not confirmed yet, so it will not be guessed.',
  },
  'project.prev': { ar: 'المشروع السابق', en: 'Previous project' },
  'project.next': { ar: 'المشروع التالي', en: 'Next project' },

  'notFound.eyebrow': { ar: 'خطأ 404', en: 'Error 404' },
  'notFound.title': { ar: 'الصفحة دي مش موجودة', en: 'This page does not exist' },
  'notFound.body': { ar: 'يمكن الرابط قديم أو اتكتب غلط.', en: 'The link may be old or mistyped.' },
  'notFound.cta': { ar: 'ارجع للرئيسية', en: 'Back home' },

  'lang.switch': { ar: 'English', en: 'العربية' },
  'lang.switchLabel': { ar: 'بدّل اللغة', en: 'Switch language' },

  'meta.title': { ar: 'FZA3HA | مهندس برمجيات', en: 'FZA3HA | Software Engineer' },
  'meta.desc': {
    ar: 'FZA3HA — مهندس برمجيات. أدوات بايثون، أتمتة، بوتات، ومواقع ويب. شوف البرامج والمواقع اللي بناها.',
    en: 'FZA3HA — Software Engineer. Python tools, automation, bots and web. See the programs and websites he builds.',
  },

  'intro.enter': { ar: 'ادخل الحقل', en: 'Enter the field' },
  'intro.skip': { ar: 'تخطّي', en: 'Skip' },
} satisfies Record<string, Localized>;

export type StringKey = keyof typeof strings;

export function t(lang: Lang, key: StringKey): string {
  return strings[key][lang];
}

/** Pick the right side of a bilingual value. */
export function pick(value: Localized, lang: Lang): string {
  return value[lang];
}

export const categoryKeys: Record<ProjectCategory, StringKey> = {
  app: 'work.cat.app',
  web: 'work.cat.web',
  ai: 'work.cat.ai',
};
