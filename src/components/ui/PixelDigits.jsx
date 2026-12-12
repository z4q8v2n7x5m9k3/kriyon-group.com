import { motion } from 'framer-motion';

// 5x7 bitmap glyphs, drawn as squares to match the pixel wordmark.
const GLYPHS = {
  0: ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  1: ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  2: ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
  3: ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  4: ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  5: ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  6: ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
  7: ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  9: ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
  '+': ['00000', '00100', '00100', '11111', '00100', '00100', '00000'],
};

export default function PixelDigits({ value, cell = 8, gap = 1.5, className = '', ink = '#0A0A0A', animate = true }) {
  const chars = String(value).split('');
  const advance = 6; // 5 columns + 1 spacing
  const width = chars.length * advance - 1;
  const pixels = [];
  chars.forEach((ch, ci) => {
    const g = GLYPHS[ch];
    if (!g) return;
    g.forEach((row, y) => {
      row.split('').forEach((bit, x) => {
        if (bit === '1') pixels.push({ x: ci * advance + x, y, key: `${ci}-${x}-${y}` });
      });
    });
  });

  return (
    <svg
      viewBox={`0 0 ${width} 7`}
      width={width * cell}
      height={7 * cell}
      className={`block ${className}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label={String(value)}
    >
      {pixels.map((p) => (
        <motion.rect
          key={p.key}
          x={p.x + gap / cell / 2}
          y={p.y + gap / cell / 2}
          width={1 - gap / cell}
          height={1 - gap / cell}
          fill={ink}
          className="transition-[fill] duration-300 group-hover:fill-[#8CCB3B]"
          style={{ transitionDelay: `${p.x * 25}ms` }}
          initial={animate ? { opacity: 0 } : false}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.18, delay: p.x * 0.035 + ((p.x * 7 + p.y * 13) % 10) * 0.025 }}
        />
      ))}
    </svg>
  );
}
