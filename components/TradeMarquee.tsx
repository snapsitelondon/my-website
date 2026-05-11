"use client";


const trades = [
  "Plumber",
  "Electrician",
  "Builder",
  "Roofer",
  "Decorator",
  "Carpenter",
  "Landscaper",
  "Hairdresser",
  "Cleaner",
  "Tiler",
  "Plasterer",
  "Gas Engineer",
  "Pest Control",
  "Locksmith",
  "Handyman",
  "Driveway Fitter",
];

function TradeItem({ trade }: { trade: string }) {
  return (
    <span className="flex items-center gap-10 px-5">
      <span className="text-[clamp(13px,1.4vw,15px)] font-sans font-medium tracking-[0.12em] uppercase text-text-muted whitespace-nowrap">
        {trade}
      </span>
      <span className="text-accent/50 font-sans font-light text-lg leading-none select-none flex-shrink-0">/</span>
    </span>
  );
}

export default function TradeMarquee() {
  const doubled = [...trades, ...trades];

  return (
    <section className="py-16 border-y border-border overflow-hidden relative">
      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-bg to-transparent z-10 pointer-events-none" />
      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-bg to-transparent z-10 pointer-events-none" />

      <div className="flex animate-marquee">
        {doubled.map((trade, i) => (
          <TradeItem key={i} trade={trade} />
        ))}
      </div>
    </section>
  );
}
