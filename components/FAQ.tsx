"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "Is there really no setup fee?",
    a: "Correct. We build your site completely free of charge. You only start paying £29 a month once the site is live and you're happy with it. No hidden costs, no trial periods, no catch.",
  },
  {
    q: "What if I don't have any photos or content ready?",
    a: "Don't worry — we do the heavy lifting. We'll write the copy, source professional stock images for your trade, and design the whole thing. You don't need to provide a single word if you don't want to.",
  },
  {
    q: "How is this different from Wix or Squarespace?",
    a: "Those are DIY tools. SnapSite is a done-for-you service. We build it, we host it, we update it — you never need to touch a keyboard. And our sites are built specifically for UK trade businesses, not generic templates.",
  },
  {
    q: "Can I cancel at any time?",
    a: "Yes, whenever you like. There's no contract and no minimum term. Just give us a month's notice and that's it. No cancellation fees, no awkward conversations.",
  },
  {
    q: "What happens if I want changes to the site?",
    a: "Changes are included in the monthly fee. New phone number, updated prices, new photos, a fresh page — just drop us a message and we'll sort it within one working day.",
  },
  {
    q: "Will my site show up on Google?",
    a: "Yes. Every site we build is optimised for local search from the start — proper meta tags, structured data, Google Maps integration, and a Google Business profile setup. Most of our clients start seeing enquiries within the first few weeks.",
  },
];

function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="border-b border-border"
    >
      <button
        data-hover
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 py-6 text-left group"
      >
        <span className="font-display text-[clamp(16px,1.8vw,20px)] leading-tight text-text group-hover:text-text/80 transition-colors pr-4">
          {q}
        </span>
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex-shrink-0 mt-0.5 text-text-muted group-hover:text-accent transition-colors"
        >
          <Plus size={18} strokeWidth={1.5} />
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="text-text-muted text-base font-sans leading-relaxed pb-6 max-w-2xl">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="max-w-7xl mx-auto px-6 py-24 md:py-36">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <p className="text-[11px] tracking-[0.22em] uppercase text-accent font-sans font-medium mb-4">
          Questions
        </p>
        <h2 className="font-display text-[clamp(36px,5vw,64px)] tracking-tight leading-tight max-w-lg text-text">
          Straight answers.
        </h2>
      </motion.div>

      <div className="max-w-3xl">
        {faqs.map((faq, i) => (
          <FaqItem key={i} {...faq} index={i} />
        ))}
      </div>
    </section>
  );
}
