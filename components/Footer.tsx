"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

const links = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQs", href: "#faq" },
  { label: "Get a quote", href: "mailto:hello@snapsite.co.uk" },
];

const trades = [
  "Plumbers",
  "Electricians",
  "Builders",
  "Roofers",
  "Decorators",
  "Landscapers",
  "Cleaners",
  "Hairdressers",
];

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <footer className="border-t border-border">
      {/* Big wordmark section */}
      <div className="max-w-7xl mx-auto px-6 pt-20 md:pt-28 pb-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Wordmark */}
          <h2 className="font-display text-[clamp(64px,12vw,160px)] leading-none tracking-tight text-text/10 mb-12 select-none">
            SnapSite
          </h2>

          {/* Grid */}
          <div className="grid md:grid-cols-3 gap-12 border-t border-border pt-12">
            {/* About */}
            <div>
              <p className="font-display text-xl text-text mb-4">SnapSite</p>
              <p className="text-text-muted text-sm font-sans leading-relaxed max-w-xs">
                We build beautiful websites for British tradespeople. Free to
                get started. £29 a month to keep it running.
              </p>
            </div>

            {/* Contact */}
            <div>
              <p className="text-[11px] tracking-[0.2em] uppercase text-accent font-sans font-medium mb-6">
                Get in touch
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-text-muted text-sm font-sans hover:text-text transition-colors group">
                  <Mail size={14} className="text-text-subtle group-hover:text-accent transition-colors" />
                  <a href="mailto:hello@snapsite.co.uk">
                    hello@snapsite.co.uk
                  </a>
                </li>
                <li className="flex items-center gap-3 text-text-muted text-sm font-sans hover:text-text transition-colors group">
                  <Phone size={14} className="text-text-subtle group-hover:text-accent transition-colors" />
                  <a href="tel:+441234567890">0800 123 4567</a>
                </li>
                <li className="flex items-start gap-3 text-text-muted text-sm font-sans">
                  <MapPin size={14} className="text-text-subtle mt-0.5 flex-shrink-0" />
                  <span>Registered in England &amp; Wales</span>
                </li>
              </ul>
            </div>

            {/* Trades served */}
            <div>
              <p className="text-[11px] tracking-[0.2em] uppercase text-accent font-sans font-medium mb-6">
                Trades we serve
              </p>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                {trades.map((trade) => (
                  <li
                    key={trade}
                    className="text-text-muted text-sm font-sans hover:text-text transition-colors"
                  >
                    {trade}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-subtle text-xs font-sans">
            © {new Date().getFullYear()} SnapSite Ltd. All rights reserved.
          </p>
          <nav className="flex items-center gap-6">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-text-muted text-xs font-sans hover:text-text transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
