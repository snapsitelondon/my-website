"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const props = [
  {
    num: "01",
    title: "No money down.",
    body: "We build your site completely free of charge. No hidden costs, no setup fees, no catch. You pay £29 a month once the site goes live — and not a penny before.",
  },
  {
    num: "02",
    title: "Live in 48 hours.",
    body: "We move fast. Fill in a short form today, and your site is online within two working days. While your competitors are still waiting on a quote, you're already showing up on Google.",
  },
  {
    num: "03",
    title: "We handle everything.",
    body: "Hosting, security, updates, edits — all included in the monthly fee. You run the business. We'll keep the website working.",
  },
];

function PropItem({
  num,
  title,
  body,
  index,
}: {
  num: string;
  title: string;
  body: string;
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-[auto_1fr] gap-8 md:gap-16 py-12 md:py-16 border-b border-border last:border-0"
    >
      {/* Number */}
      <div className="pt-1">
        <span className="font-display text-[clamp(48px,6vw,72px)] leading-none text-text-subtle select-none">
          {num}
        </span>
      </div>

      {/* Content */}
      <div className="pt-2 md:pt-4">
        <h3 className="font-display text-[clamp(28px,3.5vw,44px)] leading-tight tracking-tight mb-4 text-text">
          {title}
        </h3>
        <p className="text-text-muted text-base md:text-lg leading-relaxed max-w-xl font-sans">
          {body}
        </p>
      </div>
    </motion.div>
  );
}

export default function ValueProps() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="max-w-7xl mx-auto px-6 py-24 md:py-36">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-4"
      >
        <p className="text-[11px] tracking-[0.22em] uppercase text-accent font-sans font-medium">
          Why SnapSite
        </p>
      </motion.div>

      <div>
        {props.map((p, i) => (
          <PropItem key={p.num} {...p} index={i} />
        ))}
      </div>
    </section>
  );
}
