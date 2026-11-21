import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import PixelatedIcon from './PixelatedIcon';

export default function Hero({ onContact, isLoaded = true }) {
  const [isBtnHovered, setIsBtnHovered] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 24, mass: 0.45 });
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 24, mass: 0.45 });
  const hillX = useTransform(smoothX, [-0.5, 0.5], [-3, 3]);
  const hillY = useTransform(smoothY, [-0.5, 0.5], [-2, 2]);
  const foregroundX = useTransform(smoothX, [-0.5, 0.5], [-11, 11]);
  const foregroundY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);

  const capabilityTicker = ['Brand Systems', 'AI', 'Websites', 'Creative Production', 'Digital Products', 'Growth'];

  const ventures = [
    {
      id: 'repixelx',
      name: 'RepixelX Labs',
      descriptor: '// Brand × Technology',
      tag: 'VENTURE 01 / 02',
      image: '/assets/venture-repixelx-labs-blue.webp',
    },
    {
      id: 'repixelx-studio',
      name: 'RepixelX Studio',
      descriptor: '// Creative × Digital',
      tag: 'VENTURE 02 / 02',
      image: '/assets/venture-repixelx-studio-red.webp',
    },
  ];

  // Auto-shift venture slides every 5.0 seconds with smooth crossfade
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % ventures.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [ventures.length]);

  const nextSlide = (e) => {
    e.stopPropagation();
    setActiveSlide((prev) => (prev + 1) % ventures.length);
  };

  const clientLogos = [
    {
      src: '/assets/client-showcase/prem-sweets.svg',
      alt: 'Prem Sweets',
      service: 'Brand',
      className: 'h-[27px] sm:h-[30px] md:h-[33px]',
    },
    {
      src: '/assets/client-showcase/nimbark-organic-hero-dark.png',
      alt: 'Nimbark Organic',
      service: 'Branding',
      className: 'h-[26px] sm:h-[30px] md:h-[32px]',
    },
    { src: '/assets/client-logos/03-hdfc-bank.png', alt: 'HDFC Bank', service: 'Digital', className: 'h-[24px] sm:h-[27px] md:h-[30px]' },
    { src: '/assets/client-logos/04-novelle.png', alt: 'Novelle', service: 'Packaging', className: 'h-[24px] sm:h-[28px] md:h-[30px]' },
    { src: '/assets/client-logos/05-nd-chair-parts.png', alt: 'ND Chair Parts', service: 'Digital', className: 'h-[34px] sm:h-[40px] md:h-[44px]' },
    { src: '/assets/client-logos/18-burger-bazaar.png', alt: 'Burger Bazaar', service: 'Digital', className: 'h-[28px] sm:h-[32px] md:h-[35px]' },
    { src: '/assets/client-showcase/shaheen-express.png', alt: 'Shaheen Express', service: 'Campaign', className: 'h-[24px] sm:h-[28px] md:h-[30px]' },
    { src: '/assets/client-logos/club72-gym.png', alt: 'Club72 Gym', service: 'Brand', className: 'h-[20px] sm:h-[23px] md:h-[26px]' },
    { src: '/assets/client-logos/01-mera-halwai.png', alt: 'Mera Halwai', service: 'Packaging', className: 'h-[24px] sm:h-[28px] md:h-[30px]' },
    {
      src: '/assets/client-logos/the-seafu.png',
      alt: 'THE SEAFU',
      service: 'Brand',
      className: 'h-[17px] sm:h-[19px] md:h-[21px]',
    },
    { src: '/assets/client-logos/17-harvest-table-co.png', alt: 'Harvest Table Co.', service: 'Brand' },
    { src: '/assets/client-logos/06-ara-the-beauty-club.png', alt: 'Aura The Beauty Club', service: 'Digital', className: 'h-[27px] sm:h-[31px] md:h-[34px]' },
    { src: '/assets/client-logos/14-swizzle.png', alt: 'Swizzle', service: 'Web' },
    { src: '/assets/client-logos/12-imeanddesign.png', alt: 'IMD Design', service: 'Creative', className: 'h-[30px] sm:h-[35px] md:h-[39px]' },
    { src: '/assets/client-logos/niara-fashion.png', alt: 'Niara Fashion', service: 'Brand', className: 'h-[23px] sm:h-[26px] md:h-[29px]' },
    { src: '/assets/client-showcase/mango.png', alt: 'Mango', service: 'Growth' },
    { src: '/assets/client-logos/hanji-bhanji.png', alt: 'Hanji Bhanji', service: 'Brand', className: 'h-[32px] sm:h-[36px] md:h-[40px]' },
    { src: '/assets/client-logos/15-the-bark-yard.png', alt: 'The Bark Yard', service: 'Brand', className: 'h-[25px] sm:h-[28px] md:h-[31px]' },
  ];

  const currentVenture = ventures[activeSlide];

  const handleHeroPointerMove = (event) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(x);
    pointerY.set(y);
  };

  const resetHeroPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleScrollToCapabilities = () => {
    const el = document.getElementById('what-we-do') || document.getElementById('expertise') || document.getElementById('ventures');
    if (el) {
      if (window.__lenis) {
        window.__lenis.scrollTo(el, { duration: 1.2 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      onMouseMove={handleHeroPointerMove}
      onMouseLeave={resetHeroPointer}
      className="relative w-full max-w-full overflow-hidden p-2 sm:p-3 bg-[#EDEFEF] min-h-screen flex flex-col"
    >
      {/* Outer Rounded Container with clean #EDEFEF and no gradient */}
      <div className="relative w-full max-w-full flex-1 rounded-[20px] sm:rounded-[24px] overflow-hidden bg-[#EDEFEF] flex flex-col justify-between pt-[11vh] sm:pt-[13vh] lg:pt-[15vh] pb-6 sm:pb-8 px-4 sm:px-10 lg:px-[5vw] min-h-[calc(100vh-20px)] shadow-[0_4px_30px_rgba(0,0,0,0.03)] border border-black/[0.04]">
        
        {/* Background Layer: Real image colours with a clean static blend */}
        <motion.div
          initial={{ opacity: 0, y: 45, scale: 1.05 }}
          animate={isLoaded ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 45, scale: 1.05 }}
          transition={{ duration: 1.45, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-x-0 bottom-0 pointer-events-none z-0 overflow-hidden flex items-end justify-center w-full h-[460px] sm:h-auto [mask-image:linear-gradient(to_bottom,transparent_0%,black_16%,black_100%)]"
          aria-hidden="true"
        >
          <motion.img
            src="/assets/kriyon-hill-render.png"
            alt=""
            style={{ x: hillX, y: hillY }}
            className="w-full h-full sm:h-auto object-cover md:object-contain object-bottom pointer-events-none block scale-135 sm:scale-[1.012] origin-bottom will-change-transform"
          />
          <motion.img
            src="/assets/kriyon-hill-render.png"
            alt=""
            style={{ x: foregroundX, y: foregroundY, maskImage: 'linear-gradient(to bottom, transparent 0%, transparent 64%, black 82%, black 100%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, transparent 64%, black 82%, black 100%)' }}
            className="absolute inset-0 w-full h-full sm:h-auto object-cover md:object-contain object-bottom pointer-events-none block scale-135 sm:scale-[1.025] origin-bottom opacity-55 will-change-transform"
          />
        </motion.div>

        {/* Hero Content Grid (Left Text & Right Rotating Venture Card) */}
        <div className="relative z-10 w-full max-w-[1600px] mx-auto flex flex-col lg:flex-row items-start justify-between gap-8 sm:gap-10 lg:gap-14 min-w-0">
          
          {/* Left Column: Parent Brand Headline, Copy & Action Group */}
          <div className="flex flex-col items-start text-left max-w-[640px] sm:max-w-[760px] xl:max-w-[820px] w-full min-w-0">
            
            {/* Main Headline: Dominant Parent Brand Presence */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="w-full min-w-0"
            >
              <h1 className="font-sans text-left tracking-tight min-w-0">
                <span className="text-[30px] min-[390px]:text-[34px] sm:text-[42px] md:text-[47px] lg:text-[52px] font-medium text-[#111111] tracking-[-0.03em] leading-[1.12] block">
                  Kriyon Group Pvt. Ltd.
                </span>
                <span className="text-[27px] min-[390px]:text-[31px] sm:text-[38px] md:text-[43px] lg:text-[47px] font-normal text-[#666666] tracking-[-0.025em] leading-[1.15] block mt-1 sm:mt-1.5">
                  Built for what comes next.
                </span>
              </h1>
            </motion.div>

            {/* Supporting Copy with Frosted Glass Reveal */}
            <p className="text-[14.5px] min-[390px]:text-[15px] sm:text-[16px] xl:text-[17px] text-[#444444] font-normal tracking-[-0.015em] leading-[1.6] max-w-[500px] sm:max-w-[560px] xl:max-w-[620px] mt-4 sm:mt-5 text-left font-sans">
              Bringing brand, technology, creative production and digital experience into one connected force for businesses ready to build bigger, move faster and grow further.
            </p>

            {/* CTA Buttons: Explore Capabilities & Start a Project */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.8, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 sm:mt-8 flex items-center gap-3 sm:gap-4 w-full sm:w-auto min-w-0"
            >
              {/* Primary Button: Explore Capabilities */}
              <button
                onClick={handleScrollToCapabilities}
                onMouseEnter={() => setIsBtnHovered(true)}
                onMouseLeave={() => setIsBtnHovered(false)}
                className="h-[50px] sm:h-[52px] flex-1 sm:flex-initial sm:w-[220px] inline-flex items-center justify-between bg-[#111111] hover:bg-black p-1.5 rounded-[18px] sm:rounded-[20px] transition-all duration-200 shadow-sm cursor-pointer group active:scale-95 focus:outline-none"
              >
                {/* Left Pixelated Icon Badge */}
                <div className="bg-white rounded-[12px] sm:rounded-[14px] h-[36px] sm:h-[40px] w-[40px] sm:w-[44px] flex items-center justify-center transition-transform group-hover:scale-105 shadow-sm overflow-hidden flex-shrink-0">
                  <PixelatedIcon className="w-[21px] sm:w-[24px] h-[10.5px] sm:h-[12px]" color="#111111" isHovered={isBtnHovered} />
                </div>
                {/* Centered Label */}
                <span className="text-[13.5px] sm:text-[14px] font-medium text-white px-2 tracking-tight whitespace-nowrap">
                  Explore Capabilities
                </span>
                <div className="w-1" />
              </button>

              {/* Secondary Button: Start a Project */}
              <button
                onClick={onContact}
                className="h-[50px] sm:h-[52px] flex-1 sm:flex-initial sm:w-[220px] px-5 sm:px-6 inline-flex items-center justify-between bg-white hover:bg-[#F9FAF9] rounded-[18px] sm:rounded-[20px] border border-black/[0.09] shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:border-black/20 hover:shadow-md transition-all duration-200 cursor-pointer group active:scale-95 focus:outline-none"
              >
                <span className="text-[13.5px] sm:text-[14px] font-medium text-[#111111] tracking-tight whitespace-nowrap">
                  Start a Project
                </span>
                <ArrowRight className="w-4 h-4 stroke-[1.6] text-[#222222] group-hover:text-black group-hover:translate-x-0.5 transition-transform duration-200 flex-shrink-0" />
              </button>
            </motion.div>

            {/* Quiet capability ticker, intentionally secondary to the CTAs */}
            <div className="mt-3 w-full max-w-[456px] overflow-hidden rounded-full border border-black/[0.045] bg-white/30 px-3 py-1.5 backdrop-blur-sm [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
              <motion.div
                animate={{ x: ['0%', '-50%'] }}
                transition={{ x: { repeat: Infinity, repeatType: 'loop', duration: 42, ease: 'linear' } }}
                className="flex w-max items-center"
              >
                {[0, 1].map((copy) => (
                  <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center gap-3 pr-3">
                    {capabilityTicker.map((item) => (
                      <span key={`${copy}-${item}`} className="inline-flex items-center gap-3 whitespace-nowrap text-[9px] font-medium uppercase tracking-[0.12em] text-black/36 sm:text-[9.5px]">
                        {item}
                        <span className="h-0.5 w-0.5 rounded-full bg-black/20" />
                      </span>
                    ))}
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Right Column: Controlled Floating Venture Card */}
          <div className="w-full lg:w-auto flex justify-center lg:justify-end pt-3 lg:pt-0">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isLoaded ? { opacity: 1, x: 0, y: [0, -4, 0] } : { opacity: 0, x: 20, y: 0 }}
              transition={{
                opacity: { duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] },
                x: { duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] },
                y: { duration: 6.5, delay: 1, repeat: Infinity, ease: 'easeInOut' },
              }}
              onClick={nextSlide}
              className={`relative backdrop-blur-2xl rounded-[18px] sm:rounded-[20px] p-1.5 w-full max-w-[350px] mx-auto lg:mx-0 transition-all duration-500 hover:-translate-y-1 group cursor-pointer overflow-hidden border ${
                currentVenture.id === 'repixelx-studio'
                  ? 'bg-gradient-to-b from-white/[0.96] to-[#FFF0F1]/[0.91] border-[#FFC8CD]/85 shadow-[0_14px_38px_rgba(156,33,48,0.12),inset_0_1px_0_rgba(255,255,255,0.98)] hover:border-[#F2A9B1] hover:shadow-[0_20px_50px_rgba(156,33,48,0.17)]'
                  : 'bg-gradient-to-b from-white/[0.96] to-[#EDF6FF]/[0.92] border-[#C2DEFA]/90 shadow-[0_14px_38px_rgba(31,105,178,0.12),inset_0_1px_0_rgba(255,255,255,0.98)] hover:border-[#9DC9F2] hover:shadow-[0_20px_50px_rgba(31,105,178,0.17)]'
              }`}
            >
              <motion.div
                aria-hidden="true"
                className={`pointer-events-none absolute -inset-8 -z-10 rounded-[32px] blur-2xl ${currentVenture.id === 'repixelx-studio' ? 'bg-[#F36A78]/20' : 'bg-[#64B8FF]/20'}`}
                animate={isLoaded ? { opacity: [0.2, 0.42, 0.2], scale: [0.98, 1.025, 0.98] } : { opacity: 0 }}
                transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Inner Image Container */}
              <div className="relative rounded-[13px] sm:rounded-[15px] overflow-hidden aspect-[1.3] bg-white border border-black/[0.03]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentVenture.id}
                    src={currentVenture.image}
                    alt={currentVenture.name}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 select-none"
                  />
                </AnimatePresence>
              </div>

              {/* Bottom Information: Venture Name + Descriptor + Sleek Minimal Arrow */}
              <div className="flex items-center justify-between px-2.5 pt-3 pb-1.5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentVenture.id}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -3 }}
                    transition={{ duration: 0.3 }}
                    className="text-left"
                  >
                    <h3 className="text-[15px] sm:text-[16px] font-medium text-[#111111] leading-tight tracking-[-0.015em]">
                      {currentVenture.name}
                    </h3>
                    <span className="text-[12px] font-normal text-[#71717A] tracking-tight mt-0.5 block font-sans">
                      {currentVenture.descriptor}
                    </span>
                  </motion.div>
                </AnimatePresence>

                <div className="flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 rounded-full ${currentVenture.id === 'repixelx-studio' ? 'bg-[#D94D5D] shadow-[0_0_0_4px_rgba(217,77,93,0.12)]' : 'bg-[#3D91DD] shadow-[0_0_0_4px_rgba(61,145,221,0.12)]'}`} aria-hidden="true" />
                  <div className={`w-7 h-7 flex items-center justify-center group-hover:translate-x-0.5 transition-all duration-200 ${currentVenture.id === 'repixelx-studio' ? 'text-[#8B5360] group-hover:text-[#761A27]' : 'text-[#54738F] group-hover:text-[#124F84]'}`}>
                  <ArrowRight className="w-4 h-4 stroke-[1.75]" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Area: Real Company Proof & Client Logo Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-[1540px] mx-auto pt-10 sm:pt-12 mt-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-12 pb-2 min-w-0"
        >
          {/* Bottom-Left Trust Proof Block with clean drop-shadow */}
          <div className="flex flex-col text-left w-fit max-w-[440px] lg:max-w-[460px] shrink-0 min-w-0 rounded-[16px] border border-white/10 bg-black/[0.64] px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.16)] sm:border-transparent sm:bg-transparent sm:px-0 sm:py-0 sm:shadow-none">
            <h4 className="text-[14.5px] sm:text-[16px] md:text-[17px] font-medium text-white tracking-tight leading-[1.3]">
              38+ brands across the group
            </h4>
            <p className="text-[13px] sm:text-[14px] md:text-[14.5px] font-normal leading-[1.45] text-white/75 mt-1 sm:mt-1.5 font-sans">
              Across brand, technology, creative production and digital presence.
            </p>
          </div>

          {/* Bottom Client Logo Bar on clean horizontal baseline with wider area, reduced gap & bright white logos */}
          <div className="w-full min-w-0 flex-1 max-w-full lg:max-w-[920px] xl:max-w-[1020px] overflow-hidden relative [mask-image:linear-gradient(to_right,transparent_0%,black_7%,black_93%,transparent_100%)] py-3 px-4 sm:px-7">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: 'loop',
                  duration: 42,
                  ease: 'linear',
                },
              }}
              className="flex w-max items-center whitespace-nowrap py-1.5"
            >
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  aria-hidden={copy === 1}
                  className="flex shrink-0 items-center gap-8 pr-8 sm:gap-10 sm:pr-10 md:gap-12 md:pr-12"
                >
                  {clientLogos.map((logo) => (
                    <div key={`${copy}-${logo.alt}`} className="group/logo relative flex h-[50px] shrink-0 items-center justify-center pb-2">
                      <img
                        src={logo.src}
                        alt={copy === 0 ? logo.alt : ''}
                        className={`${
                          logo.className || 'h-[24px] sm:h-[28px] md:h-[30px]'
                        } w-auto max-w-[130px] object-contain opacity-80 transition-all duration-300 group-hover/logo:scale-[1.035] group-hover/logo:opacity-100 filter brightness-0 invert drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)] flex-shrink-0`}
                      />
                      <span className="pointer-events-none absolute bottom-0 hidden rounded-full bg-black/48 px-1.5 py-0.5 text-[8px] font-medium uppercase tracking-[0.12em] text-white/90 opacity-0 backdrop-blur-md transition-all duration-300 group-hover/logo:-translate-y-0.5 group-hover/logo:opacity-100 sm:block">
                        {logo.service}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
