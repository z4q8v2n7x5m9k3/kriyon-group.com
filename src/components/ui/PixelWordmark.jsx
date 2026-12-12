import { useEffect, useRef } from 'react';

const SRC = '/assets/kriyon-wordmark-cropped.png';
const GREEN = '#8CCB3B';
const INK = '#0A0A0A';

// The KRIYON wordmark sampled into a grid of square pixels.
// Pixels pop in left-to-right on load and scatter away from the cursor (turning green).
// Pass `text` (with `fontPx` and `cell`) to pixelate any string instead of the wordmark image.
export default function PixelWordmark({ cols = 132, start = true, className = '', text = null, fontPx = 18, cell: cellPx = 5, weight = 600, align = 'left', ink = INK, ambient = false }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const startRef = useRef(start);
  startRef.current = start;

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let particles = [];
    let grid = null;
    let cell = 0;
    let width = 0;
    let height = 0;
    let raf = 0;
    let visible = true;
    let introStart = 0;
    const mouse = { x: -9999, y: -9999, active: false };

    const sample = (img) => {
      const rows = Math.round((img.height / img.width) * cols);
      const off = document.createElement('canvas');
      off.width = cols;
      off.height = rows;
      const octx = off.getContext('2d', { willReadFrequently: true });
      octx.drawImage(img, 0, 0, cols, rows);
      const data = octx.getImageData(0, 0, cols, rows).data;
      const on = [];
      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < cols; x += 1) {
          const i = (y * cols + x) * 4;
          const lum = (data[i] + data[i + 1] + data[i + 2]) / 3;
          if (data[i + 3] > 110 && lum < 140) on.push([x, y]);
        }
      }
      return { cols, rows, on };
    };

    const sampleText = () => {
      const font = `${weight} ${fontPx}px "Inter Display", "PP Neue Montreal", sans-serif`;
      const off = document.createElement('canvas');
      const octx = off.getContext('2d', { willReadFrequently: true });
      octx.font = font;
      const w = Math.ceil(octx.measureText(text).width) + 2;
      const h = Math.ceil(fontPx * 1.15);
      off.width = w;
      off.height = h;
      octx.font = font;
      octx.fillStyle = '#000';
      octx.textBaseline = 'middle';
      octx.fillText(text, 1, h / 2 + 1);
      const data = octx.getImageData(0, 0, w, h).data;
      const on = [];
      let minY = h;
      let maxY = 0;
      for (let y = 0; y < h; y += 1) {
        for (let x = 0; x < w; x += 1) {
          if (data[(y * w + x) * 4 + 3] > 120) {
            on.push([x, y]);
            minY = Math.min(minY, y);
            maxY = Math.max(maxY, y);
          }
        }
      }
      return { cols: w, rows: maxY - minY + 1, on: on.map(([x, y]) => [x, y - minY]) };
    };

    const layout = () => {
      if (!grid) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (text) {
        cell = Math.min(cellPx, wrap.clientWidth / grid.cols);
        width = Math.ceil(grid.cols * cell);
        canvas.style.width = `${width}px`;
      } else {
        width = wrap.clientWidth;
        cell = width / cols;
      }
      height = Math.ceil(grid.rows * cell);
      canvas.style.height = `${height}px`;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const prev = particles;
      particles = grid.on.map(([gx, gy], i) => ({
        hx: gx * cell,
        hy: gy * cell,
        x: prev[i] ? prev[i].x * (cell / (prev[i].cell || cell)) : gx * cell,
        y: prev[i] ? prev[i].y * (cell / (prev[i].cell || cell)) : gy * cell,
        vx: 0,
        vy: 0,
        heat: 0,
        cell,
        delay: (gx / (grid.cols || cols)) * (text ? 520 : 900) + Math.random() * (text ? 220 : 350),
      }));
    };

    const draw = (now) => {
      ctx.clearRect(0, 0, width, height);
      const size = cell * 0.78;
      const radius = cell * 9;
      let moving = false;
      const t = now - introStart;
      // Ambient: a slow green wave crosses the mark every few seconds, plus rare sparkles.
      const live = ambient && !reduceMotion && visible && t > 1800;
      const cycle = 5200;
      const phase = ((t - 1800) % cycle) / 1900;
      const waveX = phase <= 1 ? -width * 0.15 + phase * width * 1.3 : null;

      for (const p of particles) {
        if (live) {
          if (waveX !== null) {
            const dist = Math.abs(p.hx + p.hy * 0.35 - waveX);
            if (dist < cell * 5) p.heat = Math.min(1, p.heat + 0.09 * (1 - dist / (cell * 5)));
          }
          if (Math.random() < 0.0009) p.heat = 0.9;
        }
        // Intro: each pixel scales in after its delay.
        let s = 1;
        if (!reduceMotion) {
          const local = (t - p.delay) / 260;
          s = local <= 0 ? 0 : local >= 1 ? 1 : 1 - Math.pow(1 - local, 3);
          if (s < 1) moving = true;
        }
        if (s === 0) continue;

        // Cursor repulsion with a spring back home.
        if (mouse.active && !reduceMotion) {
          const dx = p.x + size / 2 - mouse.x;
          const dy = p.y + size / 2 - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < radius) {
            const f = (1 - d / radius) * 1.6;
            p.vx += (dx / (d || 1)) * f;
            p.vy += (dy / (d || 1)) * f;
            p.heat = Math.min(1, p.heat + 0.25 * (1 - d / radius));
          }
        }
        p.vx += (p.hx - p.x) * 0.08;
        p.vy += (p.hy - p.y) * 0.08;
        p.vx *= 0.78;
        p.vy *= 0.78;
        p.x += p.vx;
        p.y += p.vy;
        p.heat *= 0.94;
        if (Math.abs(p.vx) > 0.02 || Math.abs(p.vy) > 0.02 || p.heat > 0.02) moving = true;

        const w = size * s;
        ctx.fillStyle = p.heat > 0.15 ? GREEN : ink;
        ctx.globalAlpha = p.heat > 0.15 ? 0.6 + p.heat * 0.4 : 1;
        ctx.fillRect(p.x + (size - w) / 2, p.y + (size - w) / 2, w, w);
      }
      ctx.globalAlpha = 1;
      return moving;
    };

    const loop = (now) => {
      const moving = draw(now);
      raf = moving || mouse.active || (ambient && visible && !document.hidden) ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const begin = () => {
      if (!startRef.current) {
        setTimeout(begin, 60);
        return;
      }
      introStart = performance.now();
      kick();
    };
    if (text) {
      document.fonts.ready.then(() => {
        particles = [];
        grid = sampleText();
        layout();
        begin();
      });
    } else {
      const img = new Image();
      img.src = SRC;
      img.onload = () => {
        grid = sample(img);
        layout();
        begin();
      };
    }

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = true;
      kick();
    };
    const onLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      kick();
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) kick();
    });
    io.observe(canvas);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    const ro = new ResizeObserver(() => {
      layout();
      kick();
    });
    ro.observe(wrap);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cols, text, fontPx, cellPx, weight, ink, ambient]);

  return (
    <div ref={wrapRef} className={`w-full ${className}`}>
      <canvas
        ref={canvasRef}
        className={`block touch-pan-y ${text ? (align === 'right' ? 'ml-auto' : '') : 'w-full'}`}
        role="img"
        aria-label={text || 'Kriyon'}
      />
    </div>
  );
}
