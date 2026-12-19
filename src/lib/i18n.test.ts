import { describe, expect, it } from 'vitest';
import { categoryKeys, pick, t } from './i18n';
import type { Localized } from '../data/types';

const sample: Localized = { ar: 'عربي', en: 'English' };

describe('i18n', () => {
  it('picks the requested language', () => {
    expect(pick(sample, 'ar')).toBe('عربي');
    expect(pick(sample, 'en')).toBe('English');
  });

  it('returns non-empty UI strings for both languages', () => {
    expect(t('ar', 'meta.title').length).toBeGreaterThan(0);
    expect(t('en', 'meta.title').length).toBeGreaterThan(0);
    expect(t('ar', 'work.caseStudy').length).toBeGreaterThan(0);
    expect(t('en', 'work.caseStudy').length).toBeGreaterThan(0);
  });

  it('maps every project category to a label key', () => {
    expect(Object.keys(categoryKeys).sort()).toEqual(['ai', 'app', 'web']);
    for (const key of Object.values(categoryKeys)) {
      expect(t('ar', key).length).toBeGreaterThan(0);
      expect(t('en', key).length).toBeGreaterThan(0);
    }
  });
});
