import { useEffect, useRef, useState } from 'react';

const STEPS = [64, 44, 30, 20, 13, 8, 5, 3, 2];

// Shows an image that resolves from coarse pixel blocks to full sharpness
// once it scrolls into view. The sharp <img> takes over at the end.
export default function PixelReveal({ src, alt, className = '', imgClassName = '', position = [0.5, 0.5], stepMs = 130, start = true }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!start) return undefined;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setDone(true);
      return undefined;
    }
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.src = src;
    let timer = 0;
    let io;

    const render = (block) => {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      // Object-fit: cover crop, honouring the focal position.
      const scale = Math.max(w / img.width, h / img.height);
      const sw = w / scale;
      const sh = h / scale;
      const sx = (img.width - sw) * position[0];
      const sy = (img.height - sh) * position[1];
      const cols = Math.max(1, Math.round(w / block));
      const rows = Math.max(1, Math.round(h / block));
      canvas.width = cols;
      canvas.height = rows;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
    };

    const run = () => {
      let i = 0;
      const step = () => {
        if (i >= STEPS.length) {
          setDone(true);
          return;
        }
        render(STEPS[i]);
        i += 1;
        timer = window.setTimeout(step, stepMs);
      };
      step();
    };

    img.onload = () => {
      render(STEPS[0]);
      io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            io.disconnect();
            run();
          }
        },
        { threshold: 0.25 },
      );
      io.observe(wrap);
    };

    return () => {
      clearTimeout(timer);
      io?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, start, stepMs, position[0], position[1]]);

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${done ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        style={{ objectPosition: `${position[0] * 100}% ${position[1] * 100}%` }}
      />
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${done ? 'opacity-0' : 'opacity-100'}`}
        style={{ imageRendering: 'pixelated' }}
        aria-hidden="true"
      />
    </div>
  );
}
