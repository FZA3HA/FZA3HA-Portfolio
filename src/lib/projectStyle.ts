/**
 * Frame layout per project.
 *
 * Every project shares the same single copper signal colour (see tokens.css);
 * projects are distinguished by their typography, composition and the
 * miniature frame shown beside them in the Work index.
 */
export type FrameKind = 'app' | 'browser' | 'phone' | 'dual';

const frames: Record<string, FrameKind> = {
  skyv: 'app',
  'one-dental-lab': 'browser',
  'wedding-invitation': 'phone',
  imsakiyah: 'dual',
};

export function projectFrame(slug: string, category: string): FrameKind {
  return frames[slug] ?? (category === 'app' ? 'app' : 'browser');
}
