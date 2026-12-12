import { motion } from 'framer-motion';
import { PixelEyebrow, reveal } from './ui/primitives';
import PixelDissolve from './ui/PixelDissolve';

const services = [
  { num: '01', title: 'Brand strategy & identity', text: 'Positioning, naming, identity systems, packaging and launch assets that make a business instantly recognisable.', items: ['Strategy', 'Identity', 'Packaging', 'Guidelines'], by: 'RepixelX Studio' },
  { num: '02', title: 'Websites & e-commerce', text: 'Corporate sites, landing pages and online stores built to present clearly and convert attention into revenue.', items: ['Websites', 'Stores', 'Landing pages', 'CMS'], by: 'RepixelX Studio' },
  { num: '03', title: 'Apps & digital products', text: 'Portals, dashboards, mobile apps and SaaS platforms engineered to scale with the business.', items: ['Web apps', 'Mobile apps', 'SaaS', 'UI/UX'], by: 'RepixelX Studio' },
  { num: '04', title: 'AI & automation', text: 'Workflows that take manual work out of enquiries, bookings, payments and follow-ups, around the clock.', items: ['AI agents', 'CRM', 'Integrations', 'Funnels'], by: 'RepixelX Studio' },
  { num: '05', title: 'Campaigns & production', text: 'Campaigns, photography, film and CGI that give a brand a distinctive and consistent visual voice.', items: ['Campaigns', 'Photo', 'Film', 'CGI & 3D'], by: 'RepixelX Labs' },
  { num: '06', title: 'Digital presence', text: 'Smart cards, QR systems and review journeys that let customers find, trust and act in one tap.', items: ['Smart cards', 'QR', 'Reviews', 'Bookings'], by: 'OneLink' },
];

export default function WhatWeDo() {
  return (
    <section id="what-we-do" className="relative w-full text-[#0A0A0A]">
      <div className="mx-auto w-full max-w-[1600px] px-4 py-20 sm:px-8 sm:py-28 lg:px-10">
        <motion.div {...reveal(0)} className="flex flex-col gap-6 border-t border-black/[0.12] pt-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <PixelEyebrow>04 // Services</PixelEyebrow>
            <PixelDissolve as="h2" className="mt-6 font-display text-[30px] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[38px]">
              What we do. <span className="text-black/35">End to end.</span>
            </PixelDissolve>
          </div>
          <p className="max-w-[380px] text-[15px] leading-[1.6] text-black/55 sm:text-right">
            Six capabilities, delivered by our specialist ventures and managed as one engagement.
          </p>
        </motion.div>

        <ul className="mt-10 grid grid-cols-1 border-b border-black/[0.12] sm:mt-14 md:grid-cols-2 md:gap-x-12">
          {services.map((s, i) => (
            <motion.li
              key={s.num}
              {...reveal(0.04 + (i % 2) * 0.06)}
              className="group grid grid-cols-[44px_1fr] gap-x-4 border-t border-black/[0.12] py-7 sm:py-8"
            >
              <span className="pt-1.5 font-mono text-[11px] tracking-[0.12em] text-black/35">{s.num}</span>
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-[22px] font-medium leading-[1.15] tracking-[-0.03em] sm:text-[24px]">{s.title}</h3>
                  <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-black/40 sm:block">{s.by}</span>
                </div>
                <p className="mt-2 max-w-[520px] text-[15px] leading-[1.6] text-black/55">{s.text}</p>
                <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.1em] text-black/40">{s.items.join(' · ')}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
