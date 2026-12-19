/** Resolve a public asset against Vite's base path (works on GitHub Pages sub-paths). */
export function asset(path: string): string {
  if (!path) return '';
  if (/^https?:\/\//.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}
