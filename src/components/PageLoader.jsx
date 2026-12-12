import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE } from './ui/primitives';
import PixelDigits from './ui/PixelDigits';

const SRC = '/assets/kriyon-wordmark-cropped.png';
const COLS = 110;
const SYSTEMS = ['Brand', 'Technology', 'Production', 'Experience'];

const COUNT_MS = 2700; // counter 000 -> 100
const ASSEMBLE_MS = 950; // per-pixel flight time
const SWEEP_AT = 1850;
const SWEEP_MS = 650;
const EXIT_MS = 1000;

const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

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

  // Canvas: pixels fly in from noise, a green scan passes, then the screen dissolves.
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

      const B = w < 640 ? 34 : 56;
      blocks = [];
      const cx = w / 2;
      const cy = h / 2;
      const maxD = Math.hypot(cx, cy);
      for (let y = 0; y < h; y += B) {
        for (let x = 0; x < w; x += B) {
          const d = Math.hypot(x + B / 2 - cx, y + B / 2 - cy) / maxD;
          blocks.push({ x, y, s: B, at: d * EXIT_MS * 0.7 + Math.random() * EXIT_MS * 0.3 });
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
        sx: Math.random() * w,
        sy: Math.random() * h,
        delay: 150 + (gx / COLS) * 700 + Math.random() * 450,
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
          if (exitT < b.at) ctx.fillRect(b.x, b.y, b.s + 0.5, b.s + 0.5);
          else if (exitT < b.at + 120) {
            ctx.fillStyle = 'rgba(255,255,255,0.08)';
            ctx.fillRect(b.x + 2, b.y + 2, b.s - 4, b.s - 4);
            ctx.fillStyle = '#0A0A0A';
          }
        }
      }

      const size = cell * 0.8;
      const fade = exitT < 0 ? 1 : Math.max(0, 1 - exitT / 380);
      const sweepX = left - 120 + ((t - SWEEP_AT) / SWEEP_MS) * (span + 240);
      const sweeping = t > SWEEP_AT && t < SWEEP_AT + SWEEP_MS;
      for (const p of particles) {
        const k = Math.max(0, Math.min(1, (t - p.delay) / ASSEMBLE_MS));
        const e = easeOutExpo(k);
        if (k === 0) {
          ctx.globalAlpha = 0.18 * fade;
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(p.sx, p.sy, 1.5, 1.5);
          continue;
        }
        const x = p.sx + (p.tx - p.sx) * e;
        const y = p.sy + (p.ty - p.sy) * e;
        const s = size * (0.35 + 0.65 * e);
        const hot = sweeping && Math.abs(p.tx - sweepX) < 46;
        ctx.globalAlpha = (0.3 + 0.7 * e) * fade;
        ctx.fillStyle = hot ? '#8CCB3B' : '#FFFFFF';
        ctx.fillRect(x, y, s, s);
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

  const passed = Math.floor(progress / (100 / SYSTEMS.length));

  return (
    <div className="fixed inset-0 z-[99999] select-none" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0" />

      <motion.div
        className="absolute inset-0 flex flex-col justify-between px-5 pb-6 pt-6 text-white sm:px-10 sm:pb-10 sm:pt-9"
        initial={{ opacity: 0 }}
        animate={{ opacity: exiting ? 0 : 1 }}
        transition={{ duration: exiting ? 0.25 : 0.6, ease: EASE }}
      >
        <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/55">
          <span className="flex items-center gap-2.5">
            <span className="h-[6px] w-[6px] animate-pulse bg-white" />
            Kriyon Group Pvt. Ltd.
          </span>
          <span className="hidden sm:block">Jammu, India — Est. 2026</span>
          <span>Brand · Technology · Production</span>
        </div>

        <div>
          <div className="flex items-end justify-between gap-6">
            <div aria-label={`${progress}%`}>
              <PixelDigits value={String(progress).padStart(3, '0')} ink="#FFFFFF" animate={false} cell={9} className="sm:hidden" />
              <PixelDigits value={String(progress).padStart(3, '0')} ink="#FFFFFF" animate={false} cell={14} className="hidden sm:block" />
            </div>
            <ul className="mb-1 hidden w-[260px] font-mono text-[10.5px] uppercase tracking-[0.12em] sm:block">
              {SYSTEMS.map((s, i) => {
                const done = i < passed || progress === 100;
                const active = i === passed && progress < 100;
                return (
                  <li key={s} className="flex items-center justify-between border-t border-white/10 py-1.5">
                    <span className={done || active ? 'text-white/85' : 'text-white/30'}>{s}</span>
                    <span className={done ? 'text-white' : active ? 'text-white/60' : 'text-white/25'}>
                      {done ? 'Ready' : active ? 'Loading' : '—'}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="mt-5 h-px w-full bg-white/15 sm:mt-7">
            <div className="h-px bg-white" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
