import { stations } from '../lib/stations';
import { useLang } from '../hooks/useLang';

interface StationDialProps {
  active: string | null;
  onSelect: (id: string) => void;
}

/**
 * The site index as an instrument scale: the only project navigation.
 * Every segment is a real button (keyboard + screen reader accessible).
 */
export function StationDial({ active, onSelect }: StationDialProps) {
  const { t, pick } = useLang();

  return (
    <nav className="dial" aria-label={t('instrument.stations')}>
      <div className="dial__top mono">
        <span className="dial__hint">{t('instrument.dialHint')}</span>
        <span className="dial__live">
          <i aria-hidden="true" />
          {t('instrument.live')}
        </span>
      </div>
      <div className="dial__track">
        {stations.map((station) => {
          const name = station.project ? station.project.name : t('nav.contact');
          const sub = station.project ? pick(station.project.kind) : t('contact.telegram');
          return (
            <button
              key={station.id}
              type="button"
              className="dial__seg"
              aria-pressed={active === station.id}
              onClick={() => onSelect(station.id)}
            >
              <b dir="ltr">
                {station.no} {name}
              </b>
              <small>{sub}</small>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
