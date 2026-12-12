import { motion } from 'framer-motion';
import { PixelEyebrow, reveal } from './ui/primitives';
import PixelDissolve from './ui/PixelDissolve';
import PixelReveal from './ui/PixelReveal';

export default function FounderVision() {
  return (
    <section id="vision" className="relative w-full text-[#0A0A0A]">
      <div className="mx-auto w-full max-w-[1600px] px-4 py-20 sm:px-8 sm:py-28 lg:px-10">
        <motion.div {...reveal(0)} className="flex flex-col gap-6 border-t border-black/[0.12] pt-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <PixelEyebrow>05 // The vision behind Kriyon</PixelEyebrow>
            <PixelDissolve as="h2" className="mt-6 font-display text-[30px] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[38px]">
              One vision. <span className="text-black/35">Many industries.</span>
            </PixelDissolve>
          </div>
          <p className="font-mono text-[10.5px] uppercase leading-[1.6] tracking-[0.12em] text-black/55 sm:text-right">
            A note from the founder
          </p>
        </motion.div>

        <motion.div {...reveal(0.1)} className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-[18px] bg-[#111] lg:col-span-5">
            <PixelReveal
              src="/assets/krishang-4x3.webp"
              alt="Krishang Sharma Dhar, Founder and CEO, Kriyon Group"
              position={[0.5, 0.4]}
              className="aspect-[4/3] h-full w-full lg:aspect-auto lg:min-h-[400px]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/70 to-transparent p-5 pt-16 font-mono text-[10.5px] uppercase tracking-[0.12em] text-white">
              <span>Krishang Sharma Dhar</span>
              <span className="text-white/70">Founder &amp; CEO</span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[18px] border border-black/[0.07] bg-white p-7 sm:p-9 lg:col-span-7">
            <div>
              <span aria-hidden className="block font-display text-[48px] leading-[0.6] text-black/15">“</span>
              <p className="mt-4 max-w-[720px] font-display text-[22px] font-medium leading-[1.28] tracking-[-0.025em] sm:text-[26px]">
                Building a future-focused group across industries, <span className="text-black/40">turning ideas into systems, products and ventures that create real value.</span>
              </p>
              <p className="mt-6 max-w-[600px] text-[15px] leading-[1.65] text-black/60">
                Kriyon is engineered around the belief that modern enterprises need specialised depth without operational friction. We build autonomous ventures across brand, technology, education and media, connected under one shared standard of excellence.
              </p>
            </div>

            <div className="mt-10">
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.08] pt-6">
                <div>
                  <div className="font-display text-[17px] font-medium tracking-[-0.02em]">Krishang Sharma Dhar</div>
                  <div className="mt-0.5 text-[13.5px] text-black/50">Founder &amp; CEO, Kriyon Group Pvt. Ltd.</div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href="https://www.linkedin.com/in/krishang-sharma-dhar-23bb8a32a/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-[48px] items-center gap-3 rounded-[16px] bg-[#0A66C2] p-1.5 pr-5 font-display text-[14.5px] font-medium text-white transition-colors hover:bg-[#09579f]"
                  >
                    <span className="flex h-[36px] w-[40px] items-center justify-center rounded-[11px] bg-white">
                      <svg className="h-[18px] w-[18px] fill-[#0A66C2]" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                      </svg>
                    </span>
                    Connect on LinkedIn
                  </a>
                  <a
                    href="mailto:founder@kriyongroup.com"
                    className="inline-flex h-[52px] items-center rounded-[18px] border border-black/[0.09] px-5 font-display text-[14.5px] font-medium tracking-[-0.015em] transition-colors hover:bg-black hover:text-white"
                  >
                    founder@kriyongroup.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
