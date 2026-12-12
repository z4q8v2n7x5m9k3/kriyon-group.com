import { useState } from 'react';
import { motion } from 'framer-motion';
import PixelDissolve from './ui/PixelDissolve';
import { Check } from 'lucide-react';
import { PixelButton, PixelEyebrow, reveal } from './ui/primitives';

function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.128.558 4.127 1.534 5.862L0 24l6.31-1.524A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.006-1.368l-.359-.214-3.747.905.952-3.664-.232-.375A9.818 9.818 0 1 1 12 21.818z" />
    </svg>
  );
}

export default function ContactSection({ onNavigateToFullContact }) {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [submitted, setSubmitted] = useState(false);

  const message = () => `*NEW INQUIRY — KRIYON GROUP*\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Phone:* ${formData.phone}\n\n_via kriyongroup.com_`;

  const submit = (event) => {
    event.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) return;
    setSubmitted(true);
    window.open(`https://wa.me/919622121100?text=${encodeURIComponent(message())}`, '_blank', 'noopener,noreferrer');
  };

  const field =
    'h-[54px] w-full border-0 border-b border-black/[0.14] bg-transparent px-0 font-display text-[18px] tracking-[-0.015em] outline-none transition-colors placeholder:text-black/25 focus:border-black';

  return (
    <section id="contact" className="relative w-full text-[#0A0A0A]">
      <div id="start-a-project" className="pointer-events-none absolute -top-12 left-0" />
      <div className="mx-auto w-full max-w-[1600px] px-4 py-20 sm:px-8 sm:py-28 lg:px-10">
        <motion.div {...reveal(0)} className="flex flex-col gap-6 border-t border-black/[0.12] pt-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <PixelEyebrow>06 // Start a conversation</PixelEyebrow>
            <PixelDissolve as="h2" className="mt-6 font-display text-[30px] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[38px]">
              Start a conversation. <span className="text-black/35">We’ll take it from there.</span>
            </PixelDissolve>
          </div>
          <p className="max-w-[360px] text-[15px] leading-[1.6] text-black/55 sm:text-right">
            Share your details. A Kriyon lead will connect within one working day and guide you to the right team.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 lg:grid-cols-12">
          {/* Left: direct lines */}
          <motion.div {...reveal(0.08)} className="relative isolate flex flex-col justify-between overflow-hidden rounded-[18px] bg-[#0B0B0C] p-7 text-white sm:p-9 lg:col-span-5">
            <img src="/assets/kriyon-hill-render.png" alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover object-bottom" loading="lazy" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0A0A0B]/95 via-[#0A0A0B]/85 to-[#0A0A0B]/60" />
            <div>
              <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/50">
                <span className="flex items-center gap-2"><span className="h-[5px] w-[5px] animate-pulse bg-white" />Open for new work</span>
                <span>Replies within 24h</span>
              </div>
              <h3 className="mt-10 max-w-[420px] font-display text-[30px] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[36px]">
                Start with the outcome, <span className="text-white/40">not the specification.</span>
              </h3>
              <p className="mt-4 max-w-[380px] text-[15px] leading-[1.6] text-white/60">
                Tell us what needs to change. We’ll define the right path, team and next step.
              </p>
            </div>
            <div className="mt-12">
              {[
                ['Email', 'hello@kriyongroup.com', 'mailto:hello@kriyongroup.com'],
                ['Phone', '+91 96221 21100', 'tel:+919622121100'],
                ['Studio', 'Jammu, India · IST', null],
              ].map(([k, v, href]) => {
                const Row = href ? 'a' : 'div';
                return (
                  <Row key={k} {...(href ? { href } : {})} className="group grid grid-cols-[88px_1fr_auto] items-center border-t border-white/10 py-4 font-mono text-[11px] uppercase tracking-[0.1em]">
                    <span className="text-white/40">{k}</span>
                    <span className="font-display text-[16px] normal-case tracking-[-0.01em] text-white">{v}</span>
                    {href && <span className="text-white/40 transition-colors group-hover:text-white">↗</span>}
                  </Row>
                );
              })}
              <div className="mt-6 flex flex-wrap gap-3">
                <PixelButton tone="light" onClick={onNavigateToFullContact}>View contact page</PixelButton>
                <a
                  href="https://wa.me/919622121100"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[52px] items-center gap-2.5 rounded-[18px] border border-white/20 px-5 font-display text-[14.5px] font-medium text-white transition-colors hover:bg-white/10"
                >
                  <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div {...reveal(0.16)} className="rounded-[18px] border border-black/[0.07] bg-white p-7 sm:p-9 lg:col-span-7">
            {submitted ? (
              <div className="flex h-full min-h-[380px] flex-col items-center justify-center text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#0A0A0A] text-white"><Check className="h-5 w-5" /></span>
                <h3 className="mt-5 font-display text-[26px] font-medium tracking-[-0.03em]">Your brief is ready.</h3>
                <p className="mt-2 max-w-[330px] text-[15px] leading-relaxed text-black/50">WhatsApp should be opening with your project brief.</p>
                <button type="button" onClick={() => setSubmitted(false)} className="mt-5 text-[13px] font-medium underline underline-offset-4">Edit brief</button>
              </div>
            ) : (
              <form onSubmit={submit} className="flex h-full flex-col">
                <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em] text-black/45">
                  <span>A simple first step</span>
                  <span>01 / 01</span>
                </div>
                <h3 className="mt-10 font-display text-[30px] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[36px]">
                  Let’s start with the basics.
                </h3>
                <p className="mt-3 max-w-[480px] text-[15px] leading-[1.6] text-black/55">
                  No long form. Leave your details and we’ll continue the conversation personally.
                </p>
                <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                  <label>
                    <span className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-black/45">Name *</span>
                    <input required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Your name" className={field} />
                  </label>
                  <label>
                    <span className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-black/45">Email *</span>
                    <input required type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="you@company.com" className={field} />
                  </label>
                  <label className="sm:col-span-2">
                    <span className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-black/45">Phone / WhatsApp *</span>
                    <input required type="tel" inputMode="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+91 00000 00000" className={field} />
                  </label>
                </div>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.08] pt-6 lg:mt-auto">
                  <span className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-black/45">
                    <WhatsAppIcon className="h-3.5 w-3.5" /> Opens WhatsApp with your brief
                  </span>
                  <button type="submit" className="group inline-flex h-[56px] items-center gap-3 rounded-[18px] bg-[#0A0A0A] p-1.5 pr-6 font-display text-[15px] font-medium tracking-[-0.015em] text-white shadow-[0_14px_30px_-16px_rgba(0,0,0,0.6)] transition-all duration-300 hover:bg-black hover:shadow-[0_18px_36px_-16px_rgba(0,0,0,0.7)] active:scale-[0.97]">
                    <span className="flex h-[44px] w-[48px] items-center justify-center rounded-[13px] bg-white text-[#0A0A0A] transition-transform duration-300 group-hover:scale-105">
                      <WhatsAppIcon className="h-[18px] w-[18px]" />
                    </span>
                    Send brief on WhatsApp
                    <span className="ml-1 text-white/50 transition-transform duration-300 group-hover:translate-x-0.5">→</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
