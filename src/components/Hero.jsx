import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import PixelDissolve from './ui/PixelDissolve';
import { EASE, PixelButton, scrollToId } from './ui/primitives';
import PixelatedIcon from './PixelatedIcon';
import PixelWordmark from './ui/PixelWordmark';
import PixelReveal from './ui/PixelReveal';

function IstClock() {
  const format = () =>
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date());
  const [time, setTime] = useState(format);
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time}</span>;
}

const HILL_POSITION = [0.5, 0.62];

export default function Hero({ onContact, isLoaded = true }) {
  const rise = (delay) => ({
    initial: { opacity: 0, y: 14 },
    animate: isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section className="relative w-full text-[#0A0A0A]">
      <div className="mx-auto w-full max-w-[1600px] px-4 pt-[96px] sm:px-8 sm:pt-[118px] lg:px-10 lg:pt-[128px]">
        {/* Pixel wordmark */}
        <PixelWordmark start={isLoaded} cols={140} />

        {/* Meta row */}
        <motion.div
          {...rise(0.5)}
          className="mt-6 grid grid-cols-1 gap-5 border-t border-black/[0.12] pt-4 font-mono text-[10.5px] uppercase leading-[1.6] tracking-[0.1em] text-black/70 sm:mt-8 sm:grid-cols-3 sm:gap-8"
        >
          <div>
            Kriyon Group Pvt. Ltd.
            <br />
            <span className="text-black/40">Jammu, India · IST </span>
            <span className="text-black/40">
              <IstClock />
            </span>
          </div>
          <div className="flex gap-3">
            <span className="mt-[3px] shrink-0">
              <PixelatedIcon className="h-[9px] w-[18px]" color="#111111" />
            </span>
            <span>
              Brand, technology &amp; creative production. One group for businesses building what comes next.
            </span>
          </div>
          <div className="sm:text-right">
            RepixelX Studio
            <br />
            RepixelX Labs
            <br />
            OneLink
          </div>
        </motion.div>

        {/* Headline + intro */}
        <div className="mt-14 grid grid-cols-1 gap-8 sm:mt-20 lg:grid-cols-12 lg:items-end lg:gap-10">
          <motion.h1
            {...rise(0.6)}
            className="max-w-[640px] font-display text-[28px] font-medium leading-[1.12] tracking-[-0.03em] sm:text-[34px] lg:col-span-7 lg:text-[40px]"
          >
            <PixelDissolve as="span" className="block" delay={700}>
              We build brands, products and experiences <span className="text-black/35">that move businesses forward.</span>
            </PixelDissolve>
          </motion.h1>
          <motion.div {...rise(0.72)} className="lg:col-span-5 lg:pl-10">
            <p className="max-w-[440px] text-[16px] leading-[1.6] tracking-[-0.005em] text-black/60">
              Kriyon Group brings strategy, design, technology and production together under one roof, through three specialist practices and one accountable team.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3 [&>*]:justify-start">
              <PixelButton tone="dark" className="w-full sm:w-auto" onClick={() => scrollToId('ventures')}>
                Explore our ventures
              </PixelButton>
              <PixelButton tone="green" className="w-full sm:w-auto" onClick={onContact}>
                Start a project
              </PixelButton>
            </div>
          </motion.div>
        </div>

        {/* Signature visual, resolving out of pixels */}
        <motion.div {...rise(0.8)} className="relative mt-12 sm:mt-16">
          <PixelReveal
            src="/assets/kriyon-hill-render.png"
            alt="The Kriyon mark standing on a hillside at sunrise"
            position={HILL_POSITION}
            start={isLoaded}
            stepMs={150}
            className="h-[380px] rounded-[14px] bg-[#DCDCD6] sm:h-[520px] lg:h-[640px]"
          />
          {/* Viewfinder corners */}
          {['left-3 top-3 border-l border-t', 'right-3 top-3 border-r border-t', 'left-3 bottom-3 border-l border-b', 'right-3 bottom-3 border-r border-b'].map((c) => (
            <span key={c} aria-hidden className={`pointer-events-none absolute h-4 w-4 border-white/80 ${c}`} />
          ))}
          <div className="absolute left-6 top-6 hidden font-mono text-[10px] uppercase tracking-[0.12em] text-white/85 sm:block">
            N 32.73° · E 74.86°
          </div>
          <div className="absolute right-6 top-6 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-white/85 sm:flex">
            <span className="h-[5px] w-[5px] animate-pulse bg-white" />
            Live · Est. Jammu
          </div>
          <div className="absolute bottom-6 left-6 flex items-center gap-2 rounded-[6px] bg-white px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-black/75 shadow-sm">
            <span className="h-[6px] w-[6px] bg-[#0A0A0A]" />
            Kriyon Group 2026 — Built for what comes next
          </div>
          <div className="absolute bottom-6 right-6 hidden overflow-hidden rounded-[8px] border border-white/20 bg-black/35 font-mono text-[10px] uppercase tracking-[0.12em] text-white backdrop-blur-md md:flex">
            {[
              ['03', 'Ventures'],
              ['38+', 'Brands'],
              ['06', 'Capabilities'],
            ].map(([n, l], i) => (
              <div key={l} className={`px-4 py-2.5 ${i ? 'border-l border-white/15' : ''}`}>
                <div className="font-display text-[18px] font-medium normal-case tracking-[-0.02em]">{n}</div>
                <div className="mt-0.5 text-white/65">{l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
