import { useState, useEffect, useRef } from 'react';
import { X, ArrowLeft, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import PixelWordmark from './ui/PixelWordmark';
import {
  COMPANY_NAME,
  COMPANY_CIN,
  COMPANY_GSTIN,
  COMPANY_PAN,
  COMPANY_TAN,
  GRIEVANCE_OFFICER,
  GRIEVANCE_DIN,
  JURISDICTION,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  REGISTERED_OFFICE,
  LAST_UPDATED,
} from '../legal/legal-meta';

import { TermsDocument } from '../legal/content/terms/terms-document';
import { PrivacyDocument } from '../legal/content/privacy-document';
import { RefundDocument } from '../legal/content/refund-document';
import { CookieDocument } from '../legal/content/cookie-document';
import { DisclaimerDocument } from '../legal/content/disclaimer-document';
import { GrievanceDocument } from '../legal/content/grievance-document';

const TABS = [
  {
    id: 'terms',
    num: '01',
    label: 'Terms & Conditions',
    docNum: 'DOCUMENT 01 // STATUTORY PUBLICATION',
    title: 'Terms & Conditions',
    description: 'General terms of use, client engagement, deliverables, intellectual property, payments, and governing law.',
  },
  {
    id: 'privacy',
    num: '02',
    label: 'Privacy Policy',
    docNum: 'DOCUMENT 02 // DATA PROTECTION & PRIVACY',
    title: 'Privacy Policy',
    description: 'How personal and enterprise data is collected, stored, processed, and protected under Indian DPDPA 2023 & IT Act.',
  },
  {
    id: 'refund',
    num: '03',
    label: 'Refund Policy',
    docNum: 'DOCUMENT 03 // COMMERCIAL COMPLIANCE',
    title: 'Refund & Cancellation Policy',
    description: 'Strict non-refundable terms, kickoff milestones, project cancellation protocols, and chargeback dispute policies.',
  },
  {
    id: 'cookies',
    num: '04',
    label: 'Cookie Policy',
    docNum: 'DOCUMENT 04 // WEB DISCLOSURE',
    title: 'Cookie & Tracking Policy',
    description: 'Technologies, session trackers, and analytics utilized across Kriyon Group domains and client touchpoints.',
  },
  {
    id: 'disclaimer',
    num: '05',
    label: 'Disclaimer',
    docNum: 'DOCUMENT 05 // STATUTORY LIMITATION',
    title: 'Statutory Disclaimer',
    description: 'Informational statements, professional advice boundaries, warranties disclaimers, and limitation of liabilities.',
  },
  {
    id: 'grievance',
    num: '06',
    label: 'Grievance Officer',
    docNum: 'DOCUMENT 06 // STATUTORY DESIGNATION',
    title: 'Grievance Redressal Mechanism',
    description: 'Designated officer contacts, statutory dispute resolution timeline (30 days), and escalation procedure.',
  },
];

export default function LegalCentreModal({ isOpen, initialTab = 'terms', onClose }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const scrollContainerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock background body scroll and stop Lenis when modal is active
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      if (window.__lenis) {
        window.__lenis.stop();
      }
      return () => {
        document.body.style.overflow = originalOverflow;
        if (window.__lenis) {
          window.__lenis.start();
        }
      };
    }
  }, [isOpen]);

  // Scroll to top of document whenever tab changes
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'instant' });
    }
    setProgress(0);
  }, [activeTab]);

  const onScroll = (e) => {
    const el = e.currentTarget;
    const max = el.scrollHeight - el.clientHeight;
    setProgress(max > 0 ? el.scrollTop / max : 0);
  };

  if (!isOpen) return null;

  const currentTabData = TABS.find((t) => t.id === activeTab) || TABS[0];

  const idx = TABS.findIndex((t) => t.id === currentTabData.id);
  const next = TABS[(idx + 1) % TABS.length];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-[9999] bg-[#EDEDEB] text-[#0A0A0A]"
      data-lenis-prevent="true"
      role="dialog"
      aria-modal="true"
      aria-label="Legal Centre"
    >
      {/* Top bar */}
      <header className="absolute inset-x-0 top-0 z-30 border-b border-black/[0.1] bg-[#EDEDEB]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-[#0A0A0A]">
              <img src="/assets/kriyon-icon.png" alt="" className="h-4 w-4 object-contain" />
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.12em]">
              Kriyon Group <span className="text-black/40">// Legal Centre</span>
            </span>
          </div>
          <div className="hidden font-mono text-[10.5px] uppercase tracking-[0.12em] text-black/45 md:block">
            {currentTabData.num} / {String(TABS.length).padStart(2, '0')} · {currentTabData.label}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              type="button"
              className="hidden h-9 items-center gap-2 rounded-[11px] border border-black/[0.12] px-3.5 font-display text-[13.5px] font-medium transition-colors hover:bg-black hover:text-white sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to website
            </button>
            <button
              onClick={onClose}
              type="button"
              aria-label="Close legal centre"
              className="flex h-9 w-9 items-center justify-center rounded-[11px] bg-[#0A0A0A] text-white transition-transform active:scale-95"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="h-px w-full bg-transparent">
          <div className="h-px bg-[#0A0A0A] transition-[width] duration-150" style={{ width: `${progress * 100}%` }} />
        </div>
      </header>

      <div
        ref={scrollContainerRef}
        onScroll={onScroll}
        className="h-full overflow-y-auto overscroll-contain pt-16"
        data-lenis-prevent="true"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-10">
          {/* Masthead */}
          <section className="pb-10 pt-10 sm:pt-14">
            <PixelWordmark text="LEGAL CENTRE" fontPx={20} cell={7} weight={700} />
            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-black/[0.12] pt-4 font-mono text-[10.5px] uppercase leading-[1.6] tracking-[0.12em] text-black/45 sm:grid-cols-4">
              <span>Entity<br /><span className="text-black">{COMPANY_NAME}</span></span>
              <span>CIN<br /><span className="text-black">{COMPANY_CIN}</span></span>
              <span>Last updated<br /><span className="text-black">{LAST_UPDATED}</span></span>
              <span className="sm:text-right">Jurisdiction<br /><span className="text-black">{JURISDICTION}</span></span>
            </div>
          </section>

          {/* Mobile doc selector */}
          <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 lg:hidden">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 rounded-[10px] px-3 py-2 font-mono text-[10.5px] uppercase tracking-[0.1em] ${
                  activeTab === tab.id ? 'bg-[#0A0A0A] text-white' : 'border border-black/[0.12] text-black/60'
                }`}
              >
                {tab.num} {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 pb-16 lg:grid-cols-12">
            {/* Index */}
            <aside className="hidden lg:col-span-4 lg:block xl:col-span-3">
              <div className="sticky top-24">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-black/45">Documents</p>
                <nav className="mt-3 border-t border-black/[0.12]" aria-label="Legal documents">
                  {TABS.map((tab) => {
                    const on = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className="group relative flex w-full items-baseline gap-4 border-b border-black/[0.12] py-4 text-left"
                      >
                        <span className={`font-mono text-[10.5px] tracking-[0.12em] ${on ? 'text-black' : 'text-black/35'}`}>{tab.num}</span>
                        <span
                          className={`font-display text-[19px] font-medium tracking-[-0.025em] transition-colors duration-300 ${
                            on ? 'text-black' : 'text-black/40 group-hover:text-black/75'
                          }`}
                        >
                          {tab.label}
                        </span>
                        {on && <motion.span layoutId="legal-active" className="absolute -left-0 bottom-[-1px] h-px w-full bg-[#0A0A0A]" />}
                      </button>
                    );
                  })}
                </nav>

                <div className="mt-8 rounded-[18px] bg-[#0B0B0C] p-5 text-white">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/45">Registered office</p>
                  <p className="mt-2 text-[14px] leading-[1.6] text-white/80">{REGISTERED_OFFICE}</p>
                  <div className="mt-4 space-y-1 border-t border-white/10 pt-4 font-mono text-[10.5px] uppercase tracking-[0.1em] text-white/50">
                    <div>GSTIN <span className="text-white">{COMPANY_GSTIN}</span></div>
                    <div>PAN <span className="text-white">{COMPANY_PAN}</span></div>
                  </div>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="mt-5 inline-flex h-10 items-center gap-2 rounded-[12px] bg-white pl-3.5 pr-3 font-display text-[13.5px] font-medium text-black"
                  >
                    {CONTACT_EMAIL} <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </aside>

            {/* Document */}
            <motion.article
              key={currentTabData.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[18px] border border-black/[0.07] bg-white lg:col-span-8 xl:col-span-9"
            >
              <div className="border-b border-black/[0.07] p-6 sm:p-10">
                <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em] text-black/45">
                  <span className="flex items-center gap-2"><span className="h-[5px] w-[5px] bg-black" />{currentTabData.docNum}</span>
                  <span className="hidden sm:block">Effective {LAST_UPDATED}</span>
                </div>
                <h1 className="mt-8 max-w-[820px] font-display text-[34px] font-medium leading-[1.05] tracking-[-0.04em] sm:text-[48px]">
                  {currentTabData.title}
                </h1>
                <p className="mt-4 max-w-[640px] text-[16px] leading-[1.6] text-black/55">{currentTabData.description}</p>
              </div>

              <div className="legal-doc-body max-w-[860px] px-6 py-8 text-neutral-800 sm:px-10 sm:py-10">
                {activeTab === 'terms' && <TermsDocument />}
                {activeTab === 'privacy' && <PrivacyDocument />}
                {activeTab === 'refund' && <RefundDocument />}
                {activeTab === 'cookies' && <CookieDocument />}
                {activeTab === 'disclaimer' && <DisclaimerDocument />}
                {activeTab === 'grievance' && <GrievanceDocument />}
              </div>

              <button
                type="button"
                onClick={() => setActiveTab(next.id)}
                className="group flex w-full items-center justify-between border-t border-black/[0.07] p-6 text-left transition-colors hover:bg-[#F6F6F4] sm:p-10"
              >
                <span>
                  <span className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-black/45">Next document · {next.num}</span>
                  <span className="mt-2 block font-display text-[26px] font-medium tracking-[-0.03em] sm:text-[32px]">{next.title}</span>
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#0A0A0A] text-white transition-transform duration-500 group-hover:translate-x-1">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </button>
            </motion.article>
          </div>

          <footer className="flex flex-col gap-2 border-t border-black/[0.12] py-6 font-mono text-[10.5px] uppercase tracking-[0.1em] text-black/45 sm:flex-row sm:justify-between">
            <span>© 2026 {COMPANY_NAME} · Registered under Companies Act, 2013</span>
            <span>Grievance officer · {GRIEVANCE_OFFICER}</span>
          </footer>
        </div>
      </div>
    </motion.div>
  );
}
