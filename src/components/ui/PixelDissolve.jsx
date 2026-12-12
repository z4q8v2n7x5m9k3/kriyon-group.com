import { motion } from 'framer-motion';

const SMALL = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches;

// Quiet headline reveal: a soft rise with a short blur-to-sharp settle.
export default function PixelDissolve({ as = 'div', children, className = '', delay = 0 }) {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      initial={SMALL ? { opacity: 0, y: 10 } : { opacity: 0, y: 14, filter: 'blur(6px)' }}
      whileInView={SMALL ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: SMALL ? '-20px' : '-60px' }}
      transition={{ duration: 1.1, delay: delay / 1000, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Tag>
  );
}
