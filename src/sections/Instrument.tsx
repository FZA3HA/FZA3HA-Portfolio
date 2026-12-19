import { useCallback, useEffect, useState } from 'react';
import { SignalField } from '../components/SignalField';
import { StationDial } from '../components/StationDial';
import { StationReadout } from '../components/StationReadout';
import { Telemetry } from '../components/Telemetry';
import { useLang } from '../hooks/useLang';
import { stations } from '../lib/stations';
import type { SignalTelemetry } from '../lib/signalEngine';

/**
 * THE INSTRUMENT — the approved home experience.
 *
 * The canvas is not decoration: the pointer tunes the field, every station
 * has its own signal signature, and the telemetry is read from the same
 * engine state. The dial is the only project navigation.
 */
export function Instrument() {
  const { t } = useLang();
  const [station, setStation] = useState<string | null>(null);
  const [telemetry, setTelemetry] = useState<SignalTelemetry | null>(null);

  const handleTelemetry = useCallback((next: SignalTelemetry) => {
    setTelemetry(next);
  }, []);

  const selectStation = useCallback((id: string) => {
    setStation((current) => (current === id ? null : id));
  }, []);

  const clearStation = useCallback(() => setStation(null), []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      const key = event.key.toLowerCase();
      const ids = stations.map((item) => item.id);
      if (key >= '1' && key <= '4') {
        const id = ids[Number(key) - 1];
        if (id) selectStation(id);
      } else if (key === 'c') {
        selectStation('contact');
      } else if (key === 'escape' || key === '0') {
        clearStation();
      } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        const rtl = document.documentElement.dir === 'rtl';
        const forward = (event.key === 'ArrowRight' && !rtl) || (event.key === 'ArrowLeft' && rtl);
        const current = station ? ids.indexOf(station) : -1;
        const next = current < 0 ? (forward ? 0 : ids.length - 1) : (current + (forward ? 1 : -1) + ids.length) % ids.length;
        setStation(ids[next]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [station, selectStation, clearStation]);

  return (
    <section className="instrument" id="top" aria-labelledby="instrument-title">
      <h1 id="instrument-title" className="sr-only">
        FZA3HA
      </h1>

      <SignalField station={station} onTelemetry={handleTelemetry} />

      <div className="instrument__console container">
        <StationReadout station={station} onClear={clearStation} />
        <Telemetry telemetry={telemetry} locked={Boolean(station)} />
      </div>

      <StationDial active={station} onSelect={selectStation} />

      <span className="instrument__hint mono" aria-hidden="true">
        {t('instrument.pointerHint')}
      </span>
    </section>
  );
}
