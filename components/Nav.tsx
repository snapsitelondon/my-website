"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-4 bg-bg/80 backdrop-blur-xl border-b border-border"
          : "py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="/" className="font-display text-xl tracking-tight text-text">
          SnapSite
        </a>

        <MagneticButton>
          <a
            href="#pricing"
            className="text-sm font-medium tracking-wide px-5 py-2.5 rounded-full border border-accent text-accent hover:bg-accent hover:text-white transition-all duration-300"
          >
            Get a Quote
          </a>
        </MagneticButton>
      </div>
    </motion.header>
  );
}
