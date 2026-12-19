import type { Project } from './types';

/**
 * Projects.
 *
 * Confirmed content comes from the previous site's programs/sites data.
 * Missing case-study details stay empty and are rendered as
 * "pending data" blocks instead of being invented.
 */
export const projects: Project[] = [
  {
    slug: 'skyv',
    name: 'skyV',
    kind: { ar: 'تطبيق ويندوز', en: 'Windows Application' },
    category: 'app',
    year: '2026',
    status: 'live',
    summary: {
      ar: 'برامج التحميل مليانة إعلانات — ده تطبيق ويندوز بـ Python بيحمّل من ١٠٠٠+ موقع ويحوّل MP3 بوسوم وغلاف أوتوماتيك. خطوة واحدة، بدون إعلانات.',
      en: 'Downloaders are full of ads — this Windows app pulls from 1000+ sites and exports tagged MP3s in one step, with no ads.',
    },
    image: '/projects/skyv.jpg',
    tags: ['Python', 'Tkinter', 'yt-dlp', 'Windows'],
    links: [
      { label: { ar: 'آخر إصدار', en: 'Latest release' }, url: 'https://github.com/FZA3HA/skyV/releases/latest', kind: 'download' },
      { label: { ar: 'GitHub', en: 'GitHub' }, url: 'https://github.com/FZA3HA/skyV', kind: 'repo' },
    ],
    caseStudy: {
      overview: [
        {
          ar: 'تطبيق ويندوز لتحميل ملفات الوسائط وتحويلها، مبني بـ Python بواجهة Tkinter.',
          en: 'A Windows app for downloading and converting media, built in Python with a Tkinter interface.',
        },
      ],
      goal: [
        {
          ar: 'تحميل وتحويل الوسائط في خطوة واحدة، من غير إعلانات.',
          en: 'Download and convert media in one step, without ads.',
        },
      ],
      problem: [
        {
          ar: 'برامج التحميل مليانة إعلانات.',
          en: 'Downloader programs are full of ads.',
        },
      ],
      solution: [
        {
          ar: 'تطبيق ويندوز بـ Python بيحمّل من ١٠٠٠+ موقع ويحوّل MP3 بوسوم وغلاف أوتوماتيك.',
          en: 'A Python Windows app that pulls from 1000+ sites and exports tagged MP3s with automatic cover art.',
        },
      ],
      features: [
        { ar: 'تحميل من أكثر من ١٠٠٠ موقع', en: 'Downloads from 1000+ sites' },
        { ar: 'تحويل إلى MP3 بوسوم وغلاف أوتوماتيك', en: 'MP3 export with automatic tags and cover art' },
        { ar: 'بدون إعلانات', en: 'No ads' },
        { ar: 'واجهة ويندوز', en: 'Windows interface' },
      ],
      technologies: ['Python', 'Tkinter', 'yt-dlp', 'Windows'],
      screenshots: [
        {
          src: '/projects/skyv.jpg',
          alt: { ar: 'واجهة تطبيق skyV', en: 'skyV application interface' },
        },
      ],
      challenges: [],
    },
  },
  {
    slug: 'one-dental-lab',
    name: 'ONE DENTAL LABORATORY',
    kind: { ar: 'موقع أعمال', en: 'Business Website' },
    category: 'web',
    year: '2026',
    status: 'live',
    summary: {
      ar: 'معمل أسنان لطلبات الأطباء والعيادات.',
      en: 'Dental laboratory for dentists and clinics.',
    },
    image: '/projects/one-dental-lab.jpg',
    tags: ['Dental', 'Web'],
    links: [
      { label: { ar: 'زيارة الموقع', en: 'Visit site' }, url: 'https://fza3ha.github.io/one-dental-lab/', kind: 'live' },
    ],
    caseStudy: {
      overview: [
        {
          ar: 'موقع خاص بمعمل أسنان بيخدم طلبات الأطباء والعيادات.',
          en: 'A website for a dental laboratory serving dentists and clinics.',
        },
      ],
      goal: [],
      problem: [],
      solution: [],
      features: [],
      technologies: ['Web'],
      screenshots: [
        {
          src: '/projects/one-dental-lab.jpg',
          alt: { ar: 'لقطة من موقع ONE DENTAL LABORATORY', en: 'Screenshot of the ONE DENTAL LABORATORY site' },
        },
        {
          src: '/projects/one-dental-lab-logo.jpg',
          alt: { ar: 'شعار معمل الأسنان', en: 'Dental laboratory logo' },
        },
      ],
      challenges: [],
    },
  },
  {
    slug: 'wedding-invitation',
    name: 'Wedding Invitation',
    kind: { ar: 'موقع تفاعلي', en: 'Interactive Website' },
    category: 'web',
    year: '2027',
    status: 'live',
    summary: {
      ar: 'دعوة زفاف تفاعلية: عدّاد للفرح، تفاصيل المكان، صور، وكتاب تهنئة.',
      en: 'An interactive wedding invitation: countdown, venue details, photos and a guestbook.',
    },
    image: '/projects/wedding-invitation.jpg',
    tags: ['Wedding', 'Invitation', 'Web'],
    links: [
      { label: { ar: 'فتح الدعوة', en: 'Open invitation' }, url: 'https://fza3ha.github.io/wedding-invitation-2/', kind: 'live' },
    ],
    caseStudy: {
      overview: [
        {
          ar: 'دعوة زفاف على صفحة واحدة، تتفتح من أي موبايل.',
          en: 'A one-page wedding invitation that opens on any phone.',
        },
      ],
      goal: [
        {
          ar: 'دعوة تفاعلية تغني عن الطباعة وإعادة الطباعة.',
          en: 'An interactive invitation that replaces printing and reprints.',
        },
      ],
      problem: [
        {
          ar: 'الكروت المطبوعة كانت هتتكلف طباعة وتوزيع باليد.',
          en: 'Printed cards would cost money to print and distribute by hand.',
        },
      ],
      solution: [
        {
          ar: 'صفحة واحدة فيها عدّاد للفرح، تفاصيل المكان، صور، وكتاب تهنئة — تتعدّل في أي وقت وبدون إعادة طباعة.',
          en: 'One page with a countdown, venue details, photos and a guestbook — editable any time, with no reprints.',
        },
      ],
      features: [
        { ar: 'عدّاد تنازلي للفرح', en: 'Wedding countdown' },
        { ar: 'تفاصيل المكان', en: 'Venue details' },
        { ar: 'صور', en: 'Photos' },
        { ar: 'كتاب تهنئة', en: 'Guestbook' },
        { ar: 'قابلة للتعديل في أي وقت', en: 'Editable at any time' },
      ],
      technologies: ['Web'],
      screenshots: [
        {
          src: '/projects/wedding-invitation.jpg',
          alt: { ar: 'لقطة من صفحة دعوة الزفاف', en: 'Screenshot of the wedding invitation page' },
        },
      ],
      challenges: [],
    },
  },
  {
    slug: 'imsakiyah',    name: 'FZA3HA Imsakiyah',
    kind: { ar: 'تطبيق ويب', en: 'Web Application' },
    category: 'web',
    year: '2026',
    status: 'live',
    summary: {
      ar: 'نسختين من نفس المشروع (Full + Lite): المواقيت، عدّاد للإفطار، وبطاقة اليوم — بتفتح فورًا وبدون إعلانات.',
      en: 'Two builds of the same project (Full + Lite): prayer timings, an iftar countdown and a daily card — opens instantly, no ads.',
    },
    image: '/projects/imsakiyah-1448h.jpg',
    tags: ['Ramadan', 'Countdown', 'Web', 'TypeScript'],
    links: [
      { label: { ar: 'النسخة الكاملة', en: 'Full version' }, url: 'https://fza3ha.github.io/imsakiyah-1448h/', kind: 'live' },
      { label: { ar: 'النسخة الخفيفة', en: 'Lite version' }, url: 'https://fza3ha.github.io/fza3ha-s-Ramadan-Imsakiyah/', kind: 'live' },
    ],
    caseStudy: {
      overview: [
        {
          ar: 'إمساكية رمضان ١٤٤٨ هـ في نسختين: الكاملة والخفيفة.',
          en: 'Ramadan 1448H imsakiyah in two builds: full and lite.',
        },
      ],
      goal: [
        {
          ar: 'مواقيت وعدّاد إفطار يفتحوا فورًا على أي جهاز.',
          en: 'Timings and an iftar countdown that open instantly on any device.',
        },
      ],
      problem: [
        {
          ar: 'تطبيقات المواقيت تقيلة ومليانة إعلانات.',
          en: 'Prayer-time apps are heavy and filled with ads.',
        },
      ],
      solution: [
        {
          ar: 'صفحة واحدة فيها المواقيت، عدّاد للإفطار، وبطاقة اليوم — من غير إعلانات.',
          en: 'One page with timings, an iftar countdown and a daily card — with no ads.',
        },
      ],
      features: [
        { ar: 'مواقيت الصلوات', en: 'Prayer timings' },
        { ar: 'عدّاد للإفطار', en: 'Iftar countdown' },
        { ar: 'بطاقة اليوم', en: 'Daily card' },
        { ar: 'بفتح فورًا', en: 'Opens instantly' },
        { ar: 'بدون إعلانات', en: 'No ads' },
      ],
      technologies: ['TypeScript', 'Web'],
      screenshots: [
        {
          src: '/projects/imsakiyah-1448h.jpg',
          alt: { ar: 'لقطة من النسخة الكاملة', en: 'Screenshot of the full version' },
        },
        {
          src: '/projects/imsakiyah-lite.jpg',
          alt: { ar: 'لقطة من النسخة الخفيفة', en: 'Screenshot of the lite version' },
        },
      ],
      challenges: [],
    },
  },
];

export function getProject(slug: string | undefined): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNeighbourProjects(slug: string): { prev?: Project; next?: Project } {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) return {};
  return { prev: projects[i - 1], next: projects[i + 1] };
}
