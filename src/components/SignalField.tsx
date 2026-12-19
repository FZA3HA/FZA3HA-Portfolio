import { useEffect, useRef } from 'react';
import { signatureFor } from '../lib/signal';
import { createSignalEngine, type SignalTelemetry } from '../lib/signalEngine';

interface SignalFieldProps {
  station: string | null;
  onTelemetry?: (telemetry: SignalTelemetry) => void;
  className?: string;
}

/**
 * React wrapper around the imperative signal engine.
 * The engine owns the canvas, its listeners and its RAF loop; this
 * component only mounts/destroys it and forwards the tuned station.
 */
export function SignalField({ station, onTelemetry, className = 'signal-field' }: SignalFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<ReturnType<typeof createSignalEngine> | null>(null);
  const telemetryRef = useRef(onTelemetry);
  telemetryRef.current = onTelemetry;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const engine = createSignalEngine(canvas, {
      onTelemetry: (telemetry) => telemetryRef.current?.(telemetry),
    });
    engineRef.current = engine;
    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    engineRef.current?.setSignature(signatureFor(station));
  }, [station]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
