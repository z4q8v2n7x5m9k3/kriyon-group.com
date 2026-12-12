import { motion } from 'framer-motion';
import { PixelEyebrow, reveal } from './ui/primitives';
import PixelDissolve from './ui/PixelDissolve';
import { featuredClients } from '../data/clients';

export default function ClientShowcase() {
  return (
    <section id="clients" aria-label="Clients" className="relative w-full text-[#0A0A0A]">
      <div className="mx-auto w-full max-w-[1600px] px-4 pb-4 pt-20 sm:px-8 sm:pt-28 lg:px-10">
        <motion.div {...reveal(0)} className="flex flex-col gap-6 border-t border-black/[0.12] pt-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <PixelEyebrow>01 // Clients</PixelEyebrow>
            <PixelDissolve as="h2" className="mt-6 font-display text-[30px] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[38px]">
              In good company. <span className="text-black/35">Brands that build with us.</span>
            </PixelDissolve>
          </div>
          <div className="flex items-end gap-8 sm:text-right">
            <div>
              <div className="font-display text-[38px] font-medium leading-none tracking-[-0.04em]">38+</div>
              <div className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-black/50">Brands served</div>
            </div>
            <div>
              <div className="font-display text-[38px] font-medium leading-none tracking-[-0.04em]">08</div>
              <div className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-black/50">Industries</div>
            </div>
          </div>
        </motion.div>

        <motion.div {...reveal(0.1)} className="mt-10 overflow-hidden rounded-[18px] border border-black/[0.07] bg-white sm:mt-14">
          <div className="grid grid-cols-2 gap-px bg-black/[0.06] sm:grid-cols-3 lg:grid-cols-5">
            {featuredClients.map((client) => (
              <div key={client.id} title={client.name} className="group flex aspect-[1.7] items-center justify-center bg-white px-3 sm:aspect-[1.5] sm:px-4 transition-colors duration-500 hover:bg-[#FAFAF8]">
                <img
                  src={client.src}
                  alt={client.name}
                  loading="lazy"
                  className={`${client.fit} ${client.darken ? "brightness-0 opacity-60" : "opacity-80"} w-auto max-h-[42px] max-w-[78%] object-contain grayscale sm:max-h-none sm:max-w-none transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-100 group-hover:grayscale-0`}
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
