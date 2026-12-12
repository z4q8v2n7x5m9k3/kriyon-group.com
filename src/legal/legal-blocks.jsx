export function ClauseHeading({ id, num, title }) {
  return (
    <h2
      id={id}
      className="mt-10 flex scroll-mt-32 flex-wrap items-baseline gap-x-3 gap-y-2 border-b border-black/[0.08] pb-3 font-display text-[21px] font-medium leading-snug tracking-[-0.025em] text-[#0A0A0A] first:mt-0 sm:mt-14 sm:pb-4 sm:text-[24px]"
    >
      <span className="inline-flex h-6 min-w-[2rem] shrink-0 items-center justify-center rounded-[6px] bg-[#0A0A0A] px-2 font-mono text-[11px] font-medium tabular-nums text-white">
        {num}
      </span>
      <span className="min-w-0 flex-1">{title}</span>
    </h2>
  );
}

export function ClauseSub({ children }) {
  return (
    <h3 className="mt-6 font-display text-[16.5px] font-medium leading-snug tracking-[-0.015em] text-[#0A0A0A]">{children}</h3>
  );
}

export function LegalP({ children }) {
  return (
    <p className="mb-4 max-w-[72ch] text-[16px] leading-[1.65] text-neutral-600 last:mb-0">
      {children}
    </p>
  );
}

const hbStyles = {
  neutral: "border-l-black/30 bg-[#F6F6F4] text-neutral-800",
  red: "border-l-[#C2410C] bg-[#FBF4EF] text-neutral-900",
  blue: "border-l-[#0A0A0A] bg-[#F6F6F4] text-neutral-900",
  green: "border-l-[#8CCB3B] bg-[#F6F6F4] text-neutral-900",
  dark: "border-l-white/30 bg-[#0B0B0C] text-white/80",
};

export function HighlightBox({ variant = "neutral", children }) {
  return (
    <div
      className={`my-6 max-w-[72ch] rounded-[12px] border border-black/[0.06] py-3.5 pl-4 pr-4 text-[15px] leading-[1.6] border-l-[3px] ${hbStyles[variant] || hbStyles.neutral}`}
    >
      {children}
    </div>
  );
}

export function InfoTable({ children }) {
  return (
    <div className="my-6 w-full max-w-full overflow-x-auto rounded-[14px] border border-black/[0.08]">
      <table className="w-full min-w-[320px] border-collapse text-left text-[15px] text-neutral-600">
        {children}
      </table>
    </div>
  );
}

export function InfoThead({ children }) {
  return (
    <thead>
      <tr className="border-b border-black/[0.08] bg-[#F6F6F4] font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-black/55">
        {children}
      </tr>
    </thead>
  );
}

export function InfoTh({ children, className = "" }) {
  return <th className={`px-4 py-3.5 font-semibold ${className}`}>{children}</th>;
}

export function InfoTbody({ children }) {
  return <tbody className="bg-white">{children}</tbody>;
}

export function InfoTr({ children, striped }) {
  return (
    <tr
      className={
        striped
          ? "bg-neutral-50/80 [&>td]:border-b [&>td]:border-neutral-100"
          : "[&>td]:border-b [&>td]:border-neutral-100"
      }
    >
      {children}
    </tr>
  );
}

export function InfoTd({ children, bold, className = "" }) {
  return (
    <td
      className={`px-4 py-3 align-top ${bold ? "font-semibold text-neutral-900" : ""} ${className}`}
    >
      {children}
    </td>
  );
}

export function CorpCard({ title, children }) {
  return (
    <div className="my-6 w-full rounded-[14px] bg-[#F6F6F4] px-5 py-6 sm:px-7 sm:py-7">
      <div className="mb-5 border-b border-black/[0.08] pb-3 font-display text-[17px] font-medium tracking-[-0.02em] text-[#0A0A0A]">
        {title}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-5">{children}</div>
    </div>
  );
}

export function CorpRow({ label, value }) {
  return (
    <div className="flex flex-col gap-1.5 text-[15px]">
      <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-black/45">
        {label}
      </span>
      <span className="font-medium leading-snug text-neutral-800">{value}</span>
    </div>
  );
}

export function Divider() {
  return <hr className="my-8 border-neutral-200 sm:my-9" />;
}

export function LegalList({ items }) {
  return (
    <ul className="my-4 max-w-[72ch] list-none space-y-3 pl-0">
      {items.map((item, i) => (
        <li
          key={i}
          className="relative pl-5 text-[16px] leading-[1.65] text-neutral-600 before:absolute before:left-0 before:top-[0.55em] before:h-1.5 before:w-1.5 before:bg-black/40 before:content-['']"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export function CheckList({ items }) {
  return (
    <ul className="my-4 max-w-[72ch] list-none space-y-3 pl-0">
      {items.map((item, i) => (
        <li
          key={i}
          className="relative pl-7 text-[16px] leading-[1.65] text-neutral-600 before:absolute before:left-0 before:font-semibold before:text-black before:content-['✓']"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export function SubNav({ links }) {
  const handleClick = (e, href) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      className="mb-10 max-w-[72ch] rounded-[14px] bg-[#F6F6F4] px-4 py-4 sm:px-5 sm:py-5"
      aria-label="Table of contents"
    >
      <p className="mb-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-black/45">
        Sections
      </p>
      <div className="flex flex-wrap gap-2">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={(e) => handleClick(e, l.href)}
            className="inline-flex min-h-9 items-center rounded-[10px] bg-white px-3.5 py-2 text-[13px] font-medium leading-none text-black/70 transition-colors hover:bg-[#0A0A0A] hover:text-white"
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
