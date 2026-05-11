"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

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
          <span>⭐ {site.rating}/5</span>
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
}: {
  work: (typeof sampleWork)[0];
  index: number;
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
        className="tilt-card group bg-bg-2 border border-border rounded-2xl overflow-hidden hover:border-text-subtle transition-colors duration-300"
        style={{ perspective: 800 }}
      >
        {/* Mock site preview */}
        <div className="p-4 bg-black/20">
          <MockBrowser site={site} />
        </div>

        {/* Card footer */}
        <div className="px-5 py-4 flex items-center justify-between">
          <div>
            <p className="text-text text-sm font-medium font-sans">{work.business}</p>
            <p className="text-text-muted text-xs font-sans mt-0.5">
              {work.trade} · {work.location}
            </p>
          </div>
          <span className="text-[10px] tracking-widest uppercase font-sans text-text-subtle border border-border px-2.5 py-1 rounded-full">
            {work.tag}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

function SiteOfTheDay() {
  const [current, setCurrent] = useState(0);
  const inView = useInView(useRef(null), { once: false });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % mockSites.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="bg-bg-2 border border-border rounded-2xl overflow-hidden"
    >
      <div className="px-5 pt-5 pb-3 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <p className="text-[11px] tracking-[0.15em] uppercase text-text-muted font-sans font-medium">
            Live preview — rotating
          </p>
        </div>
        <div className="flex gap-1">
          {mockSites.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                i === current ? "bg-accent" : "bg-border"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="p-4 relative overflow-hidden min-h-[200px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <MockBrowser site={mockSites[current]} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="px-5 pb-5 pt-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <p className="font-sans text-sm font-medium text-text">
              {mockSites[current].name}
            </p>
            <p className="font-sans text-xs text-text-muted mt-0.5">
              {mockSites[current].trade}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function Work() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-60px" });

  return (
    <section className="max-w-7xl mx-auto px-6 py-24 md:py-36">
      <div className="grid md:grid-cols-[1fr_auto] gap-6 items-end mb-16">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 24 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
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

        <motion.div
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="hidden md:block w-72"
        >
          <SiteOfTheDay />
        </motion.div>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {sampleWork.map((work, i) => (
          <TiltCard key={work.id} work={work} index={i} />
        ))}
      </div>

      {/* Mobile site of the day */}
      <div className="mt-8 md:hidden">
        <SiteOfTheDay />
      </div>
    </section>
  );
}
