import type { Fact, SkillGroup, Social } from './types';

/**
 * Profile content.
 * Source: confirmed data from the previous FZA3HA site (site.json).
 * Every URL here was verified against a real, reachable page:
 *   - Telegram bot: https://t.me/FZA3HA_contact_bot (old site's worker README + t.me page).
 * Social entries with no verified URL are intentionally kept out of the UI.
 */
export const site = {
  brand: 'FZA3HA',
  role: { ar: 'مهندس برمجيات', en: 'Software Engineer' },
  tagline: {
    ar: 'بحوّل الشغل المتكرر لأدوات بتشتغل لوحدها، والأفكار لصفحات بتفتح في ثانية.',
    en: 'I turn repetitive work into tools that run themselves, and ideas into pages that load in a second.',
  },
  bio: {
    ar: [
      'أنا FZA3HA، مطور بايثون. بحب أفهم المشكلة من جذورها، وبعدها أكتب أقل كود ممكن يحلها بأحسن شكل.',
      'شغلي بين الأدوات اللي بتسهّل اليوم، والسكربتات اللي بتوفّر وقت، والمواقع اللي بتوصّل الفكرة بسرعة وبشكل نظيف.',
      'هنا بتلاقي كل حاجة بعملها — البرامج، المواقع، واللينكات — وبتتحدّث باستمرار.',
    ],
    en: [
      "I'm FZA3HA, a Python developer. I like to understand a problem at its roots, then write the smallest amount of code that solves it properly.",
      'My work sits between tools that make the day easier, scripts that save time, and websites that deliver an idea quickly and cleanly.',
      'This is where everything I build lives — programs, websites and links — and it keeps growing.',
    ],
  },
  availability: { ar: 'متاح لمشاريع جديدة', en: 'Available for new projects' },
  email: 'fza3ha10@gmail.com',
  /** Verified from the old site's Telegram worker README + the live t.me page. */
  telegram: {
    handle: '@FZA3HA_contact_bot',
    url: 'https://t.me/FZA3HA_contact_bot',
  },
  focus: ['Python', 'Automation', 'Web', 'Bots', 'Data', 'CLI'],
  facts: [
    {
      label: { ar: 'اللغة الأساسية', en: 'Main language' },
      value: { ar: 'Python', en: 'Python' },
    },
    {
      label: { ar: 'التركيز', en: 'Focus' },
      value: { ar: 'أدوات، أتمتة، ويب', en: 'Tools, automation, web' },
    },
    {
      label: { ar: 'التوفر', en: 'Availability' },
      value: { ar: 'مفتوح للتعاون', en: 'Open to collaborate' },
    },
  ] satisfies Fact[],
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/FZA3HA',
      icon: 'github',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/fza_3_ha/',
      icon: 'instagram',
    },
  ] satisfies Social[],
  /**
   * Skills as they exist today. No proficiency levels are shown:
   * levels are not confirmed and must not be assumed.
   */
  skills: [
    {
      group: { ar: 'لغات', en: 'Languages' },
      items: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS'],
    },
    {
      group: { ar: 'أدوات ومكتبات', en: 'Frameworks & libraries' },
      items: ['FastAPI', 'Django', 'Flask', 'Pandas', 'Selenium', 'Playwright', 'Pillow', 'Requests'],
    },
    {
      group: { ar: 'بيئة العمل', en: 'Environment' },
      items: ['Git', 'GitHub Actions', 'Linux', 'Docker', 'VS Code', 'Figma'],
    },
  ] satisfies SkillGroup[],
} as const;
