"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Fill in the form",
    body: "Tell us your trade, your location, and a bit about your business. Takes about three minutes.",
  },
  {
    step: "02",
    title: "We build it",
    body: "Our team designs and builds your site. No templates. No drag-and-drop nonsense. A real site, made for your trade.",
  },
  {
    step: "03",
    title: "You approve it",
    body: "We send you a preview link. If you want anything changed, we change it — same day, no questions asked.",
  },
  {
    step: "04",
    title: "Go live",
    body: "Your site goes live within 48 hours. From that point, £29 a month covers everything — hosting, updates, the lot.",
  },
];

function Step({
  step,
  title,
  body,
  index,
}: {
  step: string;
  title: string;
  body: string;
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative pl-12 md:pl-16 pb-16 last:pb-0"
    >
      {/* Dot on the line */}
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="absolute left-0 top-1 w-4 h-4 rounded-full border-2 border-accent bg-bg"
        style={{ marginLeft: "-8px" }}
      />

      <p className="text-[11px] tracking-[0.2em] uppercase text-accent font-medium mb-3 font-sans">
        Step {step}
      </p>
      <h3 className="font-display text-[clamp(22px,2.8vw,34px)] tracking-tight leading-tight mb-3 text-text">
        {title}
      </h3>
      <p className="text-text-muted text-base leading-relaxed max-w-md font-sans">
        {body}
      </p>
    </motion.div>
  );
}

export default function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-60px" });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.7", "end 0.9"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="max-w-7xl mx-auto px-6 py-24 md:py-36">
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, y: 24 }}
        animate={titleInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-20"
      >
        <p className="text-[11px] tracking-[0.22em] uppercase text-accent font-sans font-medium mb-4">
          The process
        </p>
        <h2 className="font-display text-[clamp(36px,5vw,64px)] tracking-tight leading-tight max-w-lg text-text">
          From nothing to live in two days.
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-[1fr_1fr] gap-16 items-start">
        {/* Left: steps */}
        <div ref={containerRef} className="relative ml-2">
          {/* Vertical track line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />
          {/* Animated fill line */}
          <div className="absolute left-0 top-0 w-px overflow-hidden" style={{ height: "100%" }}>
            <motion.div
              className="w-full bg-accent origin-top"
              style={{ height: lineHeight }}
            />
          </div>

          {steps.map((s, i) => (
            <Step key={s.step} {...s} index={i} />
          ))}
        </div>

        {/* Right: callout card */}
        <div className="md:sticky md:top-28 self-start">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="bg-bg-2 border border-border rounded-2xl p-8 md:p-10"
          >
            <p className="text-[11px] tracking-[0.22em] uppercase text-accent font-medium mb-6 font-sans">
              The guarantee
            </p>
            <p className="font-display text-[clamp(24px,3vw,36px)] leading-tight tracking-tight text-text mb-6">
              Not happy after the first month? We'll refund you, no fuss.
            </p>
            <p className="text-text-muted text-sm leading-relaxed font-sans">
              We're confident you'll see enquiries come in quickly. But if you
              don't think the site is worth £29 a month, just say the word and
              we'll cancel it.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
