import { useEffect, useRef } from 'react';
import { motionQuery, reducedMotion } from '../lib/motion';

interface Star {
  x: number;
  y: number;
  z: number;
  size: number;
  phase: number;
  ember: boolean;
}

/**
 * Ambient dust field: a procedural particle field with depth, drawn on a 2D canvas.
 * Cheap by design (no WebGL, no library): particles drift, parallax with
 * scroll and pointer, and everything stops for reduced motion or a
 * hidden tab. The grid and grain layers are pure CSS.
 */
export function Background() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motion = window.matchMedia(motionQuery);
    let reduced = reducedMotion();
    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars: Star[] = [];
    let raf = 0;
    let running = false;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollOffset = 0;

    const build = () => {
      const area = width * height;
      const count = Math.min(150, Math.max(40, Math.round(area / 14000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random(),
        y: Math.random(),
        z: 0.2 + Math.random() * 0.8,
        size: 0.6 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2,
        ember: Math.random() < 0.06,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
      if (reduced) draw(0);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = time / 1000;
      for (const star of stars) {
        const drift = reduced ? 0 : Math.sin(t * 0.12 + star.phase) * 6;
        const parallaxX = (targetX - pointerX) * star.z * 14;
        const parallaxY = (targetY - pointerY) * star.z * 10 - scrollOffset * star.z * 0.04;
        const x = star.x * width + drift + parallaxX;
        const y = ((star.y * height + drift * 0.5 + parallaxY) % (height + 40) + height + 40) % (height + 40);
        const twinkle = reduced ? 0.55 : 0.28 + (Math.sin(t * 0.9 + star.phase) + 1) * 0.2;
        const alpha = Math.min(0.85, twinkle * (0.35 + star.z * 0.65));
        const size = star.size * (0.6 + star.z);
        if (star.ember) {
          ctx.fillStyle = `rgba(255, 92, 51, ${alpha * 0.85})`;
        } else {
          ctx.fillStyle = `rgba(236, 232, 219, ${alpha * 0.5})`;
        }
        ctx.fillRect(x, y, size, size);
      }
      pointerX += (targetX - pointerX) * 0.06;
      pointerY += (targetY - pointerY) * 0.06;
    };

    const loop = (time: number) => {
      if (!running) return;
      draw(time);
      raf = window.requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduced || document.hidden) return;
      running = true;
      raf = window.requestAnimationFrame(loop);
    };

    const stop = () => {
      running = false;
      window.cancelAnimationFrame(raf);
    };

    const onPointer = (event: PointerEvent) => {
      targetX = (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      targetY = (event.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    };

    const onScroll = () => {
      scrollOffset = window.scrollY;
      if (reduced) draw(0);
    };

    const onMotionChange = () => {
      reduced = reducedMotion();
      if (reduced) {
        stop();
        draw(0);
      } else {
        start();
      }
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    const onResize = () => {
      resize();
      if (reduced) draw(0);
    };

    resize();
    start();

    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointer, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    motion.addEventListener('change', onMotionChange);

    return () => {
      stop();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVisibility);
      motion.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <div className="bg-canvas" aria-hidden="true">
      <canvas ref={canvasRef} className="bg-canvas__field" />
      <div className="bg-canvas__grid" />
      <div className="bg-canvas__grain" />
    </div>
  );
}
