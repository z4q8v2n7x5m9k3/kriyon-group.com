import { useState } from 'react';
import { motion } from 'framer-motion';
import PixelatedIcon from '../PixelatedIcon';
import PixelText from '../PixelText';

// Shared design tokens for the premium redesign.
export const KRIYON_GREEN = '#8CCB3B';
export const EASE = [0.16, 1, 0.3, 1];

const SMALL_SCREEN = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches;

export const reveal = (delay = 0, y = 26) => ({
  initial: { opacity: 0, y: SMALL_SCREEN ? Math.min(y, 14) : y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: SMALL_SCREEN ? '-20px' : '-60px' },
  transition: { duration: SMALL_SCREEN ? 0.8 : 1.25, delay: SMALL_SCREEN ? Math.min(delay, 0.12) : delay, ease: EASE },
});

export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return false;
  if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.2 });
  else el.scrollIntoView({ behavior: 'smooth' });
  return true;
}

// Small tinted pill used as a section tag.
export function SectionLabel({ children, dark = false, className = '' }) {
  return (
    <span
      className={`inline-flex select-none items-center gap-2 rounded-full px-3 py-[5px] text-[12px] font-medium tracking-[-0.005em] ${
        dark ? 'border border-white/10 bg-white/[0.06] text-white/80' : 'bg-[#EEF5E4] text-[#3C5A17]'
      } ${className}`}
    >
      <span className="h-[6px] w-[6px] rounded-full" style={{ background: KRIYON_GREEN }} />
      {children}
    </span>
  );
}

// Serif italic accent word inside a sans headline.
export function Accent({ children, className = '' }) {
  return <em className={`font-serif font-normal italic tracking-[-0.01em] ${className}`}>{children}</em>;
}

export const H2 = 'font-display text-[34px] sm:text-[40px] lg:text-[44px] font-medium leading-[1.08] tracking-[-0.03em]';

export function PrimaryButton({ children, onClick, dark = false, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex h-[46px] items-center justify-center rounded-full px-6 text-[14.5px] font-medium tracking-[-0.01em] shadow-[0_1px_2px_rgba(0,0,0,0.12),0_8px_24px_-8px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-px active:translate-y-0 active:scale-[0.98] ${
        dark ? 'bg-white text-[#0A0A0A] hover:bg-[#F2F2EE]' : 'bg-[#0A0A0A] text-white hover:bg-[#1F1F1F]'
      } ${className}`}
    >
      {children}
    </button>
  );
}

// Translucent pill for secondary actions; `dark` for use on dark backgrounds.
export function GhostButton({ children, onClick, dark = false, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex h-[46px] items-center justify-center rounded-full px-6 text-[14.5px] font-medium tracking-[-0.01em] backdrop-blur-md transition-all duration-300 active:scale-[0.98] ${
        dark
          ? 'border border-white/20 bg-white/[0.08] text-white hover:bg-white/[0.14]'
          : 'border border-black/10 bg-white/70 text-[#0A0A0A] hover:bg-white'
      } ${className}`}
    >
      {children}
    </button>
  );
}

export function TextLink({ children, onClick, href, dark = false, className = '' }) {
  const cls = `group inline-flex items-center gap-2 text-[14.5px] font-medium tracking-[-0.01em] ${
    dark ? 'text-white' : 'text-[#0A0A0A]'
  } ${className}`;
  const inner = (
    <>
      <span className={`border-b pb-0.5 transition-colors ${dark ? 'border-white/30 group-hover:border-white' : 'border-black/25 group-hover:border-black'}`}>
        {children}
      </span>
      <svg width="12" height="12" viewBox="0 0 14 14" fill="none" className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
        <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </>
  );
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}

// Splits a headline into lines that rise in from a mask.
export function RevealLines({ lines, className = '', lineClassName = '', delay = 0, animate = true }) {
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className={`block ${typeof lineClassName === 'function' ? lineClassName(i) : lineClassName}`}
            initial={{ y: '105%' }}
            animate={animate ? { y: '0%' } : { y: '105%' }}
            transition={{ duration: 1, delay: delay + i * 0.09, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

// Kriyon's signature button: a squircle badge with the animated pixel chevron, then the label.
const PIXEL_BUTTON_TONES = {
  dark: { btn: 'bg-[#111111] text-white hover:bg-black border-black', badge: 'bg-white', icon: '#111111', px: 'rgba(140,203,59,0.28)' },
  light: { btn: 'bg-white text-[#111111] hover:bg-[#FAFAF8] border-black/[0.09]', badge: 'bg-[#111111]', icon: '#FFFFFF', px: 'rgba(140,203,59,0.45)' },
  green: { btn: 'bg-[#8CCB3B] text-[#0A0A0A] hover:bg-[#97D646] border-[#7DB834]', badge: 'bg-[#0A0A0A]', icon: '#8CCB3B', px: 'rgba(10,10,10,0.14)' },
};

// Deterministic pixel field that lights up in Kriyon green on hover, like the hero wordmark.
const BTN_PIXELS = Array.from({ length: 4 * 34 }, (_, i) => {
  const x = i % 34;
  const y = Math.floor(i / 34);
  const r = ((x * 37 + y * 91) % 17) / 17;
  return { x, y, on: r > 0.45, delay: Math.round(x * 14 + r * 120) };
}).filter((p) => p.on);

function ButtonPixels({ color }) {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0">
      {BTN_PIXELS.map((p) => (
        <span
          key={`${p.x}-${p.y}`}
          className="absolute h-[4px] w-[4px] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          style={{ left: `${(p.x / 34) * 100}%`, top: `${10 + p.y * 22}%`, background: color, transitionDelay: `${p.delay}ms` }}
        />
      ))}
    </span>
  );
}

export function PixelButton({ children, onClick, href, tone = 'dark', className = '' }) {
  const [hover, setHover] = useState(false);
  const t = PIXEL_BUTTON_TONES[tone];
  const cls = `group relative isolate inline-flex h-[52px] items-center gap-3 overflow-hidden rounded-[18px] border p-1.5 pr-5 font-display text-[14.5px] font-medium tracking-[-0.015em] shadow-[0_1px_2px_rgba(0,0,0,0.06),0_10px_24px_-14px_rgba(0,0,0,0.45)] transition-all duration-200 active:scale-[0.97] ${t.btn} ${className}`;
  const inner = (
    <>
      <ButtonPixels color={t.px} />
      <span className={`relative flex h-[40px] w-[44px] shrink-0 items-center justify-center overflow-hidden rounded-[13px] shadow-sm transition-transform duration-200 group-hover:scale-105 ${t.badge}`}>
        <PixelatedIcon className="h-[12px] w-[24px]" color={t.icon} isHovered={hover} />
      </span>
      <span className="relative whitespace-nowrap">{children}</span>
    </>
  );
  const handlers = { onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false) };
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...handlers}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls} {...handlers}>
      {inner}
    </button>
  );
}

// Eyebrow in the original Kriyon style: pixel chevron + "01 // LABEL" with a pixel-text reveal.
export function PixelEyebrow({ children, dark = false, className = '' }) {
  return (
    <div className={`inline-flex select-none items-center gap-2.5 ${className}`}>
      <PixelatedIcon className="h-[10.5px] w-[20px]" color={dark ? '#FFFFFF' : '#111111'} />
      <span className={`font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] ${dark ? 'text-white' : 'text-[#111111]'}`}>
        <PixelText text={children} delay={0.05} />
      </span>
    </div>
  );
}

// Braviq-style meta row: mono key on the left, value on the right, hairline above.
export function MetaRow({ label, children, dark = false }) {
  return (
    <div className={`grid grid-cols-[96px_1fr] gap-4 border-t py-2.5 font-mono text-[10.5px] uppercase tracking-[0.1em] ${dark ? 'border-white/10 text-white/70' : 'border-black/[0.08] text-black/70'}`}>
      <span className={dark ? 'text-white/40' : 'text-black/40'}>{label}</span>
      <span>{children}</span>
    </div>
  );
}
