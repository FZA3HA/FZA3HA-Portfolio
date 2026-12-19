import type { Lang } from '../data/types';

export const homePath = (lang: Lang): string => (lang === 'en' ? '/en' : '/');

export const projectPath = (lang: Lang, slug: string): string =>
  lang === 'en' ? `/en/projects/${slug}` : `/projects/${slug}`;
