"use client";

import { motion } from "framer-motion";
import { heroData } from "@/data/hero";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { siteData } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] w-full overflow-hidden flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroData.backgroundImage}
          alt="Clean backyard pond with waterfall"
          className="h-full w-full object-cover object-center scale-[1.04]"
        />

        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07100f]/95 via-[#07100f]/75 to-transparent" />
      </div>

      {/* Content */}
      <motion.div
        className="container relative z-10 pt-24"
        variants={staggerContainer}
        initial="hidden"
        animate="show"
      >
        <motion.p
          variants={fadeUp}
          className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[var(--accent)]"
        >
          Pond Cleaning • Algae Removal • Waterfalls
        </motion.p>

        <motion.h1 variants={fadeUp} className="max-w-3xl text-white">
          {heroData.heading}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-5 max-w-xl text-lg text-neutral-200"
        >
          {heroData.subheading}
        </motion.p>

        <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
          <a href={`tel:${siteData.phone.replace(/\D/g, "")}`} className="btn-primary">
            {heroData.ctaPrimary}
          </a>

          <a href="#contact" className="btn-secondary bg-white/5 backdrop-blur-sm">
            {heroData.ctaSecondary}
          </a>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-8 grid gap-3 text-sm text-neutral-200 sm:grid-cols-3 max-w-2xl"
        >
          <div>✓ Same-week service</div>
          <div>✓ Free quotes</div>
          <div>✓ Northwest Arkansas</div>
        </motion.div>
      </motion.div>
    </section>
  );
}