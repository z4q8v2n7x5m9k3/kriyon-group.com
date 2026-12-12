import { useState } from 'react';
import { motion } from 'framer-motion';
import { PixelEyebrow, reveal } from './ui/primitives';
import PixelatedIcon from './PixelatedIcon';
import PixelReveal from './ui/PixelReveal';
import PixelDissolve from './ui/PixelDissolve';

const ventures = [
  {
    id: 'repixelx-studio',
    num: '01',
    name: 'RepixelX Studio',
    category: 'Brand + Technology',
    badge: 'AI × Brand Lab',
    status: 'Studio // Active',
    body: 'Brand systems and digital products built to make businesses clearer, faster and ready to scale.',
    tags: ['Branding', 'Websites', 'Web Apps', 'Mobile Apps', 'E-commerce', 'AI Automations', 'UI/UX'],
    image: '/assets/venture-repixelx-studio-red.webp',
    bg: 'bg-black',
    cta: 'Visit RepixelX',
    links: [{ label: 'repixelx.com', href: 'https://repixelx.com' }],
  },
  {
    id: 'repixelx-labs',
    num: '02',
    name: 'RepixelX Labs',
    category: 'Creative Production',
    badge: 'Cinematic // 4K Raw',
    status: 'Production // Live',
    body: 'Campaigns, photography, film and CGI that give brands a distinctive, consistent visual voice.',
    tags: ['Campaigns', 'Photography', 'Reels & Films', 'CGI & 3D', 'Product Visuals', 'AI Production'],
    image: '/assets/venture-repixelx-labs-blue.webp',
    bg: 'bg-black',
    cta: 'Visit RepixelX Labs',
    links: [{ label: 'kriyonmedia.com', href: 'https://kriyonmedia.com' }],
  },
  {
    id: 'onelink',
    num: '03',
    name: 'OneLink Cards',
    category: 'Digital Presence',
    badge: 'NFC 3.0 // Dynamic Touch',
    status: 'Instant Sync // Ready',
    body: 'Smart digital cards that turn every customer touchpoint into a clear, useful next action.',
    tags: ['Smart Cards', 'QR Access', 'Bookings', 'Payments', 'Reviews', 'Contact Actions'],
    image: '/assets/onelink-mockup-new.jpg',
    bg: 'bg-[#050B14]',
    pos: [0.5, 0.0],
    cta: 'Explore OneLink',
    links: [{ label: 'onelink.cards', href: 'https://www.onelink.cards' }],
  },
];

function VentureCard({ v, index }) {
  const [hover, setHover] = useState(false);
  const primary = v.links[0].href;
  return (
    <motion.article
      {...reveal(0.1 + index * 0.12)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="group flex flex-col rounded-[18px] border border-black/[0.07] bg-white p-2 transition-shadow duration-500 hover:shadow-[0_24px_50px_-30px_rgba(0,0,0,0.3)]"
    >
      <a href={primary} target="_blank" rel="noopener noreferrer" className={`relative block overflow-hidden rounded-[12px] ${v.bg}`}>
        <div className="transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]">
          <PixelReveal src={v.image} alt={v.name} position={v.pos || [0.5, 0.5]} className="aspect-[16/9] w-full" />
        </div>
        <span className="absolute left-3 top-3 rounded-[6px] bg-white px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-black/75">
          {v.badge}
        </span>
      </a>

      <div className="flex flex-1 flex-col px-3.5 pb-3.5 pt-6">
        <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em] text-black/45">
          <span>{v.category}</span>
          <span className="flex items-center gap-1.5"><span className="h-[5px] w-[5px] bg-black/60" />{v.status}</span>
        </div>
        <h3 className="mt-2 font-display text-[26px] font-medium leading-[1.12] tracking-[-0.03em]">{v.name}</h3>
        <p className="mt-3 max-w-[420px] text-[15px] leading-[1.6] text-black/60">{v.body}</p>
        <p className="mb-7 mt-5 text-[13.5px] leading-[1.7] text-black/45">{v.tags.join('  ·  ')}</p>
        <div className="mt-auto flex flex-col gap-3 border-t border-black/[0.08] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-col gap-0.5">
            {v.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="font-mono text-[11px] tracking-[0.04em] text-black/55 underline-offset-4 transition-colors hover:text-black hover:underline">
                {l.label} ↗
              </a>
            ))}
          </div>
          <a
            href={primary}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[46px] w-full shrink-0 items-center gap-2.5 rounded-[14px] bg-[#0A0A0A] p-1 pr-4 sm:h-[44px] sm:w-auto font-display text-[13.5px] font-medium text-white transition-transform active:scale-[0.97]"
          >
            <span className="flex h-[36px] w-[40px] items-center justify-center rounded-[11px] bg-white">
              <PixelatedIcon className="h-[10px] w-[20px]" color="#111111" isHovered={hover} />
            </span>
            {v.cta}
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function ExpertiseVentures() {
  return (
    <section id="expertise" className="relative w-full text-[#0A0A0A]">
      <div id="ventures" className="pointer-events-none absolute -top-12 left-0" />

      <div className="mx-auto w-full max-w-[1600px] px-4 py-20 sm:px-8 sm:py-28 lg:px-10">
        <motion.div {...reveal(0)} className="flex flex-col gap-6 border-t border-black/[0.12] pt-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <PixelEyebrow>02 // Our ventures</PixelEyebrow>
            <PixelDissolve as="h2" className="mt-6 font-display text-[30px] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[38px]">
              Three specialists. <span className="text-black/35">One group.</span>
            </PixelDissolve>
            <p className="mt-4 max-w-[560px] text-[16px] leading-[1.6] text-black/55">
              Each venture runs as its own specialist company with its own team and standards. Kriyon keeps strategy, quality and accountability in one place.
            </p>
          </div>
          <p className="font-mono text-[10.5px] uppercase leading-[1.6] tracking-[0.12em] text-black/55 sm:text-right">
            Specialist companies
            <br />
            under Kriyon Group Pvt. Ltd.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 md:grid-cols-3">
          {ventures.map((v, i) => (
            <VentureCard key={v.id} v={v} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
