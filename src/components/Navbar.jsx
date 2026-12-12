import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, Phone, X } from 'lucide-react';

const navItems = [
  { label: 'Clients', href: '#clients', number: '01' },
  { label: 'Ventures', href: '#ventures', number: '02' },
  { label: 'Why Kriyon', href: '#why-kriyon', number: '03' },
  { label: 'Services', href: '#what-we-do', number: '04' },
  { label: 'Vision', href: '#vision', number: '05' },
  { label: 'Contact', href: '/contact', number: '06' },
  { label: 'Legal', href: 'legal', number: '07' },
];

export default function Navbar({ onContact, onNavigateContact, onNavigateHome, onOpenLegal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const closeOnDesktop = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener('resize', closeOnDesktop);
    return () => window.removeEventListener('resize', closeOnDesktop);
  }, []);

  const startProject = () => {
    setMenuOpen(false);
    if (onNavigateContact) onNavigateContact();
    else window.location.href = '/contact';
  };

  const goHome = () => {
    setMenuOpen(false);
    if (onNavigateHome) onNavigateHome();
    else window.location.href = '/';
  };

  const handleNavClick = (href) => {
    setMenuOpen(false);
    if (href === 'legal') {
      onOpenLegal?.();
      return;
    }
    if (href === '/contact') {
      if (onNavigateContact) onNavigateContact();
      else window.location.href = '/contact';
      return;
    }

    const element = document.querySelector(href);
    if (element) {
      if (window.__lenis) window.__lenis.scrollTo(element, { duration: 1.1 });
      else element.scrollIntoView({ behavior: 'smooth' });
    } else if (onNavigateHome) {
      onNavigateHome(href);
    }
  };

  const glassClass = isScrolled || menuOpen
    ? 'bg-white/[0.88] backdrop-blur-2xl border-white/90 shadow-[0_12px_40px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.95)]'
    : 'bg-white/[0.95] backdrop-blur-xl border-black/[0.055] shadow-[0_4px_20px_rgba(0,0,0,0.04)]';

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-[12px] z-40 px-3 sm:top-[20px] sm:px-8 lg:top-[24px] lg:px-10 pointer-events-none"
    >
      <div className="mx-auto w-full max-w-[1600px]">
        
        {/* MOBILE HEADER */}
        <div className="relative lg:hidden">
          <div className={`pointer-events-auto flex h-[54px] w-full items-center gap-1.5 rounded-[16px] border pl-4 pr-1.5 transition-all duration-300 ${glassClass}`}>
            <button onClick={goHome} className="mr-auto flex items-center active:opacity-70" aria-label="Go to Kriyon homepage">
              <img src="/assets/kriyon-logo-official-black.png" alt="Kriyon Group" className="h-[19px] w-auto" />
            </button>
            <button onClick={startProject} className="flex h-[40px] items-center rounded-[12px] bg-[#8CCB3B] px-3.5 text-[13px] font-medium text-[#0A0A0A] active:scale-95 transition-transform">
              Start a project
            </button>
            <button onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} className="flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-[#0A0A0A] text-white active:scale-95 transition-transform">
              {menuOpen ? <X className="h-[17px] w-[17px]" /> : <Menu className="h-[17px] w-[17px]" />}
            </button>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }} className="pointer-events-auto absolute inset-x-0 top-[62px] overflow-hidden rounded-[18px] border border-black/[0.06] bg-white p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.25)]">
                <nav>
                  {navItems.map((item) => (
                    <button key={item.href} onClick={() => handleNavClick(item.href)} className="flex w-full items-center justify-between border-b border-black/[0.06] px-3 py-3.5 text-left last:border-b-0 active:bg-black/[0.04]">
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-[10px] tracking-[0.12em] text-black/35">{item.number}</span>
                        <span className="font-display text-[18px] font-medium tracking-[-0.02em] text-[#0A0A0A]">{item.label}</span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-black/30" />
                    </button>
                  ))}
                </nav>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <a href="tel:+919622121100" className="flex h-[48px] items-center justify-center gap-2 rounded-[12px] bg-[#F3F3F1] text-[14px] font-medium text-[#0A0A0A]">
                    <Phone className="h-3.5 w-3.5" /> Call
                  </a>
                  <a href="https://wa.me/919622121100" target="_blank" rel="noopener noreferrer" className="flex h-[48px] items-center justify-center gap-2 rounded-[12px] bg-[#8CCB3B] text-[14px] font-medium text-[#0A0A0A]">
                    <img src="/assets/whatsapp-icon.svg" alt="" className="h-[17px] w-[17px] brightness-0" /> WhatsApp
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* TABLET & DESKTOP HEADER */}
        <div className="hidden items-center justify-between lg:flex">
          <div className={`pointer-events-auto flex h-[48px] items-center gap-[28px] rounded-full border pl-5 pr-7 transition-all duration-300 ${glassClass}`}>
            <button onClick={goHome} className="group flex items-center cursor-pointer" aria-label="Go to Kriyon homepage">
              <img src="/assets/kriyon-logo-official-black.png" alt="Kriyon Group" className="h-[15px] w-auto transition-opacity group-hover:opacity-70" />
            </button>
            <span className="h-4 w-px bg-black/10" />
            <nav className="flex items-center gap-[22px]">
              {navItems.map((item) => (
                <button key={item.label} onClick={() => handleNavClick(item.href)} className="text-[13.5px] font-medium tracking-tight text-[#1A1A1A]/75 transition-colors hover:text-[#000000] cursor-pointer">
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="pointer-events-auto flex items-center gap-2">
            <a href="tel:+919622121100" aria-label="Call Kriyon" className={`inline-flex h-[46px] w-[46px] items-center justify-center rounded-[14px] border text-[#111111] transition-all hover:bg-white active:scale-95 ${glassClass}`}>
              <Phone className="h-3.5 w-3.5 stroke-[1.9]" />
            </a>
            <a href="https://wa.me/919622121100" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className={`inline-flex h-[46px] w-[46px] items-center justify-center rounded-[14px] border transition-all hover:bg-white active:scale-95 ${glassClass}`}>
              <img src="/assets/whatsapp-icon.svg" alt="WhatsApp" className="h-[21px] w-[21px] object-contain" />
            </a>
            <button onClick={startProject} className="group flex h-[46px] items-center gap-2 rounded-[14px] bg-[#8CCB3B] pl-5 pr-4 text-[14px] font-medium tracking-tight text-[#0A0A0A] transition-colors hover:bg-[#97D646] active:scale-95 cursor-pointer">
              Start a project
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

      </div>
    </motion.header>
  );
}
