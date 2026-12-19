import type { SignalTelemetry } from '../lib/signalEngine';

interface TelemetryProps {
  telemetry: SignalTelemetry | null;
  locked: boolean;
}

/** Live instrument readout derived from the signal engine's own state. */
export function Telemetry({ telemetry, locked }: TelemetryProps) {
  const freqValue = telemetry?.freq ?? 0;
  const phaseValue = telemetry?.phase ?? 0;
  const ampValue = telemetry?.amp ?? 0;
  const ember = telemetry?.ember ?? 0;

  return (
    <aside className="telemetry mono" aria-label="Signal telemetry">
      <div className="telemetry__title">
        <span>SIGNAL</span>
        <span>{locked ? 'LOCKED' : 'IDLE'}</span>
      </div>
      <div className="telemetry__row">
        <span>FREQ</span>
        <b>{freqValue.toFixed(2)}</b>
      </div>
      <div className="telemetry__row">
        <span>PHASE</span>
        <b>{phaseValue.toFixed(2)}</b>
      </div>
      <div className="telemetry__row">
        <span>AMP</span>
        <b>{ampValue.toFixed(2)}</b>
      </div>
      <div className="telemetry__bars" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6].map((index) => {
          const level = Math.abs(Math.sin(phaseValue + index * 0.9)) * (0.35 + ampValue) + ember * 0.25;
          return <i key={index} style={{ height: `${Math.min(100, 14 + level * 80)}%` }} />;
        })}
      </div>
    </aside>
  );
}
