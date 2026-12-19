import { Download, ExternalLink, GitBranch } from 'lucide-react';
import type { Localized, ProjectLink } from '../../data/types';
import { useLang } from '../../hooks/useLang';
import { Pending } from '../../components/Pending';

/** Icon that matches what a project link actually does. */
export function LinkKindIcon({ kind }: { kind: ProjectLink['kind'] }) {
  if (kind === 'repo') return <GitBranch aria-hidden="true" />;
  if (kind === 'download') return <Download aria-hidden="true" />;
  return <ExternalLink aria-hidden="true" />;
}

export function Paragraphs({ items, className }: { items: Localized[]; className?: string }) {
  const { pick } = useLang();
  return (
    <>
      {items.map((item, i) => (
        <p key={i} className={className}>
          {pick(item)}
        </p>
      ))}
    </>
  );
}

/** Paragraphs, or the honest pending block when the data is not confirmed. */
export function OrPending({ items, className }: { items: Localized[]; className?: string }) {
  if (items.length === 0) return <Pending />;
  return <Paragraphs items={items} className={className} />;
}

export function FeatureList({ items, className }: { items: Localized[]; className?: string }) {
  const { pick } = useLang();
  if (items.length === 0) return <Pending />;
  return (
    <ul className={className}>
      {items.map((item, i) => (
        <li key={i}>{pick(item)}</li>
      ))}
    </ul>
  );
}

export function CaseLinks({ links, className }: { links: ProjectLink[]; className?: string }) {
  const { pick } = useLang();
  if (links.length === 0) return <Pending />;
  return (
    <ul className={className}>
      {links.map((link) => (
        <li key={link.url}>
          <a href={link.url} target="_blank" rel="noopener noreferrer">
            <LinkKindIcon kind={link.kind} />
            <span>{pick(link.label)}</span>
            <ExternalLink aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
