'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const ease = [0.16, 1, 0.3, 1];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.18, delayChildren: 0.9 },
  },
};

const item = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.1, ease } },
};

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
      {/* Background image with zoom */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 3.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="absolute inset-0"
      >
        <Image
          src="https://images.unsplash.com/photo-1536240478700-b869ad10c097?auto=format&fit=crop&w=1920&q=80"
          alt="Cinematic editorial"
          fill
          priority
          className="object-cover"
          style={{ filter: 'grayscale(100%) contrast(1.08) brightness(0.5)' }}
        />
      </motion.div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/10 to-black/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20" />

      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full flex flex-col items-center text-center px-6 max-w-7xl mx-auto"
      >
        {/* Eyebrow */}
        <motion.div variants={item} className="mb-7 flex items-center gap-4">
          <span className="w-8 h-px bg-white/30" />
          <span className="text-[10px] sm:text-xs tracking-[0.45em] uppercase text-white/45 font-light">
            Talent Management &amp; Campaign Strategy
          </span>
          <span className="w-8 h-px bg-white/30" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={item}
          className="font-serif font-light text-white leading-[0.9] tracking-tight"
          style={{ fontSize: 'clamp(2.8rem, 9vw, 7.5rem)' }}
        >
          We Don&apos;t Sell
          <br />
          <em>Creators.</em>
          <br />
          We Build Stories
          <br />
          People Stay For.
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          variants={item}
          className="mt-9 max-w-lg text-white/50 text-base sm:text-lg font-light leading-relaxed"
        >
          Influexa connects ambitious brands with exceptional creators through
          campaigns designed for attention, trust, and measurable growth.
        </motion.p>

        {/* Buttons */}
        <motion.div
          variants={item}
          className="mt-12 flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#contact"
            className="px-9 py-4 bg-white text-black text-[11px] tracking-[0.25em] uppercase font-medium rounded-full hover:bg-white/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
          >
            Start Campaign
          </a>
          <a
            href="#talent"
            className="px-9 py-4 border border-white/35 text-white text-[11px] tracking-[0.25em] uppercase font-light rounded-full hover:border-white/70 hover:bg-white/5 transition-all duration-300"
          >
            Explore Talent
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
      >
        <span className="text-[9px] tracking-[0.4em] uppercase text-white/25">Scroll</span>
        <div className="relative w-px h-14 bg-white/10 overflow-hidden">
          <motion.div
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'linear', repeatDelay: 0.4 }}
            className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent to-white/60"
          />
        </div>
      </motion.div>
    </section>
  );
}
