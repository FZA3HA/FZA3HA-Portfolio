import { describe, expect, it } from 'vitest';
import { getNeighbourProjects, getProject, projects } from './projects';

describe('projects data', () => {
  it('has unique slugs', () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('every project has bilingual required fields', () => {
    for (const project of projects) {
      expect(project.slug).toMatch(/^[a-z0-9-]+$/);
      expect(project.name.length).toBeGreaterThan(0);
      expect(project.summary.ar.length).toBeGreaterThan(0);
      expect(project.summary.en.length).toBeGreaterThan(0);
      expect(project.kind.ar.length).toBeGreaterThan(0);
      expect(project.kind.en.length).toBeGreaterThan(0);
    }
  });

  it('only uses absolute https links', () => {
    for (const project of projects) {
      for (const link of project.links) {
        expect(link.url).toMatch(/^https:\/\//);
        expect(link.label.ar.length).toBeGreaterThan(0);
        expect(link.label.en.length).toBeGreaterThan(0);
      }
    }
  });

  it('uses public paths for images', () => {
    for (const project of projects) {
      if (project.image) expect(project.image.startsWith('/')).toBe(true);
      for (const shot of project.caseStudy.screenshots) {
        expect(shot.src.startsWith('/')).toBe(true);
      }
    }
  });

  it('finds projects by slug and rejects unknown ones', () => {
    const first = projects[0];
    expect(getProject(first.slug)?.slug).toBe(first.slug);
    expect(getProject('does-not-exist')).toBeUndefined();
    expect(getProject(undefined)).toBeUndefined();
  });

  it('returns consistent neighbours', () => {
    const { prev, next } = getNeighbourProjects(projects[1].slug);
    expect(prev?.slug).toBe(projects[0].slug);
    expect(next?.slug).toBe(projects[2].slug);
  });

  it('never invents a year for a project without one', () => {
    for (const project of projects) {
      if (project.year) expect(project.year).toMatch(/^\d{4}$/);
    }
  });
});
