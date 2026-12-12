import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE } from './ui/primitives';

const SRC = '/assets/kriyon-wordmark-cropped.png';
const COLS = 110;

const COUNT_MS = 2000; // hold time before the exit
const POP_MS = 320; // each pixel's scale-in
const EXIT_MS = 900;
const GREEN = '#8CCB3B';

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

function sampleWordmark(img) {
  const rows = Math.round((img.height / img.width) * COLS);
  const c = document.createElement('canvas');
  c.width = COLS;
  c.height = rows;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(img, 0, 0, COLS, rows);
  const d = x.getImageData(0, 0, COLS, rows).data;
  const on = [];
  for (let gy = 0; gy < rows; gy += 1) {
    for (let gx = 0; gx < COLS; gx += 1) {
      const i = (gy * COLS + gx) * 4;
      const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      if (d[i + 3] > 110 && lum < 140) on.push([gx, gy]);
    }
  }
  return { rows, on };
}

export default function PageLoader({ onComplete }) {
  const reduceMotion = useReducedMotion();
  const [isMounted, setIsMounted] = useState(() => {
    if (typeof window === 'undefined') return true;
    if (window.location.search.includes('skip_loader')) return false;
    return !sessionStorage.getItem('kriyon_visited');
  });
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const canvasRef = useRef(null);
  const exitAtRef = useRef(0);
  const completeRef = useRef(onComplete);
  completeRef.current = onComplete;

  // Counter, then hand off to the exit dissolve.
  useEffect(() => {
    if (!isMounted) {
      completeRef.current?.();
      return undefined;
    }
    const total = reduceMotion ? 400 : COUNT_MS;
    const start = performance.now();
    let frame;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / total);
      setProgress(Math.round((1 - Math.pow(1 - t, 2.4)) * 100));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
        return;
      }
      exitAtRef.current = performance.now();
      setExiting(true);
      completeRef.current?.();
      try {
        sessionStorage.setItem('kriyon_visited', 'true');
      } catch {
        // Private mode: the loader simply shows again next visit.
      }
      setTimeout(() => setIsMounted(false), reduceMotion ? 200 : EXIT_MS + 80);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isMounted, reduceMotion]);

  // Canvas: the wordmark builds pixel by pixel, then the screen opens in green blocks.
  useEffect(() => {
    if (!isMounted) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let raf = 0;
    let particles = [];
    let blocks = [];
    let cell = 6;
    let grid = null;
    let left = 0;
    let top = 0;
    let span = 0;
    const t0 = performance.now();

    const build = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const B = w < 640 ? 18 : 24;
      blocks = [];
      for (let y = 0; y < h; y += B) {
        for (let x = 0; x < w; x += B) {
          // Opens upward like a curtain with a soft pixel edge.
          const d = 1 - (y + B) / h;
          blocks.push({ x, y, s: B, at: d * EXIT_MS * 0.72 + Math.random() * EXIT_MS * 0.16 });
        }
      }

      if (!grid) return;
      span = Math.min(w * (w < 640 ? 0.84 : 0.66), 860);
      cell = span / COLS;
      left = (w - span) / 2;
      top = h / 2 - (grid.rows * cell) / 2 - (w < 640 ? 20 : 10);
      particles = grid.on.map(([gx, gy]) => ({
        tx: left + gx * cell,
        ty: top + gy * cell,
        delay: 200 + (gx / COLS) * 800 + Math.random() * 220,
      }));
    };

    const draw = (now) => {
      const t = now - t0;
      ctx.clearRect(0, 0, w, h);
      const exitT = exitAtRef.current ? now - exitAtRef.current : -1;

      // Background: solid until exit, then blocks clear from the centre out.
      ctx.fillStyle = '#0A0A0A';
      if (exitT < 0) {
        ctx.fillRect(0, 0, w, h);
      } else {
        for (const b of blocks) {
          if (exitT < b.at) {
            ctx.fillStyle = '#0A0A0A';
            ctx.fillRect(b.x, b.y, b.s + 0.5, b.s + 0.5);
          } else if (exitT < b.at + 110) {
            // A brief green pixel edge as each block clears.
            const k = (exitT - b.at) / 110;
            const inset = (b.s / 2) * k;
            ctx.fillStyle = GREEN;
            ctx.globalAlpha = 0.85 * (1 - k);
            ctx.fillRect(b.x + inset, b.y + inset, b.s - inset * 2, b.s - inset * 2);
            ctx.globalAlpha = 1;
          }
        }
      }

      const size = cell * 0.8;
      const fade = exitT < 0 ? 1 : Math.max(0, 1 - exitT / 220);
      ctx.fillStyle = '#FFFFFF';
      for (const p of particles) {
        const k = Math.max(0, Math.min(1, (t - p.delay) / POP_MS));
        if (k === 0) continue;
        const sz = size * easeOutCubic(k);
        ctx.globalAlpha = fade;
        ctx.fillRect(p.tx + (size - sz) / 2, p.ty + (size - sz) / 2, sz, sz);
      }
      ctx.globalAlpha = 1;

      if (exitT < EXIT_MS + 100) raf = requestAnimationFrame(draw);
    };

    const img = new Image();
    img.src = SRC;
    img.onload = () => {
      grid = sampleWordmark(img);
      build();
    };
    build();
    raf = requestAnimationFrame(draw);
    window.addEventListener('resize', build);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', build);
    };
  }, [isMounted]);

  if (!isMounted) return null;

  return (
    <div className="fixed inset-0 z-[99999] select-none" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0" />
      <motion.div
        className="absolute inset-x-0 bottom-0 flex items-center justify-between px-5 pb-6 font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/45 sm:px-10 sm:pb-9"
        initial={{ opacity: 0 }}
        animate={{ opacity: exiting ? 0 : 1 }}
        transition={{ duration: exiting ? 0.2 : 0.6, ease: EASE }}
      >
        <span>Kriyon Group</span>
        <span className="tabular-nums text-white/70">{String(progress).padStart(3, '0')}</span>
      </motion.div>
    </div>
  );
}
