import { motion } from 'framer-motion';
import PixelatedIcon from '../components/PixelatedIcon';
import PixelText from '../components/PixelText';
import { clients } from '../data/clients';

const ease = [0.16, 1, 0.3, 1];

const logoSize = {
  large: 'max-h-[76%] max-w-[80%]',
  wideLarge: 'max-h-[66%] max-w-[88%]',
  wide: 'max-h-[52%] max-w-[84%]',
  small: 'max-h-[42%] max-w-[68%]',
  default: 'max-h-[60%] max-w-[76%]',
};

const getLogoFilter = (client) => {
  if (client.name === 'Prem Sweets') return 'grayscale(1) contrast(1.03) brightness(0.93)';
  if (client.lightSource) return 'grayscale(1) saturate(0) brightness(0) opacity(0.56)';
  if (client.darkSource) return 'grayscale(1) saturate(0) brightness(0.38) contrast(1.12)';
  if (client.preserveDetail) return 'grayscale(1) saturate(0) contrast(1.08) brightness(0.78)';
  return 'grayscale(1) saturate(0) contrast(0) brightness(0.87)';
};

const getLogoClass = (client) => {
  if (client.framing === 'hanji') {
    return 'h-[125%] w-[125%] max-w-none object-contain';
  }

  return `${logoSize[client.size || 'default']} h-auto w-auto object-contain`;
};

function ClientCard({ client, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.55, delay: Math.min(index % 5, 4) * 0.04, ease }}
      title={client.name}
      className="group relative flex h-[138px] items-center justify-center overflow-hidden rounded-[18px] border border-white/75 bg-white/[0.22] px-5 py-5 shadow-[0_6px_20px_rgba(0,0,0,0.018)] transition-all duration-500 hover:-translate-y-0.5 hover:border-white hover:bg-white/[0.34] hover:shadow-[0_12px_28px_rgba(0,0,0,0.035)] sm:h-[150px] sm:rounded-[20px] lg:h-[164px]"
    >
      {client.logo ? (
        <img
          src={client.logo}
          alt={client.name}
          loading="lazy"
          className={`${getLogoClass(client)} opacity-[0.88] transition-all duration-500 group-hover:scale-[1.025] group-hover:opacity-100 drop-shadow-[0_2px_6px_rgba(0,0,0,0.06)]`}
          style={{ filter: getLogoFilter(client) }}
        />
      ) : (
        <span className="max-w-[190px] text-center text-[12px] font-medium leading-[1.4] tracking-[-0.01em] text-black/48 transition-colors duration-300 group-hover:text-black/68 sm:text-[13px]">
          {client.name}
        </span>
      )}
    </motion.article>
  );
}

export default function ClientsPage() {
  return (
    <main className="min-h-screen bg-[#EBEBED] px-4 pb-16 pt-28 text-[#0A0A0A] sm:px-8 sm:pb-20 sm:pt-36 lg:px-12 lg:pb-24 lg:pt-40">
      <div className="mx-auto w-full max-w-[1500px]">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease }}
          className="mb-8 sm:mb-10 lg:mb-12"
        >
          <div className="mb-3 inline-flex items-center gap-2.5 select-none">
            <PixelatedIcon className="h-[10.5px] w-[20px]" color="#111111" />
            <span className="text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#111111] sm:text-[12px]">
              <PixelText text="01 // SELECTED CLIENTS" delay={0.06} />
            </span>
          </div>

          <h1 className="text-[34px] font-medium leading-[1.06] tracking-[-0.04em] sm:text-[44px] md:text-[52px] lg:text-[58px]">
            In good company.
          </h1>
          <p className="mt-3 flex items-baseline gap-2 text-[14px] text-black/50 sm:text-[15px]">
            <span className="text-[19px] font-semibold tracking-[-0.03em] text-black sm:text-[21px]">40+</span>
            <span>brands we’ve helped bring to life.</span>
          </p>
        </motion.header>

        <section aria-label="All clients" className="grid grid-cols-2 gap-3 border-t border-black/[0.07] pt-6 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-4 xl:grid-cols-5">
          {clients.map((client, index) => (
            <ClientCard key={client.name} client={client} index={index} />
          ))}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.55, ease }}
            className="group relative flex h-[138px] flex-col items-center justify-center overflow-hidden rounded-[18px] border border-black/[0.09] bg-[#151515] px-5 py-5 text-center text-white shadow-[0_8px_24px_rgba(0,0,0,0.07)] sm:h-[150px] sm:rounded-[20px] lg:h-[164px]"
          >
            <strong className="text-[26px] font-medium tracking-[-0.045em] sm:text-[30px]">40+</strong>
            <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.2em] text-white/48">Brands &amp; projects</span>
          </motion.article>
        </section>
      </div>
    </main>
  );
}
