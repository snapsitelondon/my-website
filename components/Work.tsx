"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const mockSites = [
  {
    name: "Mercer Plumbing",
    trade: "Plumber · Manchester",
    color: "#1E3A5F",
    accent: "#4A9EE8",
    tagline: "Fast, reliable plumbing across Greater Manchester",
    rating: "4.9",
    jobs: "412 jobs",
  },
  {
    name: "Swift Electrical",
    trade: "Electrician · Birmingham",
    color: "#1A2E1A",
    accent: "#5BC45B",
    tagline: "NICEIC approved electricians. Free call-outs.",
    rating: "5.0",
    jobs: "287 jobs",
  },
  {
    name: "Apex Roofing",
    trade: "Roofer · Leeds",
    color: "#2E1A1A",
    accent: "#E87C4A",
    tagline: "25 years keeping Yorkshire dry",
    rating: "4.8",
    jobs: "531 jobs",
  },
];

const sampleWork = [
  {
    id: 1,
    business: "Mercer Plumbing",
    location: "Manchester",
    trade: "Plumber",
    tag: "Plumbing",
  },
  {
    id: 2,
    business: "Swift Electrical",
    location: "Birmingham",
    trade: "Electrician",
    tag: "Electrical",
  },
  {
    id: 3,
    business: "Green Turf Gardens",
    location: "Bristol",
    trade: "Landscaper",
    tag: "Landscaping",
  },
];

function MockBrowser({ site }: { site: (typeof mockSites)[0] }) {
  return (
    <div
      className="w-full rounded-lg overflow-hidden border border-white/10"
      style={{ background: site.color }}
    >
      {/* Browser chrome */}
      <div className="bg-black/20 px-3 py-2 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
        </div>
        <div className="flex-1 bg-black/20 rounded h-4 text-[8px] flex items-center px-2 text-white/40 font-sans">
          {site.name.toLowerCase().replace(" ", "")}.co.uk
        </div>
      </div>

      {/* Site content preview */}
      <div className="p-5">
        {/* Nav bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="font-sans font-bold text-white text-sm">
            {site.name}
          </div>
          <div
            className="text-[8px] font-sans font-bold px-2.5 py-1 rounded-full text-white"
            style={{ background: site.accent }}
          >
            CALL NOW
          </div>
        </div>

        {/* Hero area */}
        <div className="mb-5">
          <div className="font-sans font-bold text-white text-base leading-tight mb-2">
            {site.tagline}
          </div>
          <div className="text-[10px] text-white/60 font-sans mb-3">
            {site.trade}
          </div>
          <div
            className="inline-block text-[9px] font-sans font-bold px-3 py-1.5 rounded text-white"
            style={{ background: site.accent }}
          >
            Get a Free Quote
          </div>
        </div>

        {/* Stats strip */}
        <div className="flex gap-3 text-[9px] font-sans text-white/70 border-t border-white/10 pt-3">
          <span>{site.rating}/5</span>
          <span>·</span>
          <span>{site.jobs} completed</span>
          <span>·</span>
          <span>Fully insured</span>
        </div>
      </div>
    </div>
  );
}

function TiltCard({
  work,
  index,
  className = "",
}: {
  work: (typeof sampleWork)[0];
  index: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const site = mockSites[index];

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 48 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`flex flex-col ${className}`}
    >
      <motion.div
        data-hover
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="tilt-card group bg-bg-2 border border-border rounded-2xl overflow-hidden hover:border-text-subtle transition-colors duration-300 flex flex-col flex-1"
        style={{ perspective: 800 }}
      >
        {/* Mock site preview */}
        <div className="p-4 bg-black/20 flex-1">
          <MockBrowser site={site} />
        </div>

        {/* Card footer */}
        <div className="px-5 py-4 flex items-center justify-between border-t border-border">
          <div>
            <p className="text-text text-sm font-medium font-sans">{work.business}</p>
            <p className="text-text-muted text-xs font-sans mt-0.5">
              {work.trade} · {work.location}
            </p>
          </div>
          <span className="text-[10px] tracking-widest uppercase font-sans text-text-subtle border border-border px-2.5 py-1 rounded-md">
            {work.tag}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}


export default function Work() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-60px" });

  return (
    <section className="max-w-7xl mx-auto px-6 py-24 md:py-36">
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, y: 24 }}
        animate={titleInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <p className="text-[11px] tracking-[0.22em] uppercase text-accent font-sans font-medium mb-4">
          Sample work
        </p>
        <h2 className="font-display text-[clamp(36px,5vw,64px)] tracking-tight leading-tight max-w-lg text-text">
          Real sites.
          <br />
          Real businesses.
        </h2>
      </motion.div>

      {/* Asymmetric grid: 1 large left, 2 stacked right */}
      <div className="grid md:grid-cols-[1.35fr_1fr] gap-5 items-stretch">
        <TiltCard key={sampleWork[0].id} work={sampleWork[0]} index={0} className="flex-1" />
        <div className="flex flex-col gap-5">
          <TiltCard key={sampleWork[1].id} work={sampleWork[1]} index={1} className="flex-1" />
          <TiltCard key={sampleWork[2].id} work={sampleWork[2]} index={2} className="flex-1" />
        </div>
      </div>
    </section>
  );
}
