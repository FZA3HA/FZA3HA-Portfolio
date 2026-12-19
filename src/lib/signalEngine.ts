import type { SignalSignature } from './signal';
import { motionQuery, reducedMotion } from './motion';

export interface SignalTelemetry {
  /** Tuned frequency (derived from the signature). */
  freq: number;
  /** Running phase of the wave. */
  phase: number;
  /** Current amplitude after easing. */
  amp: number;
  /** Current ember mix after easing. */
  ember: number;
}

export interface SignalEngineOptions {
  onTelemetry?: (telemetry: SignalTelemetry) => void;
}

export interface SignalEngine {
  setSignature: (signature: SignalSignature) => void;
  destroy: () => void;
}

interface Dust {
  x: number;
  y: number;
  z: number;
  size: number;
  ember: boolean;
}

const DEFAULTS: SignalSignature = {
  amp: 0.3,
  freq: 1.2,
  twist: 0.3,
  speed: 0.45,
  radius: 1,
  ember: 0.18,
};

/**
 * Imperative 3D-lattice engine on a 2D canvas.
 *
 * Points live on a rotating cylinder in 3D, are projected with perspective,
 * batched into four depth buckets + one ember path, and drawn with a
 * phosphor-persistence fade. Pointer position tunes phase and amplitude.
 * The engine owns its listeners, RAF loop and cleanup.
 */
export function createSignalEngine(
  canvas: HTMLCanvasElement,
  options: SignalEngineOptions = {},
): SignalEngine {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return { setSignature: () => undefined, destroy: () => undefined };
  }

  const reducedQuery = window.matchMedia(motionQuery);
  let reduced = reducedMotion();

  let width = 1;
  let height = 1;
  let dpr = 1;
  let time = 0;
  let last = 0;
  let lastTelemetry = 0;
  let raf = 0;
  let running = false;
  let destroyed = false;

  const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
  const params: SignalSignature = { ...DEFAULTS };
  const target: SignalSignature = { ...DEFAULTS };
  let dust: Dust[] = [];

  const seedDust = () => {
    const count = width < 720 ? 52 : 110;
    dust = Array.from({ length: count }, () => ({
      x: Math.random() * 2 - 1,
      y: Math.random() * 2 - 1,
      z: 0.05 + Math.random() * 0.95,
      size: 0.5 + Math.random() * 1.4,
      ember: Math.random() < 0.07,
    }));
  };

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, Math.round(rect.width));
    height = Math.max(1, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedDust();
    if (reduced) render(performance.now(), true);
  };

  const drawDust = () => {
    const cx = width / 2;
    const cy = height / 2;
    const focal = Math.min(width, height);
    for (const particle of dust) {
      if (!reduced) {
        particle.z -= 0.00045;
        if (particle.z <= 0.03) particle.z = 1;
      }
      const persp = focal / (focal + particle.z * focal * 0.9);
      const x = cx + particle.x * width * 0.55 * persp;
      const y = cy + particle.y * height * 0.55 * persp;
      const alpha = 0.04 + (1 - particle.z) * 0.16;
      ctx.fillStyle = particle.ember
        ? `rgba(255, 92, 51, ${alpha * 0.9})`
        : `rgba(232, 228, 216, ${alpha * 0.7})`;
      const size = particle.size * persp;
      ctx.fillRect(x, y, size, size);
    }
  };

  const drawLattice = () => {
    const mobile = width < 720;
    const cols = mobile ? 22 : 36;
    const rows = mobile ? 10 : 14;
    const cx = width * 0.5;
    const cy = height * 0.5;
    const focal = Math.min(width, height) * 0.95;
    const radius = Math.min(width, height) * 0.34 * params.radius;
    const rot = time * 0.22 * params.speed + (pointer.x - 0.5) * 1.4;
    const spanY = height * 0.66;
    const amp = params.amp * height * 0.08;
    const wavePhase = time * 1.35 * params.speed + (pointer.x - 0.5) * 3.2;
    const sweep = (time * 0.14) % 1;

    const buckets: number[][][] = [[], [], [], []];
    const ember: number[][] = [];
    const rings: number[][] = [];
    const grid: { x: number; y: number; z: number }[][] = [];

    for (let i = 0; i <= cols; i++) {
      const theta = (i / cols) * Math.PI * 2 + rot;
      const cos = Math.cos(theta);
      const sin = Math.sin(theta);
      const column: { x: number; y: number; z: number }[] = [];
      for (let j = 0; j < rows; j++) {
        const ty = j / (rows - 1) - 0.5;
        const wave =
          Math.sin(j * 0.62 * params.freq + wavePhase + i * 0.42 + Math.sin(theta * 2) * params.twist) *
          amp *
          (0.45 + 0.55 * Math.abs(cos));
        const y3 = ty * spanY + wave + (pointer.y - 0.5) * height * 0.07;
        const persp = focal / (focal + sin * radius + radius * 1.5);
        column.push({ x: cx + cos * radius * persp, y: cy + y3 * persp, z: sin });
      }
      grid.push(column);
    }

    for (let i = 0; i < grid.length; i++) {
      const column = grid[i];
      for (let j = 0; j < column.length - 1; j++) {
        const a = column[j];
        const b = column[j + 1];
        const depth = 1 - (a.z + 1) / 2;
        const segment = [a.x, a.y, b.x, b.y];
        const bucket = Math.min(3, Math.max(0, Math.floor(depth * 4)));
        buckets[bucket].push(segment);
        const signal = Math.sin(j * 0.85 + time * 2.2 + i * 0.5);
        const nearSweep = Math.abs(j / (rows - 1) - sweep) < 0.09;
        if ((signal > 0.9 - params.ember * 0.6 || nearSweep) && depth > 0.45) ember.push(segment);
      }
    }

    for (let j = 2; j < rows; j += 3) {
      for (let i = 0; i < grid.length - 1; i++) {
        const a = grid[i][j];
        const b = grid[i + 1][j];
        rings.push([a.x, a.y, b.x, b.y]);
      }
    }

    const alphas = [0.03, 0.06, 0.1, 0.17];
    for (let k = 0; k < buckets.length; k++) {
      const segments = buckets[k];
      if (!segments.length) continue;
      ctx.strokeStyle = `rgba(232, 228, 216, ${alphas[k]})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const [ax, ay, bx, by] of segments) {
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
      }
      ctx.stroke();
    }

    if (ember.length) {
      ctx.strokeStyle = `rgba(255, 92, 51, ${0.16 + params.ember * 0.42})`;
      ctx.beginPath();
      for (const [ax, ay, bx, by] of ember) {
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
      }
      ctx.stroke();
    }

    if (rings.length) {
      ctx.strokeStyle = 'rgba(232, 228, 216, 0.045)';
      ctx.beginPath();
      for (const [ax, ay, bx, by] of rings) {
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
      }
      ctx.stroke();
    }
  };

  const emitTelemetry = (now: number) => {
    if (!options.onTelemetry || now - lastTelemetry < 110) return;
    lastTelemetry = now;
    options.onTelemetry({
      freq: params.freq * 1.24,
      phase: (time * params.speed) % 6.283,
      amp: params.amp,
      ember: params.ember,
    });
  };

  const render = (now: number, still: boolean) => {
    const dt = still ? 0.016 : Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    if (!still && !reduced) time += dt;

    pointer.x += (pointer.tx - pointer.x) * 0.06;
    pointer.y += (pointer.ty - pointer.y) * 0.06;

    const ease = reduced ? 1 : Math.min(1, dt * 3.4);
    params.amp += (target.amp - params.amp) * ease;
    params.freq += (target.freq - params.freq) * ease;
    params.twist += (target.twist - params.twist) * ease;
    params.speed += (target.speed - params.speed) * ease;
    params.radius += (target.radius - params.radius) * ease;
    params.ember += (target.ember - params.ember) * ease;

    // phosphor persistence: fade the previous frame instead of clearing it
    ctx.fillStyle = 'rgba(7, 10, 9, 0.32)';
    ctx.fillRect(0, 0, width, height);

    drawDust();
    drawLattice();
    emitTelemetry(now);
  };

  const loop = (now: number) => {
    if (!running) return;
    render(now, false);
    raf = window.requestAnimationFrame(loop);
  };

  const start = () => {
    if (running || reduced || destroyed) return;
    running = true;
    last = performance.now();
    raf = window.requestAnimationFrame(loop);
  };

  const stop = () => {
    running = false;
    window.cancelAnimationFrame(raf);
  };

  const redrawOnce = () => {
    if (reduced) render(performance.now(), true);
  };

  const onPointer = (event: PointerEvent) => {
    pointer.tx = event.clientX / Math.max(1, window.innerWidth);
    pointer.ty = event.clientY / Math.max(1, window.innerHeight);
    redrawOnce();
  };

  const onResize = () => {
    resize();
    redrawOnce();
  };

  const onVisibility = () => {
    if (document.hidden) stop();
    else start();
  };

  const onMotionChange = () => {
    reduced = reducedMotion();
    if (reduced) {
      stop();
      render(performance.now(), true);
    } else {
      start();
    }
  };

  const setSignature = (signature: SignalSignature) => {
    target.amp = signature.amp;
    target.freq = signature.freq;
    target.twist = signature.twist;
    target.speed = signature.speed;
    target.radius = signature.radius;
    target.ember = signature.ember;
    if (reduced) {
      Object.assign(params, signature);
      render(performance.now(), true);
    }
  };

  const destroy = () => {
    destroyed = true;
    stop();
    window.removeEventListener('resize', onResize);
    window.removeEventListener('pointermove', onPointer);
    document.removeEventListener('visibilitychange', onVisibility);
    reducedQuery.removeEventListener('change', onMotionChange);
  };

  resize();
  start();
  window.addEventListener('resize', onResize);
  window.addEventListener('pointermove', onPointer, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  reducedQuery.addEventListener('change', onMotionChange);

  return { setSignature, destroy };
}
