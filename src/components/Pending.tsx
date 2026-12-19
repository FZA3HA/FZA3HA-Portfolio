import { Clock } from 'lucide-react';
import { useLang } from '../hooks/useLang';

interface PendingProps {
  title?: string;
  body?: string;
}

/** Honest placeholder for content that is not confirmed yet. */
export function Pending({ title, body }: PendingProps) {
  const { t } = useLang();
  return (
    <div className="pending" role="note">
      <Clock aria-hidden="true" />
      <div>
        <span className="pending__title">{title ?? t('project.pendingTitle')}</span>
        <p>{body ?? t('project.pendingBody')}</p>
      </div>
    </div>
  );
}
