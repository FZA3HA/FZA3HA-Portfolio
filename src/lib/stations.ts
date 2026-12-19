import { projects } from '../data/projects';
import type { Project } from '../data/types';

export interface Station {
  id: string;
  no: string;
  project?: Project;
}

/** Project stations in data order, then the contact channel. */
export const stations: Station[] = [
  ...projects.map((project, index) => ({
    id: project.slug,
    no: String(index + 1).padStart(2, '0'),
    project,
  })),
  { id: 'contact', no: '00' },
];
