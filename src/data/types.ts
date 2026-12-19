/**
 * Shared content types.
 *
 * Every user-facing string is bilingual: { ar, en }.
 * Content that is not confirmed yet is represented by an empty array
 * (or an empty string) and rendered as a "pending data" block in the UI.
 * Nothing here is invented: the data files only carry confirmed facts.
 */

export type Lang = 'ar' | 'en';

export interface Localized {
  ar: string;
  en: string;
}

export type ProjectCategory = 'app' | 'web' | 'ai';

export type ProjectStatus = 'live' | 'wip';

export type LinkKind = 'live' | 'repo' | 'download' | 'other';

export interface ProjectLink {
  label: Localized;
  url: string;
  kind: LinkKind;
}

export interface Screenshot {
  src: string;
  alt: Localized;
}

export interface CaseStudy {
  overview: Localized[];
  goal: Localized[];
  problem: Localized[];
  solution: Localized[];
  features: Localized[];
  technologies: string[];
  screenshots: Screenshot[];
  challenges: Localized[];
}

export interface Project {
  slug: string;
  name: string;
  kind: Localized;
  category: ProjectCategory;
  /** Empty string when the year is not confirmed. */
  year: string;
  status: ProjectStatus;
  summary: Localized;
  /** Empty string → the UI shows the monogram placeholder. */
  image: string;
  tags: string[];
  links: ProjectLink[];
  caseStudy: CaseStudy;
}

export interface SkillGroup {
  group: Localized;
  items: string[];
}

export interface Social {
  id: string;
  label: string;
  url: string;
  icon: 'github' | 'instagram' | 'linkedin' | 'x' | 'youtube' | 'telegram' | 'whatsapp' | 'mail';
}

export interface Fact {
  label: Localized;
  value: Localized;
}
